'use client';

export default function Error({ error, retry }) {
  return (
    <main>
      <h1>⚠️ 문제가 발생했습니다</h1>
      <p>{error.message}</p>
      <button className="status-btn" onClick={() => retry()}>다시 시도</button>
    </main>
  );
}