// app/admin/page.js (server component)
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/signin");
  if (session.user.role !== "admin") {
    return new Response("Forbidden", { status: 403 }); // or redirect to 403 UI
  }
  return <main className="p-6"> <h1>Admin Dashboard</h1> </main>;
}
