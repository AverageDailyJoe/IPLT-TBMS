import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/dashboard" className="logo">TBMS IPLT</Link>
        <ul className="nav-links">
          {user?.username ? (
            <>
              <li><span className="font-medium">Halo, {user.nama}</span></li>
              <li>
                <button
                  onClick={onLogout}
                  className="px-4 py-2 bg-primary-blue text-white rounded-md font-medium "
                >
                  Log Out
                </button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/#about">Tentang Kami</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;