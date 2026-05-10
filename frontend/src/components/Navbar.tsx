import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        FNOL Claims
      </Link>
      <div className="navbar-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Dashboard
        </Link>
        <Link
          to="/claims"
          className={location.pathname === "/claims" ? "active" : ""}
        >
          All Claims
        </Link>
        <Link
          to="/submit"
          className={location.pathname === "/submit" ? "active" : ""}
        >
          New Claim
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
