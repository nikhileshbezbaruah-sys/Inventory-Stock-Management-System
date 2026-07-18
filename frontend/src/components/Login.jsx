import { useState } from "react";
import axios from "axios";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post(
        "https://inventory-stock-management-system-40oz.onrender.com/login",
        {
          username,
          password,
        }
      );

      if (res.data.success) {
        localStorage.setItem("loggedIn", "true");
        onLogin();
      } else {
        setError(res.data.message);
      }
    } catch (err) {
      setError("Unable to connect to the server.");
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={login}>
        <h1>Inventory</h1>

        <p>Stock Management System</p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>

        <div className="error">{error}</div>
      </form>
    </div>
  );
}

export default Login;