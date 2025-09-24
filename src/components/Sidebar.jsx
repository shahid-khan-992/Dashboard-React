import React from 'react';
import logo from '../assets/logo.png';

const Sidebar = ({ show, toggle }) => {
  return (
    <aside className={`sidebar ${show ? 'show' : ''}`}>
      <div className="sidebar-header">
        <div className='logo-wrapper flex gap-half'>
          <img src={logo} alt="Logo" style={{ width: '30px' }} />
          <h2 className='logo'>Logo</h2>
        </div>
        <button className="close-btn" onClick={toggle}>×</button>
      </div>

      <nav className="nav-links">
        <ul>
          <li className='flex gap-1'>
            <i className="fa-solid fa-box"></i>
            <a href="#">Dashboard</a>
          </li>
          <li className='flex gap-1'>
            <i className="fa-solid fa-user"></i>
            <a href="#">Profile</a>
          </li>
          <li className='flex gap-1'>
            <i className="fa-solid fa-chart-line"></i>
            <a href="#">Analytics</a>
          </li>
          <li className='flex gap-1'>
            <i className="fa-solid fa-envelope"></i>
            <a href="#">Messages</a>
          </li>
          <li className='flex gap-1'>
            <i className="fa-solid fa-file-alt"></i>
            <a href="#">Reports</a>
          </li>
          <li className='flex gap-1'>
            <i className="fa-solid fa-gear"></i>
            <a href="#">Settings</a>
          </li>
          <li className='flex gap-1'>
            <i className="fa-solid fa-headset"></i>
            <a href="#">Support</a>
          </li>
        </ul>

        <div className='mt'>
          <button className='logout flex gap-half'>
            Logout
            <i className="fa-solid fa-right-from-bracket"></i>
          </button>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
