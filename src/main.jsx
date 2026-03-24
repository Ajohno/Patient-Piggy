import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Entry point for the app.
// `createRoot` enables React's modern rendering API.
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode helps catch potential problems during development.
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
