import React, { useState } from 'react';

import client from '../../api';
import Card from '../UI/Card';

const GENRES = ['Action', 'Adventure', 'RPG', 'Racing', 'Sports', 'Simulation', 'Indie', 'Survival', 'Horror', 'Casual', 'Game Currency', 'Add-on', 'Gift Card'];

//empty form
const EMPTY_GAME = {
  name: '',
  type: 'game',
  genre: 'Action',
  developer: '',
  releaseYear: '',
  price: '',
  stock: '',
  image: '',
  description: '',
  os: '',
  cpu: '',
  gpu: '',
  ram: '',
  storage: ''
};

const GameForm = (props) => {
  const [userInput, setUserInput] = useState(EMPTY_GAME);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  //all inputs use this
  const changeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setUserInput((prevState) => {
      return { ...prevState, [name]: value };
    });
  };

  //sending new game
  const submitHandler = (event) => {
    event.preventDefault();

    //check fields
    if (userInput.name.trim().length < 2) {
      setError('Please enter the game name');
      return;
    }
    if (!(Number(userInput.price) > 0)) {
      setError('Price must be greater than 0');
      return;
    }
    if (userInput.stock === '' || Number(userInput.stock) < 0) {
      setError('Stock cannot be empty or negative');
      return;
    }

    client
      .post('/insertGame', { userId: props.user.id, game: userInput })
      .then((response) => {
        if (response.data.error) {
          setError(response.data.error);
          setMessage(null);
        } else {
          setMessage(response.data.data.name + ' is added to the store');
          setError(null);
          setUserInput(EMPTY_GAME);
          props.onAddGame();
        }
      })
      .catch(() => {
        setError('Server is not running. Please start the back-end.');
      });
  };

  return (
    <Card className="admin-section">
      <h3>Add a new game</h3>

      <form onSubmit={submitHandler} noValidate>
        <div className="form-grid">
          <div className="form-control">
            <label>Name</label>
            <input type="text" name="name" value={userInput.name} onChange={changeHandler} />
          </div>
          <div className="form-control">
            <label>Type</label>
            <select name="type" value={userInput.type} onChange={changeHandler}>
              <option value="game">Game</option>
              <option value="epin">Game code (VP, RP, UC...)</option>
            </select>
          </div>
          <div className="form-control">
            <label>Genre</label>
            <select name="genre" value={userInput.genre} onChange={changeHandler}>
              {GENRES.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>
          <div className="form-control">
            <label>Developer</label>
            <input type="text" name="developer" value={userInput.developer} onChange={changeHandler} />
          </div>
          <div className="form-control">
            <label>Release year</label>
            <input type="number" name="releaseYear" min="1980" max="2030" value={userInput.releaseYear} onChange={changeHandler} />
          </div>
          <div className="form-control">
            <label>Price ($)</label>
            <input type="number" name="price" min="0.01" step="0.01" value={userInput.price} onChange={changeHandler} />
          </div>
          <div className="form-control">
            <label>Stock</label>
            <input type="number" name="stock" min="0" step="1" value={userInput.stock} onChange={changeHandler} />
          </div>
          <div className="form-control">
            <label>Image URL</label>
            <input type="text" name="image" placeholder="https://..." value={userInput.image} onChange={changeHandler} />
          </div>
        </div>

        <div className="form-control">
          <label>Description</label>
          <textarea name="description" value={userInput.description} onChange={changeHandler} />
        </div>

        {/* only games have requirements */}
        {userInput.type === 'game' && (
          <>
            <h4>System requirements (minimum)</h4>
            <div className="form-grid">
              <div className="form-control">
                <label>Operating system</label>
                <input type="text" name="os" value={userInput.os} onChange={changeHandler} />
              </div>
              <div className="form-control">
                <label>Processor</label>
                <input type="text" name="cpu" value={userInput.cpu} onChange={changeHandler} />
              </div>
              <div className="form-control">
                <label>Graphics</label>
                <input type="text" name="gpu" value={userInput.gpu} onChange={changeHandler} />
              </div>
              <div className="form-control">
                <label>Memory</label>
                <input type="text" name="ram" placeholder="8 GB" value={userInput.ram} onChange={changeHandler} />
              </div>
              <div className="form-control">
                <label>Storage</label>
                <input type="text" name="storage" placeholder="50 GB" value={userInput.storage} onChange={changeHandler} />
              </div>
            </div>
          </>
        )}

        {error && <p className="error-text">{error}</p>}
        {message && <p className="success-text">{message}</p>}

        <button type="submit">Add Game</button>
      </form>
    </Card>
  );
};

export default GameForm;
