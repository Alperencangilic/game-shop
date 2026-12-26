import React, { useState } from 'react';

//one row of game table
const GameRow = (props) => {
  const game = props.game;
  const [editing, setEditing] = useState(false);
  const [enteredPrice, setEnteredPrice] = useState(game.price);
  const [enteredStock, setEnteredStock] = useState(game.stock);

  //edit button
  const editHandler = () => {
    setEnteredPrice(game.price);
    setEnteredStock(game.stock);
    setEditing(true);
  };

  //save button
  const saveHandler = () => {
    props.onSave(game.id, enteredPrice, enteredStock).then((ok) => {
      if (ok) {
        setEditing(false);
      }
    });
  };

  return (
    <tr>
      <td>{game.id}</td>
      <td>{game.name}</td>
      <td>{game.type === 'epin' ? 'Code' : 'Game'}</td>
      <td>{game.genre}</td>
      <td>
        {editing ? (
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={enteredPrice}
            onChange={(event) => setEnteredPrice(event.target.value)}
          />
        ) : (
          '$' + game.price.toFixed(2)
        )}
        {!editing && game.discount > 0 && ' (-' + game.discount + '%)'}
      </td>
      <td>
        {editing ? (
          <input
            type="number"
            min="0"
            step="1"
            value={enteredStock}
            onChange={(event) => setEnteredStock(event.target.value)}
          />
        ) : (
          game.stock
        )}
      </td>
      <td>
        {editing ? (
          <>
            <button onClick={saveHandler}>Save</button>
            <button className="secondary" onClick={() => setEditing(false)}>
              Cancel
            </button>
          </>
        ) : (
          <button onClick={editHandler}>Edit</button>
        )}
        <button className="danger" onClick={() => props.onDelete(game)}>
          Delete
        </button>
      </td>
    </tr>
  );
};

export default GameRow;
