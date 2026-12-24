import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

export default function WishlistContent() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState("");

  const loadWishlist = useCallback(async () => {
    if (!user) {
      setItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const result = await apiRequest("/wishlist");
      setItems(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadWishlist();
  }, [loadWishlist]);

  const handleRemove = async (destinationId) => {
    setRemovingId(destinationId);
    setError("");
    try {
      await apiRequest(`/wishlist/${encodeURIComponent(destinationId)}`, {
        method: "DELETE",
      });
      setItems((currentItems) =>
        currentItems.filter((item) => item.destinationId !== destinationId),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setRemovingId("");
    }
  };

  if (!user) {
    return (
      <div className="wishlist-message-card">
        <div className="wishlist-empty-icon">♡</div>
        <h2>Login untuk melihat wishlist</h2>
        <p>
          Masuk ke akunmu agar destinasi favorit tersimpan dan bisa dibuka
          kembali.
        </p>
        <Link
          to="/login"
          state={{ from: "/wishlist" }}
          className="wishlist-primary-link"
        >
          Login sekarang
        </Link>
      </div>
    );
  }

  if (loading) {
    return <div className="wishlist-message-card">Memuat wishlist...</div>;
  }

  return (
    <section className="wishlist-content">
      {error && <div className="wishlist-alert">{error}</div>}

      {items.length === 0 ? (
        <div className="wishlist-message-card">
          <div className="wishlist-empty-icon">♡</div>
          <h2>Belum ada destinasi tersimpan</h2>
          <p>
            Tekan tombol Simpan Wishlist pada halaman detail destinasi untuk
            menambahkannya di sini.
          </p>
          <Link to="/destinasi" className="wishlist-primary-link">
            Jelajahi destinasi
          </Link>
        </div>
      ) : (
        <>
          <div className="wishlist-list-heading">
            <span>{items.length} destinasi tersimpan</span>
            <Link to="/destinasi">+ Tambah destinasi</Link>
          </div>

          <div className="wishlist-grid">
            {items.map((item) => {
              const destination = item.destination || {};
              return (
                <article className="wishlist-card" key={item._id}>
                  <Link
                    to={`/detail/${item.destinationId}`}
                    className="wishlist-card-image-link"
                  >
                    {destination.image ? (
                      <img src={destination.image} alt={destination.name} />
                    ) : (
                      <div className="wishlist-image-placeholder">🌿</div>
                    )}
                  </Link>

                  <div className="wishlist-card-body">
                    <span className="wishlist-card-category">
                      {destination.category || "Wisata"}
                    </span>
                    <h2>{destination.name || "Destinasi wisata"}</h2>
                    <p className="wishlist-card-location">
                      📍 {destination.location || "Palembang"}
                    </p>
                    <p className="wishlist-card-description">
                      {destination.description ||
                        "Destinasi favorit yang kamu simpan."}
                    </p>
                    <div className="wishlist-card-actions">
                      <Link to={`/detail/${item.destinationId}`}>
                        Lihat detail
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleRemove(item.destinationId)}
                        disabled={removingId === item.destinationId}
                      >
                        {removingId === item.destinationId
                          ? "Menghapus..."
                          : "Hapus ♡"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
