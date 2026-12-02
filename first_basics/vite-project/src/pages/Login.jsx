import { useState } from "react";
import Navbar from "../components/Narbar";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [islogin, setIsLogin] = useState(false);
  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }
    alert("Login successfully");
    setIsLogin(true);

    console.log(email, password);
  };

  return (
    <div>
      <Navbar />
      <div className="login-container">
        <div className="login-card">
          <h2>login page </h2>

          <br />

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <input
                className="input-group"
                type="email"
                placeholder="enter the email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>{" "}
            <br />
            <div className="input-group">
              <input
                type="password"
                placeholder="enther the password"
                value={password}
                onChange={(e) => e.target.value}
              />
            </div>{" "}
            <br />
            <button type="submit" className="login-btn">
              {" "}
              login{" "}
            </button>
            <h4 className="footer-text">
              Don't have an account? <Link to="/register">Register here</Link>
            </h4>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
