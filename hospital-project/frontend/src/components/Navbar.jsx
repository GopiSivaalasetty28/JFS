import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#0077b6",
        padding: "15px",
      }}
    >
      <Link to="/" style={{ color: "white", marginRight: "20px" }}>
        Home
      </Link>

      <Link to="/about" style={{ color: "white", marginRight: "20px" }}>
        About
      </Link>

      <Link to="/doctors" style={{ color: "white", marginRight: "20px" }}>
        Doctors
      </Link>

      <Link to="/appointment" style={{ color: "white" }}>
        Appointment
      </Link>
    </nav>
  );
}

export default Navbar;