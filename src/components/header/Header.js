import React, { useState } from "react";
import "./Header.scss";
import logo from "../../assets/logo.png";
import { NAVBAROPTIONS } from "../../static";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      <div className="container">
        <nav className="navbar">
          <img src={logo} alt="logo" />

          <div className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </div>

          <ul className={`navbar-options ${isOpen ? "active" : ""}`}>
            {NAVBAROPTIONS?.map((i, ind) => (
              <li key={ind} className="navbar-item">
                {i}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
