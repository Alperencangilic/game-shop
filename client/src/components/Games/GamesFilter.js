import React from 'react';

import './GamesFilter.css';

const GamesFilter = (props) => {
  //search input
  const searchChangeHandler = (event) => {
    props.onChangeSearch(event.target.value);
  };

  //type select
  const typeChangeHandler = (event) => {
    props.onChangeType(event.target.value);
  };

  //genre select
  const genreChangeHandler = (event) => {
    props.onChangeGenre(event.target.value);
  };

  return (
    <div className="games-filter">
      <div className="games-filter__control">
        <label>Search by name</label>
        <input
          type="text"
          placeholder="search by name"
          value={props.searchText}
          onChange={searchChangeHandler}
        />
      </div>

      <div className="games-filter__control">
        <label>Type</label>
        <select value={props.selectedType} onChange={typeChangeHandler}>
          <option value="all">All products</option>
          <option value="game">Games</option>
          <option value="epin">Game codes (VP, RP, UC...)</option>
        </select>
      </div>

      <div className="games-filter__control">
        <label>Filter by genre</label>
        <select value={props.selectedGenre} onChange={genreChangeHandler}>
          <option value="All">All genres</option>
          {props.genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default GamesFilter;
