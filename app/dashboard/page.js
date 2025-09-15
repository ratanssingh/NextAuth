import Navbar from "../components/Navbar";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome, {session?.user?.name || "Guest"} 👋
        </h1>
        <p className="text-gray-600">
          This is your dashboard. You can add charts, tables, or analytics here.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 bg-white shadow rounded-lg">
            <h2 className="text-lg font-semibold mb-2">User Info</h2>
            <p>Email: {session?.user?.email}</p>
            <p>Role: {session?.user?.role}</p>
          </div>
          <div className="p-6 bg-white shadow rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Quick Stats</h2>
            <p>Some dashboard content here...</p>
          </div>
        </div>
      </main>
    </div>
  );
}
