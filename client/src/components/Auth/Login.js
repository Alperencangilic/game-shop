import React, { useState } from 'react';

import client from '../../api';
import Card from '../UI/Card';
import './Form.css';

const Login = (props) => {
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [error, setError] = useState(null);
  const [status, setStatus] = useState('typing');

  const emailChangeHandler = (event) => {
    setEnteredEmail(event.target.value);
  };

  const passwordChangeHandler = (event) => {
    setEnteredPassword(event.target.value);
  };

  //fill demo account
  const demoHandler = (email, password) => {
    setEnteredEmail(email);
    setEnteredPassword(password);
    setError(null);
  };

  //sending login info
  const submitHandler = (event) => {
    event.preventDefault();

    //empty fields
    if (enteredEmail.trim() === '' || enteredPassword === '') {
      setError('Please fill all fields');
      return;
    }

    setStatus('submitting');
    client
      .post('/login', { email: enteredEmail.trim(), password: enteredPassword })
      .then((response) => {
        setStatus('typing');
        if (response.data.error) {
          setError(response.data.error);
        } else {
          //user to App.js
          props.onLogin(response.data.data);
        }
      })
      .catch(() => {
        setStatus('typing');
        setError('Server is not running. Please start the back-end.');
      });
  };

  return (
    <Card className="auth-form">
      <h2>Login</h2>

      <form onSubmit={submitHandler}>
        <div className="form-control">
          <label>Email</label>
          <input type="text" value={enteredEmail} onChange={emailChangeHandler} />
        </div>
        <div className="form-control">
          <label>Password</label>
          <input type="password" value={enteredPassword} onChange={passwordChangeHandler} />
        </div>

        {error !== null && <p className="error-text">{error}</p>}

        <button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p>
        No account?{' '}
        <button className="link-button" onClick={() => props.onChangePage('register')}>
          Register here
        </button>
      </p>

      <div className="auth-form__demo">
        <p>
          <b>Demo accounts</b>
        </p>
        <button className="secondary" onClick={() => demoHandler('customer@gameshop.local', 'customer123')}>
          Customer
        </button>
        <button className="secondary" onClick={() => demoHandler('admin@gameshop.local', 'admin123')}>
          Admin
        </button>
      </div>
    </Card>
  );
};

export default Login;
