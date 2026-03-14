import React from "react";
import "./App.css";
import Home from "./Pages/Homepage.jsx";
import SignupPage from "./Pages/SignupPage.jsx";
import { BrowserRouter as Router, Route } from "react-router-dom";

function App() {
  return (
    <div>
      <Router>
        <Route path="/" component={Home} exact />
        <Route path="/signup" component={SignupPage} />
      </Router>
    </div>
  );
}

export default App;