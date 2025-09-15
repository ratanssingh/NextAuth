"use client";
import Link from "next/link";
import { signOut } from "next-auth/react";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold">My Dashboard</h1>
        <div className="flex gap-6">
          <Link href="/dashboard" className="hover:text-gray-200">
            Dashboard
          </Link>
          <Link href="/about" className="hover:text-gray-200">
            About
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="bg-white text-indigo-600 px-3 py-1 rounded-md hover:bg-gray-100"
          >
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  );
}
