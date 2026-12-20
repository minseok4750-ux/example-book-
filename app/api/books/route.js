import books from '@/app/data/menus';

// GET /api/books            → 전체 도서
// GET /api/books?genre=it   → IT 도서만
export async function GET(request) {
  const genre = request.nextUrl.searchParams.get('genre');
  const result = genre
    ? books.filter((book) => book.genre === genre)
    : books;
  return Response.json(result);
}