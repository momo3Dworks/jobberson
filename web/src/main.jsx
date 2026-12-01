import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import '../../satori-ui.css'; // sistema de diseño principal (SATORI UI)
import './styles.css';        // capa del dashboard, construida con los tokens --sat-*

createRoot(document.getElementById('root')).render(<App />);
