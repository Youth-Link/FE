import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "20px 40px",
      borderBottom: "1px solid #ddd"
    }}>
      <h2>Youth-Link</h2>

      <nav style={{ display: "flex", gap: "20px" }}>
        <span>ABOUT</span>
        <span>TEAM</span>
        <span>INTRODUCE</span>
        <span>COUNSEL</span>
      </nav>

      <Link to="/login">LOGIN</Link>
    </header>
  );
}

export default Navbar;