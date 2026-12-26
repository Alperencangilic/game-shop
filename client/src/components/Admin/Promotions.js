import React, { useState, useEffect } from 'react';

import client from '../../api';
import Card from '../UI/Card';

//today as yyyy-mm-dd
const today = new Date().toLocaleDateString('en-CA');

const Promotions = (props) => {
  const [promotions, setPromotions] = useState([]);
  const [enteredTitle, setEnteredTitle] = useState('');
  const [enteredGameId, setEnteredGameId] = useState('');
  const [enteredDiscount, setEnteredDiscount] = useState('');
  const [enteredEndDate, setEnteredEndDate] = useState('');
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [refresh, setRefresh] = useState(0);

  //get all promotions
  useEffect(() => {
    client.get('/getAllPromotions').then((response) => {
      if (!response.data.error) {
        setPromotions(response.data.data);
      }
    });
  }, [refresh]);

  //reload promotions and games
  const reload = () => {
    setRefresh(refresh + 1);
    props.onChange();
  };

  //sending new promotion
  const submitHandler = (event) => {
    event.preventDefault();

    //check fields
    if (enteredTitle.trim() === '' || enteredGameId === '' || enteredEndDate === '') {
      setError('Please fill all fields');
      return;
    }
    if (!(Number(enteredDiscount) >= 1 && Number(enteredDiscount) <= 90)) {
      setError('Discount must be between 1 and 90');
      return;
    }
    if (enteredEndDate < today) {
      setError('End date cannot be in the past');
      return;
    }

    client
      .post('/insertPromotion', {
        userId: props.user.id,
        title: enteredTitle.trim(),
        gameId: enteredGameId,
        discount: enteredDiscount,
        endDate: enteredEndDate
      })
      .then((response) => {
        if (response.data.error) {
          setError(response.data.error);
          setMessage(null);
        } else {
          setMessage('Promotion "' + response.data.data.title + '" is added');
          setError(null);
          setEnteredTitle('');
          setEnteredGameId('');
          setEnteredDiscount('');
          setEnteredEndDate('');
          reload();
        }
      })
      .catch(() => {
        setError('Server is not running. Please start the back-end.');
      });
  };

  //delete button
  const deleteHandler = (promotion) => {
    const ok = window.confirm('Delete promotion "' + promotion.title + '" for ' + promotion.gameName + '?');
    if (!ok) return;

    client
      .delete('/deletePromotion/' + promotion.id + '/' + props.user.id)
      .then((response) => {
        if (response.data.error) {
          setError(response.data.error);
          setMessage(null);
        } else {
          setMessage('Promotion is deleted');
          setError(null);
          reload();
        }
      })
      .catch(() => {
        setError('Server is not running. Please start the back-end.');
      });
  };

  return (
    <Card className="admin-section">
      <h3>Promotions</h3>

      <form onSubmit={submitHandler} noValidate>
        <div className="form-grid">
          <div className="form-control">
            <label>Title</label>
            <input type="text" placeholder="Summer Sale" value={enteredTitle} onChange={(event) => setEnteredTitle(event.target.value)} />
          </div>
          <div className="form-control">
            <label>Game</label>
            <select value={enteredGameId} onChange={(event) => setEnteredGameId(event.target.value)}>
              <option value="">Select a game</option>
              {props.games.map((game) => (
                <option key={game.id} value={game.id}>
                  {game.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-control">
            <label>Discount (%)</label>
            <input type="number" min="1" max="90" value={enteredDiscount} onChange={(event) => setEnteredDiscount(event.target.value)} />
          </div>
          <div className="form-control">
            <label>End date</label>
            <input type="date" min={today} value={enteredEndDate} onChange={(event) => setEnteredEndDate(event.target.value)} />
          </div>
        </div>

        {error && <p className="error-text">{error}</p>}
        {message && <p className="success-text">{message}</p>}

        <button type="submit">Add Promotion</button>
      </form>

      {promotions.length === 0 ? (
        <p>No promotions yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Game</th>
              <th>Discount</th>
              <th>End date</th>
              <th>Status</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {promotions.map((promotion) => (
              <tr key={promotion.id}>
                <td>{promotion.title}</td>
                <td>{promotion.gameName}</td>
                <td>{promotion.discount}%</td>
                <td>{new Date(promotion.endDate).toLocaleDateString()}</td>
                <td className={promotion.active ? 'success-text' : 'error-text'}>
                  {promotion.active ? 'Active' : 'Ended'}
                </td>
                <td>
                  <button className="danger" onClick={() => deleteHandler(promotion)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Card>
  );
};

export default Promotions;
