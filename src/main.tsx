import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/globals.css';
import './styles/site.css';
import '@fontsource/anton/latin-400.css';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource-variable/inter';
import 'lenis/dist/lenis.css';
import App from './App';

const root = document.getElementById('root');

if (root) {
  if (root.hasChildNodes()) hydrateRoot(root, <React.StrictMode><App /></React.StrictMode>);
  else createRoot(root).render(<React.StrictMode><App /></React.StrictMode>);
}
