import { div } from "framer-motion/client";
import React from "react";

const Header = () => {
  return (
    <div className="header">
      <div className="logo">
        <a href="/">
        <h1>Chez Mimi</h1>
        </a>
      </div>

      <nav className="navigation">
        <ul>
          <li>
            <a href="./home.jsx">Home</a>
          </li>
          <li>
            <a href="/">Category</a>
          </li>
          <li>
            <a href="/">About</a>
          </li>
          <li>
            <a href="/">Contact</a>
          </li>
        </ul>
      </nav>

      <div className="btn">
        <button type="button">Reserve</button>
      </div>
    </div>
  );
};

export default Header;
