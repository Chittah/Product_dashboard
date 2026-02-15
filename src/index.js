// Alternative entry point using .js extension
// Note: This project is configured to use main.jsx as the entry point
// This file serves as a reference for standard React setup

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App.jsx';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
