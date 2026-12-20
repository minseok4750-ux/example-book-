'use client';

export default function StarRating({ rating = 0, onChange }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className="star-btn"
          onClick={() => onChange(star)}
        >
          {star <= rating ? '★' : '☆'}
        </button>
      ))}
    </div>
  );
}