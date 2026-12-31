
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

        <div className="login-logo" aria-hidden="true">
          <BookOpen size={35} />
        </div>

        <h1>Welcome to BookNest</h1>

        <p className="login-subtitle">
          Sign in to access your library account.
        </p>

        <form
          onSubmit={handleLogin}
          aria-label="BookNest login form"
        >

          <div className="login-input-group">
            <label htmlFor="email">Email Address</label>

            <div className="login-input">
              <Mail size={19} aria-hidden="true" />

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="username"
                aria-invalid={error ? true : false}
                aria-describedby={error ? "login-error" : undefined}
                required
              />
            </div>
          </div>

          <div className="login-input-group">
            <label htmlFor="password">Password</label>

            <div className="login-input">
              <Lock size={19} aria-hidden="true" />

              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                aria-invalid={error ? true : false}
                aria-describedby={error ? "login-error" : undefined}
                required
              />
            </div>
          </div>

          {error && (
            <p
              id="login-error"
              className="login-error"
              role="alert"
              aria-live="assertive"
            >
              {error}
            </p>
          )}

          <button type="submit" className="login-btn">
            Sign In
          </button>

      
        <div className="demo-account">
          <h4>Librarian Account</h4>
          <p>Email: sisuru@gmail.com</p>
          <p>Password: sisuru2007</p>
        </div>

       <div className="demo-account">
          <h4>Member Account</h4>
          <p>Email: Jhon@gmail.com</p>
          <p>Password: member123</p>
      </div>
    

    </form>
  </div>
  
  </div>
  );
}

export default Login;
