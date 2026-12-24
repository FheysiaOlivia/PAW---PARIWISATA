import "./Reviews.css";

const formatDate = (date) => {
  if (!date) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
};

export default function ReviewCard({ review, isOwner, onDelete }) {
  const reviewer = review.user || {};

  return (
    <article className="review-card">
      <div className="review-card-top">
        <div className="review-author">
          <img
            src={
              reviewer.avatar ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(reviewer.name || "User")}`
            }
            alt={reviewer.name || "Pengguna"}
          />
          <div>
            <h4>{reviewer.name || "Pengguna ExplorePalembang"}</h4>
            <span>{formatDate(review.updatedAt || review.createdAt)}</span>
          </div>
        </div>

        <div
          className="review-card-rating"
          aria-label={`Rating ${review.rating} dari 5`}
        >
          {"★".repeat(review.rating)}
          {"☆".repeat(5 - review.rating)}
        </div>
      </div>

      <p className="review-card-comment">{review.comment}</p>

      {isOwner && (
        <button
          type="button"
          className="review-delete-button"
          onClick={() => onDelete(review._id)}
        >
          Hapus ulasan
        </button>
      )}
    </article>
  );
}
