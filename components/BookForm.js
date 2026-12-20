'use client';

import { useState } from 'react';

export default function BookForm({ onAddBook }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('novel');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    onAddBook({
      id: Date.now(),
      title: title.trim(),
      author: author.trim() || '작자 미상',
      genre,
      rating: 0,
      isRead: false,
      isBest: false,
      isCustom: true,
    });

    setTitle('');
    setAuthor('');
    setGenre('novel');
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="책 제목 (필수)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="저자"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option value="novel">📖 소설</option>
        <option value="essay">✍️ 에세이</option>
        <option value="it">💻 IT</option>
        <option value="poem">🌸 시</option>
      </select>
      <button type="submit">추가</button>
    </form>
  );
}