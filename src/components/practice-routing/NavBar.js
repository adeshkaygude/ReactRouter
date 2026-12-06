import React from "react";
import { Link } from "react-router";

const NavBar = () => {
  return (
    <div>
      <div>
        <Link className="link">
          <h2>Logo</h2>
        </Link>
      </div>
      <div>
        <ul>
          <li>
            <Link className="link" to="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="link" to="/about">
              About
            </Link>
          </li>
          <li>
            <Link className="link" to="/login">
              Login
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default NavBar;
