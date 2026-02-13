import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter,Routes, Route} from 'react-router-dom';
import './index.css';
import App from './App';
import ApiHandle from './apiHandling';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path = "/home" element = {<App />}/>
        <Route path = "/apiHandling" element = {<ApiHandle />}/>
      </Routes>
    </BrowserRouter>
     
  </React.StrictMode>
);


