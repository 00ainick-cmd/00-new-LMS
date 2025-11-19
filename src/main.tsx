import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/global.css';
import { registerSW } from './utils/pwa';
import { DataModeProvider } from './contexts/DataModeContext';
import { OfflineProvider } from './contexts/OfflineContext';

// Register service worker
registerSW();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <OfflineProvider>
        <DataModeProvider>
          <App />
        </DataModeProvider>
      </OfflineProvider>
    </BrowserRouter>
  </React.StrictMode>
);
