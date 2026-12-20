import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import books from '@/app/data/menus';
import { getBook } from '@/lib/books';

const genreLabels = {
  novel: '📖 소설',
  essay: '✍️ 에세이',
  it: '💻 IT',
  poem: '🌸 시',
};

export function generateStaticParams() {
  return books.map((book) => ({ id: String(book.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = await getBook(id);
  return { title: book ? book.title : '없는 책' };
}

export default function BookDetailPage({ params }) {
  return (
    <main>
      <Link href="/" className="back">← 책장으로</Link>

      <Suspense fallback={<p className="loading">📚 책 정보를 불러오는 중...</p>}>
        <BookDetail params={params} />
      </Suspense>
    </main>
  );
}

async function BookDetail({ params }) {
  const { id } = await params;
  const book = await getBook(id);

  if (!book) notFound();

  const stars = '★'.repeat(book.rating) + '☆'.repeat(5 - book.rating);

  return (
    <article className="detail">
      <span className="genre-tag">{genreLabels[book.genre] || book.genre}</span>
      <h1>
        {book.title}
        {book.isBest && <span className="best">BEST</span>}
      </h1>
      <p className="author">{book.author}</p>
      <p className="stars detail-stars">{stars}</p>
      <p className="desc">{book.desc || '등록된 책 소개가 없습니다.'}</p>
    </article>
  );
}