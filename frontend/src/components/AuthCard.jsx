import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4.5" y="11" width="15" height="9" rx="2" />
      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20c1.4-3.8 4.4-6 7.5-6s6.1 2.2 7.5 6" />
    </svg>
  );
}

function IconField({ icon, ...props }) {
  return (
    <div className="input-shell">
      <span className="input-icon">{icon}</span>
      <input {...props} />
    </div>
  );
}

export function AuthCard() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [mode, setMode] = useState("login");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    login(loginEmail);
    navigate("/admin");
  }

  function handleSignup(e) {
    e.preventDefault();
    login(signupEmail || signupName);
    navigate("/admin");
  }

  return (
    <div className="auth-card">
      <div className="auth-tabs">
        <div className={`auth-tab-indicator ${mode === "signup" ? "is-signup" : ""}`} />
        <button
          type="button"
          className={`auth-tab ${mode === "login" ? "active" : ""}`}
          onClick={() => setMode("login")}
        >
          Log in
        </button>
        <button
          type="button"
          className={`auth-tab ${mode === "signup" ? "active" : ""}`}
          onClick={() => setMode("signup")}
        >
          Sign up
        </button>
      </div>

      <div className="auth-body">
        {mode === "login" ? (
          <form onSubmit={handleLogin}>
            <label>
              Email
              <IconField
                icon={<MailIcon />}
                type="email"
                placeholder="you@example.com"
                required
                autoComplete="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </label>
            <label>
              Password
              <IconField
                icon={<LockIcon />}
                type="password"
                placeholder="••••••••"
                required
                autoComplete="current-password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </label>
            <button type="submit" className="auth-submit">
              Log in
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup}>
            <label>
              Name
              <IconField
                icon={<UserIcon />}
                type="text"
                placeholder="Ada Lovelace"
                required
                autoComplete="name"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
              />
            </label>
            <label>
              Email
              <IconField
                icon={<MailIcon />}
                type="email"
                placeholder="you@example.com"
                required
                autoComplete="email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
              />
            </label>
            <label>
              Password
              <IconField
                icon={<LockIcon />}
                type="password"
                placeholder="At least 8 characters"
                required
                minLength={8}
                autoComplete="new-password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
              />
            </label>
            <button type="submit" className="auth-submit">
              Create account
            </button>
          </form>
        )}

        <p className="auth-switch">
          {mode === "login" ? (
            <>
              No account?{" "}
              <button type="button" onClick={() => setMode("signup")}>
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button type="button" onClick={() => setMode("login")}>
                Log in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
