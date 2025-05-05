"use client";

import { FC } from "react";
import HomePage from "../(components)/HomePage";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const Page: FC = () => {
  const { userEmail, userId, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="bg-slate-900 min-h-screen flex items-center justify-center text-white">
        <p>Loading user...</p>
      </div>
    );
  }

  if (!userEmail || !userId) {
    return (
      <div className="bg-slate-900 min-h-screen flex items-center justify-center text-white">
        <p>User not logged in</p>
      </div>
    );
  }

  return (
    <section className="bg-slate-900 min-h-screen text-white flex flex-col justify-between">
      <header className="flex flex-col items-center justify-center">
        <div className="sticky top-0 z-50 flex items-center gap-10 justify-between">
          <Link
            href="/"
            className="border px-3 py-1 rounded hover:bg-slate-200 hover:text-black transition-all duration-300 font-bold ease-in-out"
          >
            Home
          </Link>
          <h1 className="text-2xl font-bold text-center py-4">
            💬 Realtime Chat
          </h1>
        </div>
        <p className="text-center text-gray-500">
          Press Ctrl + K or Spacebar to focus the input
        </p>
      </header>

      <HomePage userEmail={userEmail} userId={userId} />
    </section>
  );
};

export default Page;