import React from 'react';

import GameItem from '../Games/GameItem';
import '../Games/GameList.css';

//personalized recommendations
const Recommendations = (props) => {
  //owned game ids
  const ownedIds = props.library.map((item) => item.gameId);

  //genres of owned games
  const ownedGenres = [];
  props.library.forEach((item) => {
    if (item.type === 'game' && !ownedGenres.includes(item.genre)) {
      ownedGenres.push(item.genre);
    }
  });

  //same genre, not owned, in stock
  let recommended = props.games.filter(
    (game) =>
      game.type === 'game' &&
      ownedGenres.includes(game.genre) &&
      !ownedIds.includes(game.id) &&
      game.stock > 0
  );
  let info = 'Because you like ' + ownedGenres.join(', ') + ' games';

  //nothing found, show games on sale
  if (recommended.length === 0) {
    recommended = props.games.filter((game) => game.type === 'game' && !ownedIds.includes(game.id) && game.discount > 0);
    info = 'Games on sale now';
  }

  //first 4 games
  recommended = recommended.slice(0, 4);

  return (
    <div>
      <h3>Recommended for you</h3>
      <p>{info}</p>

      {recommended.length === 0 && <p>No recommendations right now.</p>}

      <div className="game-list">
        {recommended.map((game) => (
          <GameItem key={game.id} game={game} onSelect={props.onSelectGame} />
        ))}
      </div>
    </div>
  );
};

export default Recommendations;
