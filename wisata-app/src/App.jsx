import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ScrollToTop from "./components/ScrollToTop";
import BackToTop from "./components/BackToTop";
import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DetailDestination from "./pages/DetailDestination";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Wishlist from "./pages/Wishlist";
import Chatbot from "./components/Chatbot";
import AdminDashboard from "./pages/AdminDashboard"; // <-- Sesuaikan path jika ada di dalam subfolder lain
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <BackToTop />

        
<Routes>
  {/* Halaman Pengguna */}
  <Route element={<MainLayout />}>
    <Route path="/" element={<Home />} />
    <Route path="/destinasi" element={<Destinations />} />
    <Route path="/detail/:id" element={<DetailDestination />} />
    <Route path="/tentang" element={<About />} />
    <Route path="/wishlist" element={<Wishlist />} />
  </Route>

  {/* Halaman Lain */}
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/profile" element={<Profile />} />

  {/* Halaman Admin */}
  <Route path="/admin" element={<AdminDashboard />} />
</Routes>

        <Chatbot />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;