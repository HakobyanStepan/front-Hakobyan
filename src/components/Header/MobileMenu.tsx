import React from "react";
import { NavLink } from "react-router-dom";

export const MobileMenu: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  return (
    <>
      <div
        className={`mobile-overlay ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <aside
        className={`mobile-drawer ${isOpen ? "open" : ""}`}
        aria-hidden={!isOpen}
      >
        <div className="mobile-drawer-header">
          <div className="logo_mobile">Logotype</div>
          <button
            className="close-btn"
            onClick={onClose}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <NavLink onClick={onClose} to="/">
            Demos
          </NavLink>

          <NavLink onClick={onClose} to="/lifestyle">
            Post
          </NavLink>

          <NavLink onClick={onClose} to="/travel">
            Categories
          </NavLink>

          <NavLink onClick={onClose} to="/style">
            Shop
          </NavLink>

          <NavLink onClick={onClose} to="/events">
            Buy now
          </NavLink>
        </nav>
      </aside>
    </>
  );
};
