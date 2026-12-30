import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './app/App.jsx';
import './i18n.js';
import './styles/tokens.css';
import './styles/global.css';
import './styles/experience.css';
import './styles/motion-mobile.css';
import './styles/discoverability-layout.css';
import './styles/responsive.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
