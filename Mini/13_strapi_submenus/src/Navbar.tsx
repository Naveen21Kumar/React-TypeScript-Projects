function Navbar() {
  return (
    <nav>
      <div className="nav-center">
        <h3 className="logo">strapi</h3>
        <div className="nav-links">
          <button className="nav-link">product</button>
          <button className="nav-link">solutions</button>
          <button className="nav-link">resources</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
