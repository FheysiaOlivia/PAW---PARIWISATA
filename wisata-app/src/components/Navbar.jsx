import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand">
          Explore<span>Palembang.</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="active">Home</Link>
          <Link to="/destinasi">Destinasi</Link>
          <Link to="/#tentang">Tentang</Link>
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
