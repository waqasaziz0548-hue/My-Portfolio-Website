import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { PerformanceProvider } from './context/PerformanceContext';
import ErrorBoundary from './components/common/ErrorBoundary';
import './styles/global.css';
createRoot(document.getElementById('root')).render(
  <React.StrictMode><ErrorBoundary><PerformanceProvider><BrowserRouter><App /></BrowserRouter></PerformanceProvider></ErrorBoundary></React.StrictMode>
);
