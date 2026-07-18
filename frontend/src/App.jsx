import { useState, useEffect } from "react";
import "./App.css";

import Dashboard from "./components/Dashboard";
import Products from "./components/Products";
import Categories from "./components/Categories";
import Suppliers from "./components/Suppliers";
import Purchases from "./components/Purchases";
import Sales from "./components/Sales";
import Login from "./components/Login";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("loggedIn") === "true") {
      setLoggedIn(true);
    }
  }, []);

  const handleLogin = () => {
    setLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    setLoggedIn(false);
  };

  if (!loggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="container">
      <button
        onClick={handleLogout}
        style={{
          float: "right",
          background: "#dc3545",
          color: "white",
          border: "none",
          padding: "10px 18px",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "15px",
        }}
      >
        Logout
      </button>

      <h1>Inventory Stock Management System</h1>

      <Dashboard />
      <Products />
      <Categories />
      <Suppliers />
      <Purchases />
      <Sales />
    </div>
  );
}

export default App;