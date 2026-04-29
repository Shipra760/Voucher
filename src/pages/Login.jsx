import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({});

  const handleLogin = (e) => {
    e.preventDefault();
    if (login(f.u, f.p)) nav("/");
    else alert("Invalid credentials");
  };

  return (
    <div className="center">
      <form className="card login-card" onSubmit={handleLogin}>
        
        <h2>Welcome Back 👋</h2>

        <div className="input-group">
          <label>Username</label>
          <input
            placeholder="Enter username"
            onChange={(e) => setF({ ...f, u: e.target.value })}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            onChange={(e) => setF({ ...f, p: e.target.value })}
          />
        </div>

        <button className="login-btn" type="submit">
          Login
        </button>

        <p className="hint">
          admin/admin123 or staff/staff123
        </p>

      </form>
    </div>
  );
}