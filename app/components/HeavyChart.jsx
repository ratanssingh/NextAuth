// components/HeavyChart.jsx
"use client";
// Example heavy component - simulate heavy client bundle (e.g., Chart lib)
import { useEffect, useState } from "react";

export default function HeavyChart() {
  const [data, setData] = useState(null);
  useEffect(() => {
    // simulate a heavy client-side load or network call
    setTimeout(() => setData([5, 10, 3, 7, 12]), 200);
  }, []);
  if (!data) return <div>Loading chart…</div>;
  return (
    <div>
      <h3>Client-side chart (loaded dynamically)</h3>
      <pre>{JSON.stringify(data)}</pre>
    </div>
  );
}
