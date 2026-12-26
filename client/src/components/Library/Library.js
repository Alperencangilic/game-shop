import React, { useState, useEffect } from 'react';

import client from '../../api';
import Card from '../UI/Card';
import Downloads from './Downloads';
import Recommendations from './Recommendations';
import './Library.css';

const Library = (props) => {
  const [library, setLibrary] = useState([]);
  const [downloads, setDownloads] = useState([]);
  const [games, setGames] = useState([]);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [refresh, setRefresh] = useState(0);

  //get purchased games and download history
  useEffect(() => {
    client
      .get('/getLibrary/' + props.user.id)
      .then((response) => {
        if (response.data.error) {
          setError(response.data.error);
        } else {
          setLibrary(response.data.data);
        }
      })
      .catch(() => {
        setError('Server is not running. Please start the back-end.');
      });

    client.get('/getDownloads/' + props.user.id).then((response) => {
      if (!response.data.error) {
        setDownloads(response.data.data);
      }
    });
  }, [props.user.id, refresh]);

  //get games for recommendations
  useEffect(() => {
    client.get('/getAllGames').then((response) => {
      if (!response.data.error) {
        setGames(response.data.data);
      }
    });
  }, []);

  //download button
  const downloadHandler = (item) => {
    client
      .post('/insertDownload', { userId: props.user.id, gameId: item.gameId })
      .then((response) => {
        if (response.data.error) {
          setError(response.data.error);
          setMessage(null);
        } else {
          setMessage(item.name + ' is downloading...');
          setError(null);
          setRefresh(refresh + 1);
        }
      })
      .catch(() => {
        setError('Server is not running. Please start the back-end.');
      });
  };

  return (
    <div>
      <h2>My Library</h2>

      <Card className="library">
        <h3>Purchased games and codes</h3>
        {error && <p className="error-text">{error}</p>}
        {message && <p className="success-text">{message}</p>}

        {library.length === 0 ? (
          <p>You have not bought any games yet. Visit the store to buy your first game.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Game</th>
                <th>Type</th>
                <th>Price</th>
                <th>Bought on</th>
                <th>License key / code</th>
                <th>Download</th>
              </tr>
            </thead>
            <tbody>
              {library.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.type === 'epin' ? 'Game code' : 'Game'}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>{new Date(item.dateEntered).toLocaleString()}</td>
                  <td>
                    <b>{item.licenseKey}</b>
                  </td>
                  <td>
                    {item.type === 'game' ? (
                      <button onClick={() => downloadHandler(item)}>Download</button>
                    ) : (
                      'Use the code in the game'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      <Card className="library">
        <Downloads downloads={downloads} />
      </Card>

      <Card className="library">
        <Recommendations library={library} games={games} onSelectGame={props.onSelectGame} />
      </Card>
    </div>
  );
};

export default Library;
