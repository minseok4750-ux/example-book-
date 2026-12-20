import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <h1>😢 책을 찾을 수 없습니다</h1>
      <p>주소가 잘못되었거나 삭제된 도서입니다.</p>
      <Link href="/" className="back">← 책장으로 돌아가기</Link>
    </main>
  );
}