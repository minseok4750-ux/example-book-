import Link from 'next/link';
import StarRating from '@/components/StarRating';

export default function BookCard({
  id,
  title,
  author,
  rating = 0,
  isRead = false,
  isBest = false,
  isCustom = false,
  onToggleRead,
  onChangeRating,
  onDelete,
}) {
  return (
    <div className="book-card">
      <h3>
        {isCustom ? (
          title
        ) : (
          <Link href={`/books/${id}`}>{title}</Link>
        )}
        {isBest && <span className="best">BEST</span>}
        {isCustom && <span className="custom-badge">내가 추가</span>}
      </h3>
      <p className="author">{author}</p>

      <StarRating
        rating={rating}
        onChange={(newRating) => onChangeRating(id, newRating)}
      />

      <div className="card-actions">
        <button className="status-btn" onClick={() => onToggleRead(id)}>
          {isRead ? '✅ 다 읽음' : '📖 읽는 중'}
        </button>
        <button className="delete-btn" onClick={() => onDelete(id)}>
          삭제
        </button>
      </div>
    </div>
  );
}