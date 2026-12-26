import React from 'react';

//stock warning
const StockInfo = (props) => {
  if (props.stock === 0) {
    return <p className="stock-out">Out of stock</p>;
  }
  if (props.stock < 5) {
    return <p className="stock-low">Only {props.stock} left!</p>;
  }
  return <p className="stock">{props.stock} in stock</p>;
};

export default StockInfo;
