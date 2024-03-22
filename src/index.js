import { StrictMode } from "react";
import ReactDOM from "react-dom";

import { HashRouter as Router, Routes, Route } from 'react-router-dom';

import App from "./App";
import Signin from "./Signin";

const rootElement = document.getElementById("root");
ReactDOM.render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Signin />} />
        <Route path="/app" element={<App />}/>
        <Route render={()=> <Redirect to="/"/>} />
      </Routes>
    </Router>
  </StrictMode>,
  rootElement
);
