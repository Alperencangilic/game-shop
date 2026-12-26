import React, { useState } from 'react';

import Header from './components/Header/Header';
import GameList from './components/Games/GameList';
import GameDetail from './components/Games/GameDetail';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Library from './components/Library/Library';
import AdminPanel from './components/Admin/AdminPanel';
import './App.css';

function App() {
  //logged in user
  const [user, setUser] = useState(null);
  //current page
  const [page, setPage] = useState('store');
  //game for detail page
  const [selectedGameId, setSelectedGameId] = useState(null);

  //user from Login.js and Register.js
  const loginHandler = (loggedUser) => {
    setUser(loggedUser);
    if (loggedUser.role === 'admin') {
      setPage('admin');
    } else {
      setPage('store');
    }
  };

  //logout button
  const logoutHandler = () => {
    setUser(null);
    setPage('store');
  };

  //open game detail
  const selectGameHandler = (game) => {
    setSelectedGameId(game.id);
    setPage('detail');
  };

  const isAdmin = user !== null && user.role === 'admin';
  const isCustomer = user !== null && user.role === 'customer';

  return (
    <div>
      <Header user={user} page={page} onChangePage={setPage} onLogout={logoutHandler} />

      <main>
        {page === 'store' && <GameList onSelectGame={selectGameHandler} />}

        {page === 'detail' && (
          <GameDetail
            gameId={selectedGameId}
            user={user}
            onBack={() => setPage('store')}
            onChangePage={setPage}
          />
        )}

        {page === 'login' && <Login onLogin={loginHandler} onChangePage={setPage} />}
        {page === 'register' && <Register onLogin={loginHandler} onChangePage={setPage} />}

        {page === 'library' && isCustomer && <Library user={user} onSelectGame={selectGameHandler} />}
        {page === 'admin' && isAdmin && <AdminPanel user={user} />}

        {/* role check */}
        {page === 'library' && !isCustomer && <p className="error-text">Please login as a customer to see your library.</p>}
        {page === 'admin' && !isAdmin && <p className="error-text">Access denied. Only admin can open the admin panel.</p>}
      </main>

      <footer className="footer">Game Shop - CENG 475 Project</footer>
    </div>
  );
}

export default App;
