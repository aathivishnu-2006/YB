import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <Link to="/">Home</Link>
      <Link to="/about">About Me</Link>
      <Link to="/edit">Edit Info</Link>
    </div>
  );
}

export default Navbar;
