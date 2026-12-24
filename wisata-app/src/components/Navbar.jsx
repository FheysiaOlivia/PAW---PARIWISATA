import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand">
          Explore<span>Palembang.</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/destinasi">Destinasi</NavLink>
          <NavLink to="/wishlist">Wishlist</NavLink>
          <NavLink to="/tentang">Tentang</NavLink>
        </div>

        <div className="nav-auth">
          {user ? (
            <Link to="/profile" className="register">
              Halo, {user.name.split(" ")[0]}
            </Link>
          ) : (
            <>
              <Link to="/login" className="login">
                Login
              </Link>
              <Link to="/register" className="register">
                Daftar
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
