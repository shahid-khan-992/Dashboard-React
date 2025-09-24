import React from 'react';
import { HiMenuAlt1 } from "react-icons/hi";

const Header = ({ toggleSidebar }) => {
  return (
    <header className="header">
      <button className="menu-btn" onClick={toggleSidebar}>
        <HiMenuAlt1 />
      </button>
      <div>
        <h1 className="welcome-text">Hi, Shahid Pathan</h1>
        <p>Welcome back to my taxi dashboard account let's start now</p>
      </div>
      <input type="text" className="search-bar" placeholder="Search..." />
    </header>
  );
};

export default Header;
