'use client';

import dynamic from 'next/dynamic';

const BookShelf = dynamic(() => import('@/components/BookShelf'), {
  ssr: false,
  loading: () => <p className="loading">📚 책장을 불러오는 중...</p>,
});

export default function BookShelfNoSSR({ initialBooks }) {
  return <BookShelf initialBooks={initialBooks} />;
}