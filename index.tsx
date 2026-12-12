import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Endereços antigos (#/sobre, #/cases, #/blog) passam para os novos (/sobre/ ...).
const legacy = window.location.hash.match(/^#\/(sobre|cases|blog)\b/);
if (legacy) {
  window.location.replace(`/${legacy[1]}/`);
} else {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Could not find root element to mount to');
  }

  const app = (
    <React.StrictMode>
      <App path={window.location.pathname} />
    </React.StrictMode>
  );

  // O HTML já vem pronto do build: o React só "liga" a interatividade.
  if (rootElement.hasChildNodes()) {
    ReactDOM.hydrateRoot(rootElement, app);
  } else {
    ReactDOM.createRoot(rootElement).render(app);
  }
}
