// lib/users.js
import bcrypt from "bcryptjs";

// In a real app you would use a DB (Prisma, etc.). This is just a demo in-memory store.
const users = [
  {
    id: "1",
    email: "alice@example.com",
    name: "Alice",
    role: "admin",
    // pre-hash password "password123" with bcrypt (example)
    passwordHash: bcrypt.hashSync("password123", 10),
  },
  {
    id: "2",
    email: "bob@example.com",
    name: "Bob",
    role: "user",
    passwordHash: bcrypt.hashSync("hunter2", 10),
  },
];

export async function findUserByEmail(email) {
  return users.find((u) => u.email === email) ?? null;
}
