import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    if (login(email, password)) {
      alert("Login successful!");
      navigate("/");
    } else {
      alert("Invalid email or password");
    }
  }

  return (
    <div className="page">
      <div className="about-box">
        <h1 className="text-3xl font-bold mb-5">Login</h1>

        <input
          className="border p-3 w-full mb-3"
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          className="border p-3 w-full mb-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button
          className="bg-blue-700 text-white px-6 py-3 rounded-lg"
          onClick={handleLogin}
        >
          Login
        </button>

        <p className="mt-4">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
