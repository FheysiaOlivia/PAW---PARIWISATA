import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import "./Auth.css";

export default function Profile() {
  const { user, updateProfile, uploadProfilePhoto, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [password, setPassword] = useState("");
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else {
      setName(user.name || "");
      setBio(user.bio || "");
    }
  }, [user, navigate]);

  // Membuat preview foto yang dipilih
  useEffect(() => {
    if (!selectedPhoto) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedPhoto);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedPhoto]);

  if (!user) return null;

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/jpg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Format foto harus JPG, JPEG, PNG, atau WEBP.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Ukuran foto maksimal 5 MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setMessage("");
    setSelectedPhoto(file);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      // Update data profil terlebih dahulu
      await updateProfile({
        name,
        bio,
        ...(password && { password }),
      });

      // Upload foto jika user memilih foto baru
      if (selectedPhoto) {
        await uploadProfilePhoto(selectedPhoto);
        setSelectedPhoto(null);
      }

      setPassword("");
      setMessage("Profil berhasil diperbarui!");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const avatarSource =
    preview ||
    user.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || "User")}`;

  return (
    <>
      <Navbar />

      <div className="auth-page">
        <div className="auth-card profile-card">
          {message && <div className="auth-alert success">{message}</div>}
          {error && <div className="auth-alert error">{error}</div>}

          <form onSubmit={handleUpdate}>
            <div className="profile-edit-header">
              <div className="profile-edit-avatar">
                <img
                  src={avatarSource}
                  alt="Foto profil"
                  className="profile-edit-avatar-image"
                />
                <label
                  htmlFor="profile-photo"
                  className="profile-camera-button"
                  title="Ubah foto profil"
                  aria-label="Ubah foto profil"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 4l1.2-2h3.6L15 4h3a3 3 0 013 3v9a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h3zm3 13a4.5 4.5 0 100-9 4.5 4.5 0 000 9zm0-2a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                  </svg>
                </label>
                <input
                  id="profile-photo"
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp"
                  onChange={handlePhotoChange}
                  hidden
                />
              </div>

              <div className="profile-edit-details">
                <h3>{user.name}</h3>
                <span>{user.role || "User"}</span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="btn-danger profile-edit-logout"
              >
                Logout
              </button>
            </div>

            <div className="form-group">
              <label>Nama Lengkap</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" disabled value={user.email} />
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea
                rows="3"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Password Baru (Kosongkan jika tidak diubah)</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
            >
              {loading ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
