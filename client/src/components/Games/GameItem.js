import React from 'react';

import Card from '../UI/Card';
import GamePrice from './GamePrice';
import StockInfo from './StockInfo';
import './GameItem.css';

const GameItem = (props) => {
  const game = props.game;

  return (
    <Card className="game-item">
      {game.image ? (
        <img src={game.image} alt={game.name} />
      ) : (
        <div className="game-item__no-image">{game.name}</div>
      )}

      <h3>{game.name}</h3>
      <p>
        {game.genre} {game.type === 'epin' && '(game code)'}
      </p>

      <GamePrice price={game.price} discount={game.discount} />
      <StockInfo stock={game.stock} />

      <button onClick={() => props.onSelect(game)}>Details</button>
    </Card>
  );
};

export default GameItem;
