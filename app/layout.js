import './globals.css';
import Header from '@/components/Header';

export const metadata = {
  title: {
    default: '나의 책장',
    template: '%s | 나의 책장',
  },
  description: '나만의 독서 기록과 추천 도서를 관리하는 공간입니다.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}