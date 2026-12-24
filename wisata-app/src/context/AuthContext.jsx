import { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();
const API_URL = 'http://localhost:5000/api/auth';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Cek sesi login dari localStorage saat halaman pertama kali dimuat
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("explore_palembang_user");

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);

        if (parsedUser && typeof parsedUser === "object" && parsedUser.token) {
          setUser(parsedUser);
        } else {
          localStorage.removeItem("explore_palembang_user");
        }
      }
    } catch (error) {
      console.error("Gagal membaca sesi login:", error);
      localStorage.removeItem("explore_palembang_user");
    } finally {
      setLoading(false);
    }
  }, []);

  // Register: Kirim data ke Backend MongoDB
  const register = async (name, email, password) => {
    const res = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Gagal mendaftar');
    return data;
  };

  // Login: Verifikasi ke Backend & simpan JWT token
  const login = async (email, password) => {
    const res = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Email atau password salah');

    setUser(data);
    localStorage.setItem('explore_palembang_user', JSON.stringify(data));
    return data;
  };

  // Update Profile: Kirim perubahan ke Backend dengan menyertakan JWT Token
  const updateProfile = async (profileData) => {
    const res = await fetch(`${API_URL}/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify(profileData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Gagal memperbarui profil');

    setUser(data);
    localStorage.setItem('explore_palembang_user', JSON.stringify(data));
    return data;
  };

  // Logout: Hapus sesi dari state & localStorage
  const logout = () => {
    setUser(null);
    localStorage.removeItem('explore_palembang_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;