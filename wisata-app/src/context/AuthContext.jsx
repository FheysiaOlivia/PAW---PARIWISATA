import { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('explore_palembang_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Register: Hanya simpan ke database akun, TIDAK langsung auto-login
  const register = async (name, email, password) => {
    const usersDB = JSON.parse(localStorage.getItem('explore_palembang_users_db') || '[]');
    
    if (usersDB.some((u) => u.email === email)) {
      throw new Error('Email sudah terdaftar, silakan gunakan email lain.');
    }

    const newUser = {
      _id: Date.now().toString(),
      name,
      email,
      password,
      avatar: `https://ui-avatars.com/api/?background=16a34a&color=fff&name=${encodeURIComponent(name)}`,
      bio: 'Travel enthusiast menjelajahi keindahan Palembang.',
      role: email.includes('admin') ? 'admin' : 'user',
      token: 'dummy-jwt-token-' + Date.now(),
    };

    usersDB.push(newUser);
    localStorage.setItem('explore_palembang_users_db', JSON.stringify(usersDB));
    return true;
  };

  // Login: Verifikasi akun & simpan sesi login
  const login = async (email, password) => {
    const usersDB = JSON.parse(localStorage.getItem('explore_palembang_users_db') || '[]');
    const foundUser = usersDB.find((u) => u.email === email && u.password === password);

    if (!foundUser) {
      throw new Error('Email atau password salah (atau akun belum didaftarkan).');
    }

    const { password: _, ...userWithoutPassword } = foundUser;
    setUser(userWithoutPassword);
    localStorage.setItem('explore_palembang_user', JSON.stringify(userWithoutPassword));
    return userWithoutPassword;
  };

  const updateProfile = async (profileData) => {
    const usersDB = JSON.parse(localStorage.getItem('explore_palembang_users_db') || '[]');
    const updatedDB = usersDB.map((u) => {
      if (u._id === user._id) {
        return {
          ...u,
          name: profileData.name || u.name,
          bio: profileData.bio ?? u.bio,
          avatar: profileData.avatar || u.avatar,
          ...(profileData.password && { password: profileData.password }),
        };
      }
      return u;
    });

    localStorage.setItem('explore_palembang_users_db', JSON.stringify(updatedDB));

    const updatedUser = {
      ...user,
      name: profileData.name || user.name,
      bio: profileData.bio ?? user.bio,
      avatar: profileData.avatar || user.avatar,
    };

    setUser(updatedUser);
    localStorage.setItem('explore_palembang_user', JSON.stringify(updatedUser));
    return updatedUser;
  };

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