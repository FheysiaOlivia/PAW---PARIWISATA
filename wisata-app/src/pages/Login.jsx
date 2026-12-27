import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import "./Auth.css";

export default function Login() {
  const location = useLocation();
  const [role, setRole] = useState("pengunjung"); // 'pengunjung' | 'admin'
  const [email, setEmail] = useState(location.state?.registeredEmail || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const userData = await login(email, password);

      // Validasi kesesuaian tab yang dipilih dengan role akun dari backend
      if (role === "admin" && userData.role !== "admin") {
        setError("Akun ini bukan akun Admin.");
        setLoading(false);
        return;
      }

      navigate(
        location.state?.from || (userData.role === "admin" ? "/admin" : "/")
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="auth-page">
        <div className="auth-card">
          {/* Tab Pilihan Role */}
          <div className="role-tabs">
            <button
              type="button"
              className={`role-tab ${role === "pengunjung" ? "active" : ""}`}
              onClick={() => {
                setRole("pengunjung");
                setError("");
              }}
            >
              Pengunjung
            </button>
            <button
              type="button"
              className={`role-tab ${role === "admin" ? "active" : ""}`}
              onClick={() => {
                setRole("admin");
                setError("");
              }}
            >
              Admin
            </button>
          </div>

          <div className="auth-header">
            <h2>{role === "pengunjung" ? "Masuk ke Akun" : "Login Admin"}</h2>
            <p>
              {role === "pengunjung"
                ? "Jelajahi destinasi terbaik di ExplorePalembang."
                : "Panel pengelola sistem ExplorePalembang."}
            </p>
          </div>

          {location.state?.registeredEmail && !error && role === "pengunjung" && (
            <div className="auth-alert success">
              Akun berhasil dibuat! Silakan masukkan password Anda untuk masuk.
            </div>
          )}

          {error && <div className="auth-alert error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="login-email">Email</label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  role === "pengunjung"
                    ? "nama@gmail.com"
                    : "admin@explorepalembang.com"
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading
                ? "Memproses..."
                : role === "pengunjung"
                ? "Login"
                : "Masuk sebagai Admin"}
            </button>
          </form>

          {role === "pengunjung" && (
            <div className="auth-footer">
              Belum punya akun? <Link to="/register">Daftar di sini</Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}