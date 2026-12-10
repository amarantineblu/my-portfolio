import { useEffect, useState } from "react";
import { Outlet, Link, useLocation, NavLink } from "react-router-dom";
import "./../assets/style.css";
import { logVisitor } from "./../utils/logVisitor";

export default function GuestLayout() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("portfolio-theme") === "dark",
  );

  useEffect(() => {
    logVisitor(undefined, location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    // clear existing classes
    document.body.className = "";

    // derive class from pathname
    const path =
      location.pathname === "/" ? "home" : location.pathname.replace("/", "");
    document.body.classList.add(path);
    document.body.classList.add("guest");
  }, [location]);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [location, darkMode]);

  useEffect(() => {
    localStorage.setItem("portfolio-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <>
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            Home
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbarSupportedContent"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span
              id="menu-bar"
              className={`bi ${menuOpen ? "bi-x-square-fill" : "bi-grid-1x2-fill"}`}
            ></span>
          </button>
          <div
            className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink
                  className="nav-link"
                  to="/about"
                  onClick={() => setMenuOpen(false)}
                >
                  About
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link"
                  to="/experiences"
                  onClick={() => setMenuOpen(false)}
                >
                  Portfolio
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link"
                  to="/projects"
                  onClick={() => setMenuOpen(false)}
                >
                  Projects
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link"
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="btn-group p-2">
          <button className="btn btn-sm me-2 ">
            <i className="bi bi-person-lock "></i>
          </button>
          <button
            className="btn btn-sm me-2"
            type="button"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={darkMode}
            onClick={() => setDarkMode((isDarkMode) => !isDarkMode)}
          >
            <i className={`bi ${darkMode ? "bi-sun" : "bi-moon"}`} aria-hidden="true"></i>
          </button>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>
    </>
  );
}
