
import { useState } from "react";
import { BookOpen, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

import useAuthStore from "../store/authStore";

function Login() {
  const navigate = useNavigate();

  const login = useAuthStore((state) => state.login);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const success = login(email.trim(), password);

    if (success) {
      navigate("/");
    } else {
      setError("Invalid email or password.");
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          <BookOpen size={35} />
        </div>

        <h1>Welcome to BookNest</h1>
        <p className="login-subtitle">
          Sign in to access your library account.
        </p>

        <form onSubmit={handleLogin}>

          <div className="login-input-group">
            <label htmlFor="email">Email Address</label>

            <div className="login-input">
              <Mail size={19} />

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="login-input-group">
            <label htmlFor="password">Password</label>

            <div className="login-input">
              <Lock size={19} />

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
          </div>

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="login-btn">
            Sign In
          </button>

        </form>

        <div className="demo-accounts">
          <h3>Demo Login Details</h3>

          <p>
            <strong>Librarian:</strong> admin@booknest.com
          </p>
          <p>
            <strong>Password:</strong> admin123
          </p>

          <div className="demo-divider"></div>

          <p>
            <strong>Member:</strong> member@booknest.com
          </p>
          <p>
            <strong>Password:</strong> member123
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;
