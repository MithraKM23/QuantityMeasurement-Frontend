/*import React, { useState } from "react";

function History() {
  const [operation, setOperation] = useState("");
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    try {
      const response = await fetch(
        `http://localhost:8081/api/v1/quantities/history/operation/${operation}`
      );
      const data = await response.json();
      setHistory(data);
    } catch (err) {
      console.error("Error fetching history", err);
    }
  };

  return (
    <div className="card">
      <h2>History</h2>
      <div className="input-group">
        <label>Select Operation</label>
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          required
        >
          <option value="">Choose an operation</option>
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="divide">Divide</option>
          <option value="compare">Compare</option>
          <option value="convert">Convert</option>
        </select>
      </div>
      <button onClick={fetchHistory} disabled={!operation}>
        Fetch History
      </button>
      <ul className="result">
        {history.map((item, index) => (
          <li key={index}>
            {item.resultValue} {item.resultUnit} | Error:{" "}
            {item.error ? "Yes" : "No"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default History;*/


import React, { useState } from "react";

function History() {
  const [operation, setOperation] = useState("");
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    try {
      const response = await fetch(
        `http://localhost:8081/api/v1/quantities/history/operation/${operation}`
      );
      const data = await response.json();
      setHistory(data);
    } catch (err) {
      console.error("Error fetching history", err);
    }
  };

  return (
    <div className="card">
      <h2>History</h2>
      <div className="input-group">
        <label>Select Operation</label>
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          required
        >
          <option value="">Choose an operation</option>
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="divide">Divide</option>
          <option value="compare">Compare</option>
          <option value="convert">Convert</option>
        </select>
      </div>
      <button onClick={fetchHistory} disabled={!operation}>
        Fetch History
      </button>

      {history.length > 0 && (
        <div className="result">
          <table className="history-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Result Value</th>
                <th>Result Unit</th>
                <th>Error</th>
                <th>Error Message</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.resultValue}</td>
                  <td>{item.resultUnit}</td>
                  <td>{item.error ? "Yes" : "No"}</td>
                  <td>{item.errorMessage || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default History;

