import React, { useState } from 'react';

import client from '../../api';
import Card from '../UI/Card';
import './Form.css';

const Register = (props) => {
  const [enteredName, setEnteredName] = useState('');
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [enteredConfirm, setEnteredConfirm] = useState('');
  const [error, setError] = useState(null);
  const [status, setStatus] = useState('typing');

  const nameChangeHandler = (event) => {
    setEnteredName(event.target.value);
  };

  const emailChangeHandler = (event) => {
    setEnteredEmail(event.target.value);
  };

  const passwordChangeHandler = (event) => {
    setEnteredPassword(event.target.value);
  };

  const confirmChangeHandler = (event) => {
    setEnteredConfirm(event.target.value);
  };

  //validation
  const nameValid = enteredName.trim().length >= 3;
  const emailValid = enteredEmail.includes('@') && enteredEmail.includes('.');
  const passwordValid = enteredPassword.length >= 6;
  const confirmValid = enteredConfirm === enteredPassword;

  //sending new user
  const submitHandler = (event) => {
    event.preventDefault();

    if (!nameValid || !emailValid || !passwordValid || !confirmValid) {
      setError('Please correct the fields above');
      return;
    }

    setStatus('submitting');
    client
      .post('/register', {
        name: enteredName.trim(),
        email: enteredEmail.trim(),
        password: enteredPassword
      })
      .then((response) => {
        setStatus('typing');
        if (response.data.error) {
          setError(response.data.error);
        } else {
          alert('Your account is created. Welcome ' + response.data.data.name + '!');
          //new user to App.js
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
      <h2>Register</h2>

      <form onSubmit={submitHandler}>
        <div className="form-control">
          <label>Name</label>
          <input type="text" value={enteredName} onChange={nameChangeHandler} />
          {enteredName !== '' && !nameValid && <small>Name must be at least 3 characters</small>}
        </div>
        <div className="form-control">
          <label>Email</label>
          <input type="text" value={enteredEmail} onChange={emailChangeHandler} />
          {enteredEmail !== '' && !emailValid && <small>Please enter a valid email</small>}
        </div>
        <div className="form-control">
          <label>Password</label>
          <input type="password" value={enteredPassword} onChange={passwordChangeHandler} />
          {enteredPassword !== '' && !passwordValid && <small>Password must be at least 6 characters</small>}
        </div>
        <div className="form-control">
          <label>Confirm password</label>
          <input type="password" value={enteredConfirm} onChange={confirmChangeHandler} />
          {enteredConfirm !== '' && !confirmValid && <small>Passwords do not match</small>}
        </div>

        {error !== null && <p className="error-text">{error}</p>}

        <button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Saving...' : 'Register'}
        </button>
      </form>

      <p>
        Already have an account?{' '}
        <button className="link-button" onClick={() => props.onChangePage('login')}>
          Login here
        </button>
      </p>
    </Card>
  );
};

export default Register;
