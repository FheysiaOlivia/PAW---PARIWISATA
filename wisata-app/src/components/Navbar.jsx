import { NavLink, Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand">
          Explore<span>Palembang.</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/destinasi">Destinasi</NavLink>
          <NavLink to="/tentang">Tentang</NavLink>
        </div>

        <div className="nav-auth">
          <Link to="/login" className="login">Login</Link>
          <Link to="/register" className="register">Daftar</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
