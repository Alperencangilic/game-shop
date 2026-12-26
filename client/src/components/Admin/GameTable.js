import React, { useState } from 'react';

import client from '../../api';
import Card from '../UI/Card';
import GameRow from './GameRow';

const GameTable = (props) => {
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState('');

  //save new price and stock
  const saveHandler = (id, price, stock) => {
    //check values
    if (!(Number(price) > 0)) {
      setError('Price must be greater than 0');
      setMessage(null);
      return Promise.resolve(false);
    }
    if (stock === '' || Number(stock) < 0) {
      setError('Stock cannot be empty or negative');
      setMessage(null);
      return Promise.resolve(false);
    }

    //sending update to database
    return client
      .patch('/updateGame', { userId: props.user.id, id: id, price: price, stock: stock })
      .then((response) => {
        if (response.data.error) {
          setError(response.data.error);
          setMessage(null);
          return false;
        }
        setMessage('Game ' + id + ' is updated');
        setError(null);
        props.onChange();
        return true;
      })
      .catch(() => {
        setError('Server is not running. Please start the back-end.');
        return false;
      });
  };

  //delete button
  const deleteHandler = (game) => {
    const ok = window.confirm('Are you sure you want to delete ' + game.name + '?');
    if (!ok) return;

    client
      .delete('/deleteGame/' + game.id + '/' + props.user.id)
      .then((response) => {
        if (response.data.error) {
          setError(response.data.error);
          setMessage(null);
        } else {
          setMessage(game.name + ' is deleted');
          setError(null);
          props.onChange();
        }
      })
      .catch(() => {
        setError('Server is not running. Please start the back-end.');
      });
  };

  //search by name
  const filteredGames = props.games.filter((game) => game.name.toLowerCase().includes(searchText.toLowerCase()));

  return (
    <Card className="admin-section">
      <h3>Games, prices and stock</h3>
      <p>Click Edit to change the price or stock of a game.</p>

      <input
        type="text"
        placeholder="search by name"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />

      {error && <p className="error-text">{error}</p>}
      {message && <p className="success-text">{message}</p>}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Type</th>
            <th>Genre</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredGames.map((game) => (
            <GameRow key={game.id} game={game} onSave={saveHandler} onDelete={deleteHandler} />
          ))}
        </tbody>
      </table>
    </Card>
  );
};

export default GameTable;
