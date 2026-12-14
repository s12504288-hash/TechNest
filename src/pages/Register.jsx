import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleRegister() {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    if (register(name, email, password)) {
      alert("Account created successfully!");
      navigate("/login");
    } else {
      alert("Email already exists");
    }
  }

  return (
    <div className="page">
      <div className="about-box">
        <h1 className="text-3xl font-bold mb-5">Create Account</h1>

        <input
          className="border p-3 w-full mb-3"
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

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
          onClick={handleRegister}
        >
          Register
        </button>

        <p className="mt-4">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
