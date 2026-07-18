import React from 'react';
import ReactDOM from "react-dom/client";
import App from './App.jsx'
import "./styles/global.css";
import { Toaster } from "react-hot-toast";
import { BrowserRouter } from 'react-router-dom';


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
      <BrowserRouter>
          <Toaster
              position="top-right"
              reverseOrder={false}
          />
          <App/>
        </BrowserRouter>
    
  </React.StrictMode>
);