import React, { useState } from "react";
import { Navigate, Route, Routes } from "react-router";

import Header from "./Header";
import Home from "./Home";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Contact from "./Contact";
import Profile from "./Profile";

const RouteSecurity = () => {
  const [isAuth, setIsAuth] = useState(false);

  // Private Route
  const PrivateRoute = ({ children }) => {
    return isAuth ? children : <Navigate to="/login" replace />;
  };

  return (
    <div>
      <Header isAuth={isAuth} setIsAuth={setIsAuth} />

      <h3>Route Security</h3>

      <Routes>
        <Route index element={<Home />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login setIsAuth={setIsAuth} />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default RouteSecurity;
