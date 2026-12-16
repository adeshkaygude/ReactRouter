import React, { useState } from "react";
import { useNavigate } from "react-router";

const Login = ({ setIsAuth }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    userName: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value,
    });
  };

  const handleLogin = () => {
    if (user.userName === "abc" && user.password === "abcd123") {
      setIsAuth(true);

      navigate("/dashboard");
    } else {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div>
      <h2>Login Page</h2>

      <input
        type="text"
        name="userName"
        placeholder="Enter Username"
        value={user.userName}
        onChange={handleChange}
      />

      <br />
      <br />

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        value={user.password}
        onChange={handleChange}
      />

      <br />
      <br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
