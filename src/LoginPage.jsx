import "./LoginPage.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  // Admin Credentials (You can change these)
  const ADMIN_EMAIL = "admin@resort.com";
  const ADMIN_PASSWORD = "admin123";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    // ✅ Admin Login Check
    if (
      formData.email === ADMIN_EMAIL &&
      formData.password === ADMIN_PASSWORD
    ) {
      alert("Admin Login Successful!");
      localStorage.setItem("isAdmin", "true"); // Save admin session
      navigate("/AdminPanel");
      return;
    }

    // ✅ Normal User Login
    alert("Login successful! Welcome back.");
    localStorage.setItem("isAdmin", "false");
    navigate("/");
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Resort Login</h1>
        <p>Login as Guest or Admin</p>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <button className="auth-btn" type="submit">
          Login
        </button>

        <p className="auth-link">
          Don’t have an account? <Link to="/SignupPage">Sign up</Link>
        </p>

        
      </form>
    </div>
  );
}

export default Login;
