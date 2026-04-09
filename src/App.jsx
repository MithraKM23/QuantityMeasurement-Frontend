/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
*/

import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import AddQuantities from "./components/AddQuantities";
import SubtractQuantities from "./components/SubtractQuantities";
import DivideQuantities from "./components/DivideQuantities";
import CompareQuantities from "./components/CompareQuantities";
import ConvertQuantities from "./components/ConvertQuantities";
import History from "./components/History";

function App() {
  return (
    <div className="app-container">
      <h1>Quantity Measurement App</h1>
      <nav>
        <Link to="/add">Add</Link>
        <Link to="/subtract">Subtract</Link>
        <Link to="/divide">Divide</Link>
        <Link to="/compare">Compare</Link>
        <Link to="/convert">Convert</Link>
        <Link to="/history">History</Link>
      </nav>

      <Routes>
        <Route path="/add" element={<AddQuantities />} />
        <Route path="/subtract" element={<SubtractQuantities />} />
        <Route path="/divide" element={<DivideQuantities />} />
        <Route path="/compare" element={<CompareQuantities />} />
        <Route path="/convert" element={<ConvertQuantities />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </div>
  );
}

export default App;

