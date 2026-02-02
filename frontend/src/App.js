import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar navbar-dark bg-dark">
          <div className="container">
            <span className="navbar-brand">🔒 Hacking Dashboard</span>
          </div>
        </nav>
        
        <div className="container mt-5">
          <h1>Welcome to Ethical Hacking Dashboard</h1>
          <p className="lead">Professional security assessment tool</p>
          
          <div className="alert alert-warning mt-4">
            <strong>⚠️ Disclaimer:</strong> This tool is for authorized penetration testing only.
          </div>
          
          <div className="mt-5">
            <h3>Features:</h3>
            <ul>
              <li>Vulnerability Scanner</li>
              <li>Network Analysis</li>
              <li>Security Reporting</li>
              <li>Team Collaboration</li>
            </ul>
            
            <a href="/login" className="btn btn-primary btn-lg mt-3">
              Get Started
            </a>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;