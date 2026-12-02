import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Landing from './Landing.jsx';
import '../../satori-ui.css'; // sistema de diseño principal (SATORI UI)
import './styles.css';        // capa del dashboard, construida con los tokens --sat-*
import './landing.css';       // portada pública

// "/" → portada · "/app" → dashboard
const isApp = location.pathname.replace(/\/+$/, '').startsWith('/app');
createRoot(document.getElementById('root')).render(isApp ? <App /> : <Landing />);
