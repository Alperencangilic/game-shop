import React, { useState, useEffect } from 'react';

import client from '../../api';
import GameTable from './GameTable';
import GameForm from './GameForm';
import Promotions from './Promotions';
import Reports from './Reports';
import './AdminPanel.css';

const AdminPanel = (props) => {
  const [section, setSection] = useState('games');
  const [games, setGames] = useState([]);
  const [refresh, setRefresh] = useState(0);

  //get all games for tables
  useEffect(() => {
    client.get('/getAllGames').then((response) => {
      if (!response.data.error) {
        setGames(response.data.data);
      }
    });
  }, [refresh]);

  //reload after add, update, delete
  const changeHandler = () => {
    setRefresh(refresh + 1);
  };

  //active menu button
  const menuClass = (name) => {
    return section === name ? '' : 'secondary';
  };

  return (
    <div>
      <h2>Admin Panel</h2>

      <div className="admin-menu">
        <button className={menuClass('games')} onClick={() => setSection('games')}>
          Games and prices
        </button>
        <button className={menuClass('add')} onClick={() => setSection('add')}>
          Add game
        </button>
        <button className={menuClass('promotions')} onClick={() => setSection('promotions')}>
          Promotions
        </button>
        <button className={menuClass('reports')} onClick={() => setSection('reports')}>
          Best-selling report
        </button>
      </div>

      {section === 'games' && <GameTable games={games} user={props.user} onChange={changeHandler} />}
      {section === 'add' && <GameForm user={props.user} onAddGame={changeHandler} />}
      {section === 'promotions' && <Promotions games={games} user={props.user} onChange={changeHandler} />}
      {section === 'reports' && <Reports user={props.user} />}
    </div>
  );
};

export default AdminPanel;
