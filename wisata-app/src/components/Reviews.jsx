
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";
import ReviewCard from "./ReviewCard";
import "./Reviews.css";

export default function Reviews({ destination }) {
  const { user } = useAuth();
  const destinationId = String(destination.id);
  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState({
    averageRating: 0,
    totalReviews: 0,
    distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  });
  const [myReview, setMyReview] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadReviews = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await apiRequest(
        `/reviews/${encodeURIComponent(destinationId)}`,
        {
          auth: false,
        },
      );

      setReviews(result.data || []);
      setSummary(
        result.summary || {
          averageRating: 0,
          totalReviews: 0,
          distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
        },
      );

      if (user) {
        const mine = await apiRequest(
          `/reviews/mine/${encodeURIComponent(destinationId)}`,
        );

        setMyReview(mine.data || null);

        if (mine.data) {
          setRating(mine.data.rating);
          setComment(mine.data.comment);
        } else {
          setRating(5);
          setComment("");
        }
      } else {
        setMyReview(null);
        setRating(5);
        setComment("");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [destinationId, user]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (comment.trim().length < 5) {
      setError("Ulasan minimal 5 karakter.");
      return;
    }

    setSubmitting(true);

    try {
      await apiRequest("/reviews", {
        method: "POST",
        body: {
          destinationId,
          destinationName: destination.name,
          rating,
          comment: comment.trim(),
        },
      });

      setMessage(
        myReview
          ? "Ulasan berhasil diperbarui."
          : "Terima kasih! Ulasan berhasil dikirim.",
      );

      await loadReviews();

      // Mengosongkan kolom komentar setelah ulasan berhasil dikirim
      setComment("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (reviewId) => {
    const confirmed = window.confirm("Yakin ingin menghapus ulasan ini?");
    if (!confirmed) return;

    setError("");

    try {
      await apiRequest(`/reviews/${reviewId}`, { method: "DELETE" });
      setMessage("Ulasan berhasil dihapus.");
      await loadReviews();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="reviews-section" id="ulasan">
      <div className="reviews-heading">
        <div>
          <p className="section-label">CERITA PARA PENGUNJUNG</p>
          <h2>Ulasan Pengunjung</h2>
          <p className="reviews-subtitle">
            Bagikan pengalamanmu dan baca cerita pengunjung lainnya.
          </p>
        </div>
      </div>

      <div className="reviews-summary">
        <div className="reviews-average">
          <strong>{summary.averageRating.toFixed(1)}</strong>
          <span className="reviews-stars">
            {"★".repeat(Math.round(summary.averageRating))}
            {"☆".repeat(5 - Math.round(summary.averageRating))}
          </span>
          <small>{summary.totalReviews} ulasan</small>
        </div>

        <div className="rating-breakdown">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = summary.distribution?.[star] || 0;
            const percentage = summary.totalReviews
              ? (count / summary.totalReviews) * 100
              : 0;

            return (
              <div className="rating-row" key={star}>
                <span>{star} ★</span>
                <div className="rating-track">
                  <span style={{ width: `${percentage}%` }} />
                </div>
                <small>{count}</small>
              </div>
            );
          })}
        </div>
      </div>

      {user ? (
        <form className="review-form" onSubmit={handleSubmit}>
          <div className="review-form-heading">
            <h3>{myReview ? "Perbarui ulasanmu" : "Tulis ulasan"}</h3>
            <span>
              {myReview
                ? "Kamu sudah pernah mengulas destinasi ini."
                : "Bagaimana pengalamanmu di sini?"}
            </span>
          </div>

          <div className="review-rating-picker">
            <span>Rating kamu</span>
            <div
              role="radiogroup"
              aria-label="Pilih rating"
              className="rating-picker-stars"
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  className={star <= rating ? "selected" : ""}
                  onClick={() => setRating(star)}
                  aria-label={`${star} bintang`}
                  aria-pressed={rating === star}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Ceritakan pengalamanmu mengunjungi destinasi ini..."
            rows="4"
            maxLength="1000"
            required
          />

          <div className="review-form-bottom">
            <small>{comment.length}/1000 karakter</small>
            <button type="submit" disabled={submitting}>
              {submitting
                ? "Menyimpan..."
                : myReview
                  ? "Perbarui Ulasan"
                  : "Kirim Ulasan"}
            </button>
          </div>
        </form>
      ) : (
        <div className="review-login-prompt">
          <p>Login terlebih dahulu untuk memberikan rating dan ulasan.</p>
          <Link to="/login" state={{ from: `/detail/${destinationId}` }}>
            Login untuk mengulas
          </Link>
        </div>
      )}

      {message && <div className="review-success-message">{message}</div>}
      {error && <div className="review-error-message">{error}</div>}

      <div className="review-list-heading">
        <h3>Semua ulasan</h3>
        <span>{summary.totalReviews} ulasan</span>
      </div>

      {loading ? (
        <p className="review-empty-state">Memuat ulasan...</p>
      ) : reviews.length > 0 ? (
        <div className="review-list">
          {reviews.map((review) => (
            <ReviewCard
              key={review._id}
              review={review}
              isOwner={Boolean(user && review.user?._id === user._id)}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="review-empty-state">
          Belum ada ulasan. Jadilah orang pertama yang berbagi pengalaman!
        </div>
      )}
    </section>
  );
}
