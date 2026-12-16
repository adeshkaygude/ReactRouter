import React from "react";
import { Link, useNavigate } from "react-router";

const Header = ({ isAuth, setIsAuth }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAuth(false);
    navigate("/login");
  };

  return (
    <div>
      <h2>My Website</h2>
      <Link to="/">Home</Link> {" | "}
      <Link to="/contact">Contact</Link> {" | "}
      {!isAuth && <Link to="/login">Login</Link>}
      {isAuth && (
        <>
          {" | "}
          <Link to="/dashboard">Dashboard</Link>
          {" | "}
          <Link to="/profile">Profile</Link>
          {" | "}
          <button onClick={handleLogout}>Logout</button>
        </>
      )}
      <hr />
    </div>
  );
};

export default Header;
