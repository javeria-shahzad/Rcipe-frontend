import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Login = () => {
  const { state, dispatch } = useContext(AppContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch({ type: "LOGIN", payload: { email } });
    alert("Login Successful!");
  };

  return (
    <div className="auth-page">
      {state.user ? (
        <div>
          <h2>Welcome, {state.user.email}</h2>
          <button onClick={() => dispatch({ type: "LOGOUT" })}>Logout</button>
        </div>
      ) : (
        <div className="login-form">
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Login</button>
          </form>
          <p>
            Don't have an account?{" "}
            <span className="link" onClick={() => navigate("/signup")}>
              Create New Account
            </span>
          </p>
        </div>
      )}
    </div>
  );
};

export default Login;
