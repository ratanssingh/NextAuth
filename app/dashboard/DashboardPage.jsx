"use client";

import { signOut } from "next-auth/react";

export default function DashboardPage({ session }) {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Welcome to your Dashboard</h1>
      <p>You are logged in as: {session?.user?.email}</p>

      <button
        onClick={() => signOut({ callbackUrl: "/login" })}
        style={{
          marginTop: "1rem",
          padding: "0.5rem 1rem",
          backgroundColor: "#ef4444",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Sign Out
      </button>
    </div>
  );
}
