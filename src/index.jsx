import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PropertiesProvider } from "./contexts/PropertiesContext";
import './index.css';

const queryClient = new QueryClient();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <QueryClientProvider client={queryClient}>
    <PropertiesProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PropertiesProvider>
  </QueryClientProvider>
);



