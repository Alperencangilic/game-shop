import React from 'react';

//price with promotion
const GamePrice = (props) => {
  const discount = props.discount ? props.discount : 0;
  const newPrice = (props.price * (100 - discount)) / 100;

  //no promotion
  if (discount === 0) {
    return <div className="game-price">${props.price.toFixed(2)}</div>;
  }

  return (
    <div className="game-price">
      <del>${props.price.toFixed(2)}</del> ${newPrice.toFixed(2)}
      <span className="game-price__discount">-{discount}%</span>
    </div>
  );
};

export default GamePrice;
