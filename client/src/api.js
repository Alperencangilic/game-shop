import axios from 'axios';

//connect with server app.js
const client = axios.create({
  baseURL: 'http://localhost:5000'
});

export default client;
