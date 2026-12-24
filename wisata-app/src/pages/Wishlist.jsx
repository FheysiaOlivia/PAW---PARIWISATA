import Navbar from "../components/Navbar";
import WishlistContent from "../components/WishlistContent";
import "../App.css";
import "./Wishlist.css";

export default function Wishlist() {
  return (
    <>
      <Navbar />
      <main className="wishlist-page">
        <section className="wishlist-heading">
          <p className="section-label">SIMPAN DESTINASI FAVORIT</p>
          <h1>Wishlist Saya</h1>
          <p>Kumpulan tempat yang ingin kamu kunjungi di Kota Palembang.</p>
        </section>
        <WishlistContent />
      </main>
    </>
  );
}
