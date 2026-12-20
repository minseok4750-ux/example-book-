'use client';

import { useState, useEffect } from 'react';
import BookCard from '@/components/BookCard';
import BookForm from '@/components/BookForm';
import Section from '@/components/Section';

const STORAGE_KEY = 'my-bookshelf';

const genres = [
  { key: 'all', label: '전체' },
  { key: 'novel', label: '📖 소설' },
  { key: 'essay', label: '✍️ 에세이' },
  { key: 'it', label: '💻 IT' },
  { key: 'poem', label: '🌸 시' },
];

export default function BookShelf({ initialBooks }) {
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialBooks;
  });
  const [keyword, setKeyword] = useState('');
  const [genre, setGenre] = useState('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  function toggleRead(id) {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, isRead: !book.isRead } : book
      )
    );
  }

  function changeRating(id, newRating) {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, rating: newRating } : book
      )
    );
  }

  function addBook(newBook) {
    setBooks([newBook, ...books]);
  }

  function deleteBook(id) {
    setBooks(books.filter((book) => book.id !== id));
  }


  // 파생 데이터: 통계
  const readCount = books.filter((book) => book.isRead).length;
  const percent =
    books.length === 0 ? 0 : Math.round((readCount / books.length) * 100);
  const topBooks = books.filter((book) => book.rating === 5);

  // 파생 데이터: 검색 및 장르 필터
  const filtered = books
    .filter((book) => genre === 'all' || book.genre === genre)
    .filter((book) => book.title.includes(keyword.trim()));

  return (
    <section>
      <div className="stats">
        <div className="stat">전체 <b>{books.length}</b>권</div>
        <div className="stat">다 읽은 책 <b>{readCount}</b>권</div>
        <div className="stat">독서 진행률 <b>{percent}</b>%</div>
      </div>
      <div className="bar">
        <div style={{ width: `${percent}%` }} />
      </div>

      {topBooks.length > 0 && (
        <p className="notice">
          ⭐ 별점 5점 추천: {topBooks.map((book) => book.title).join(', ')}
        </p>
      )}

      <BookForm onAddBook={addBook} />

      <input
        className="search"
        type="text"
        placeholder="책 제목을 입력하세요"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="tabs">
        {genres.map((item) => (
          <button
            key={item.key}
            className={genre === item.key ? 'tab active' : 'tab'}
            onClick={() => setGenre(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p>검색 결과 {filtered.length}권</p>

      {filtered.length === 0 ? (
        <p className="empty">
          {keyword.trim()
            ? `“${keyword.trim()}”에 해당하는 책이 없습니다.`
            : '조건에 맞는 책이 없습니다.'}
        </p>
      ) : genre === 'all' && keyword.trim() === '' ? (
        genres
          .filter((item) => item.key !== 'all')
          .map((item) => (
            <Section
              key={item.key}
              label={item.label}
              books={books.filter((book) => book.genre === item.key)}
              onToggleRead={toggleRead}
              onChangeRating={changeRating}
              onDelete={deleteBook}
            />
          ))
      ) : (
        <div className="book-grid">
          {filtered.map((book) => (
            <BookCard
              key={book.id}
              {...book}
              onToggleRead={toggleRead}
              onChangeRating={changeRating}
              onDelete={deleteBook}
            />
          ))}
        </div>
      )}
    </section>
  );
}