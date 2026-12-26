import React, { useState, useEffect } from 'react';

import client from '../../api';
import GameItem from './GameItem';
import GamesFilter from './GamesFilter';
import './GameList.css';

const GameList = (props) => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filteredGenre, setFilteredGenre] = useState('All');
  const [filteredType, setFilteredType] = useState('all');
  const [searchText, setSearchText] = useState('');

  //get all games from database
  useEffect(() => {
    const loadGames = () => {
      client
        .get('/getAllGames')
        .then((response) => {
          if (response.data.error) {
            setError(response.data.error);
          } else {
            setGames(response.data.data);
            setError(null);
          }
          setLoading(false);
        })
        .catch(() => {
          setError('Server is not running. Please start the back-end.');
          setLoading(false);
        });
    };

    loadGames();
    //real-time stock, reload every 5 seconds
    const timer = setInterval(loadGames, 5000);
    return () => {
      clearInterval(timer);
    };
  }, []);

  //genre list for select
  const genres = [];
  games.forEach((game) => {
    if (!genres.includes(game.genre)) {
      genres.push(game.genre);
    }
  });

  //filter by name, type and genre
  const filteredGames = games.filter((game) => {
    const nameOk = game.name.toLowerCase().includes(searchText.toLowerCase());
    const typeOk = filteredType === 'all' || game.type === filteredType;
    const genreOk = filteredGenre === 'All' || game.genre === filteredGenre;
    return nameOk && typeOk && genreOk;
  });

  if (loading) return <p>Loading games...</p>;

  return (
    <div>
      <h2>Game Catalog</h2>

      <GamesFilter
        genres={genres}
        selectedGenre={filteredGenre}
        selectedType={filteredType}
        searchText={searchText}
        onChangeGenre={setFilteredGenre}
        onChangeType={setFilteredType}
        onChangeSearch={setSearchText}
      />

      {error && <p className="error-text">{error}</p>}

      <p>
        Showing {filteredGames.length} of {games.length} products
      </p>
      {filteredGames.length === 0 && !error && <p>No games found.</p>}

      <div className="game-list">
        {filteredGames.map((game) => (
          <GameItem key={game.id} game={game} onSelect={props.onSelectGame} />
        ))}
      </div>
    </div>
  );
};

export default GameList;
