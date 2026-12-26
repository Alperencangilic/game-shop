import React, { useState, useEffect } from 'react';

import client from '../../api';
import Card from '../UI/Card';
import GamePrice from './GamePrice';
import StockInfo from './StockInfo';
import Requirements from './Requirements';
import './GameDetail.css';

const GameDetail = (props) => {
  const [game, setGame] = useState(null);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [status, setStatus] = useState('ready');
  const [refresh, setRefresh] = useState(0);
  const [coupon, setCoupon] = useState('');

  //get game info from database
  useEffect(() => {
    client
      .get('/getGame/' + props.gameId)
      .then((response) => {
        if (response.data.error) {
          setError(response.data.error);
        } else {
          setGame(response.data.data);
        }
      })
      .catch(() => {
        setError('Server is not running. Please start the back-end.');
      });
  }, [props.gameId, refresh]);

  //buy button
  const buyHandler = () => {
    if (!props.user) {
      setError('Please login to buy games.');
      return;
    }

    const discount = game.discount ? game.discount : 0;
    const price = ((game.price * (100 - discount)) / 100).toFixed(2);
    const couponText = coupon ? ' (before coupon ' + coupon + ')' : '';
    const ok = window.confirm('Do you want to buy ' + game.name + ' for $' + price + couponText + '?');
    if (!ok) return;

    setStatus('buying');
    //sending order and coupon to database
    client
      .post('/buyGame', { userId: props.user.id, gameId: game.id, coupon: coupon.trim() })
      .then((response) => {
        if (response.data.error) {
          setError(response.data.error);
        } else {
          setOrder(response.data.data);
          setError(null);
          setMessage(null);
          setCoupon('');
        }
        setStatus('ready');
        //new stock
        setRefresh(refresh + 1);
      })
      .catch(() => {
        setError('Server is not running. Please start the back-end.');
        setStatus('ready');
      });
  };

  //download button
  const downloadHandler = () => {
    client
      .post('/insertDownload', { userId: props.user.id, gameId: game.id })
      .then((response) => {
        if (response.data.error) {
          setError(response.data.error);
        } else {
          setMessage(game.name + ' is downloading. You can see it in your download history.');
        }
      })
      .catch(() => {
        setError('Server is not running. Please start the back-end.');
      });
  };

  if (!game) {
    return error ? <p className="error-text">{error}</p> : <p>Loading...</p>;
  }

  const isAdmin = props.user && props.user.role === 'admin';

  return (
    <Card className="game-detail">
      <button className="secondary" onClick={props.onBack}>
        Back to store
      </button>

      <div className="game-detail__top">
        {game.image ? <img src={game.image} alt={game.name} /> : <div className="game-detail__no-image">No image</div>}

        <div className="game-detail__info">
          <h2>{game.name}</h2>
          <p>
            <b>Genre:</b> {game.genre} | <b>Developer:</b> {game.developer} | <b>Year:</b> {game.releaseYear}
          </p>
          <p>{game.description}</p>

          <GamePrice price={game.price} discount={game.discount} />
          <StockInfo stock={game.stock} />

          {/* only customers and guests can buy */}
          {!isAdmin && game.stock > 0 && (
            <div className="game-detail__coupon">
              <label htmlFor="coupon">Coupon code</label>
              <input
                id="coupon"
                type="text"
                value={coupon}
                placeholder="STUDENT10"
                onChange={(event) => setCoupon(event.target.value)}
              />
              <small>Use STUDENT10 for 10% off.</small>
            </div>
          )}
          {!isAdmin && (
            <button onClick={buyHandler} disabled={game.stock === 0 || status === 'buying'}>
              {game.stock === 0 ? 'Out of stock' : status === 'buying' ? 'Buying...' : 'Buy now'}
            </button>
          )}
          {isAdmin && <p>Admin accounts cannot buy games. You can edit this game in the Admin Panel.</p>}

          {error && <p className="error-text">{error}</p>}
          {error && !props.user && (
            <button className="secondary" onClick={() => props.onChangePage('login')}>
              Go to login
            </button>
          )}

          {/* after purchase */}
          {order && (
            <div className="game-detail__order">
              <p className="success-text">
                Thank you! You bought {order.name} for ${order.price.toFixed(2)}.
              </p>
              <p>
                {order.type === 'epin' ? 'Your code' : 'License key'}: <b>{order.licenseKey}</b>
              </p>
              {order.type === 'game' && <button onClick={downloadHandler}>Download now</button>}
              <button className="secondary" onClick={() => props.onChangePage('library')}>
                Go to My Library
              </button>
              {message && <p className="success-text">{message}</p>}
            </div>
          )}
        </div>
      </div>

      {game.type === 'game' && <Requirements game={game} />}
    </Card>
  );
};

export default GameDetail;
