import React from 'react';

import './Header.css';

function Header(props) {
  //active page button
  const buttonClass = (name) => {
    return props.page === name ? 'active' : '';
  };

  return (
    <header className="header">
      <h1>Game Shop</h1>

      <nav>
        <button className={buttonClass('store')} onClick={() => props.onChangePage('store')}>
          Store
        </button>

        {/* customer menu */}
        {props.user && props.user.role === 'customer' && (
          <button className={buttonClass('library')} onClick={() => props.onChangePage('library')}>
            My Library
          </button>
        )}

        {/* admin menu */}
        {props.user && props.user.role === 'admin' && (
          <button className={buttonClass('admin')} onClick={() => props.onChangePage('admin')}>
            Admin Panel
          </button>
        )}

        {/* guest menu */}
        {!props.user && (
          <>
            <button className={buttonClass('login')} onClick={() => props.onChangePage('login')}>
              Login
            </button>
            <button className={buttonClass('register')} onClick={() => props.onChangePage('register')}>
              Register
            </button>
          </>
        )}

        {/* logged in user */}
        {props.user && (
          <>
            <span className="header__user">
              Hello, {props.user.name} ({props.user.role})
            </span>
            <button onClick={props.onLogout}>Logout</button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
