import React from "react";
import { NavLink } from "react-router-dom";
import { IconChevron } from "../../assets/ChevronIcon";

export const Nav: React.FC<{
  isStickyActive: boolean;
  isNavHidden: boolean;
}> = ({ isStickyActive, isNavHidden }) => {
  return (
    <nav
      className={`nav-wrapper ${isStickyActive ? "stuck" : ""} ${
        isNavHidden ? "hidden" : ""
      }`}
      aria-label="Main navigation"
    >
      <div className="container nav-inner">
        <ul className="nav-list">
          <li className="nav-item has-sub">
            <NavLink to="/demos">
              Demos <IconChevron />
            </NavLink>
            <ul className="submenu">
              <li>Sub item 1</li>
              <li>Sub item 2</li>
              <li>Sub item 3</li>
            </ul>
          </li>

          <li className="nav-item has-sub">
            <NavLink to="/lifestyle">
              Post <IconChevron />
            </NavLink>
            <ul className="submenu">
              <li>Sub item 1</li>
              <li>Sub item 2</li>
              <li>Sub item 3</li>
            </ul>
          </li>

          <li className="nav-item has-sub">
            <NavLink to="/travel">
              Features <IconChevron />
            </NavLink>
            <ul className="submenu">
              <li>Sub item 1</li>
              <li>Sub item 2</li>
              <li>Sub item 3</li>
            </ul>
          </li>

          <li className="nav-item has-sub">
            <NavLink to="/categories">
              Categories <IconChevron />
            </NavLink>
            <ul className="submenu">
              <li>Sub item 1</li>
              <li>Sub item 2</li>
              <li>Sub item 3</li>
            </ul>
          </li>

          <li className="nav-item has-sub">
            <NavLink to="/shop">
              Shop <IconChevron />
            </NavLink>
            <ul className="submenu">
              <li>Sub item 1</li>
              <li>Sub item 2</li>
              <li>Sub item 3</li>
            </ul>
          </li>

          <li className="nav-item">
            <NavLink to="/music">Buy now</NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};
