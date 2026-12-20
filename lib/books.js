import books from '@/app/data/menus';

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getBooks() {
  'use cache';
  await delay(500);
  return books;
}

export async function getBook(id) {
  'use cache';
  await delay(300);
  return books.find((book) => book.id === Number(id));
}