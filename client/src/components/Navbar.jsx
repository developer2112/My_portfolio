/* src/components/Navbar.jsx */
import { NavLink, Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top shadow-sm ${isDark ? "navbar-dark bg-dark" : "navbar-light bg-light"
        }`}
    >
      <div className="container">

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <Link className="navbar-brand fw-bold text-primary" to="/">
          MyPortfolio
        </Link>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">

            {[
              { name: "Home", path: "#home" },
              { name: "Portfolio", path: "#portfolio" },
              { name: "Skills", path: "#skills" },
              { name: "Contact", path: "#contact" },
            ].map((item) => (
              <li className="nav-item" key={item.name}>
                <a
                  href={item.path}
                  className={`nav-link px-3 rounded-pill ${isDark
                      ? "text-light"
                      : "text-dark"
                    }`
                  }
                >
                  {item.name}
                </a>
              </li>
            ))}

            {/* 🌙 Theme toggle */}
            <li className="nav-item ms-lg-3">
              <button
                onClick={toggleTheme}
                className={`btn rounded-circle ${isDark ? "btn-outline-light" : "btn-outline-dark"
                  }`}
                style={{ width: 40, height: 40 }}
                aria-label="Toggle theme"
              >
                {/* HERE IS THE ICON LOGIC */}
                <i
                  className={`bi ${isDark ? "bi-sun-fill" : "bi-moon-fill"}`}
                />
              </button>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;