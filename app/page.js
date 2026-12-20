import { getBooks } from '@/lib/books';
import BookShelfNoSSR from '@/components/BookShelfNoSSR';

export default async function Home() {
  const books = await getBooks();

  return (
    <main>
      <h1>오늘의 책장</h1>
      <BookShelfNoSSR initialBooks={books} />
    </main>
  );
}