// app/about/page.js
export const revalidate = 60; // regenerate at most once per 60s (ISR)

export default function AboutPage({}) {
  return (
    <main className="p-6">
      <h1>About</h1>
      <p>This page is rendered with ISR: it is cached and revalidated every 60 seconds.</p>
    </main>
  );
}
