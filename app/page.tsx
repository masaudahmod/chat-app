"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { FaUser } from "react-icons/fa";

export default function Home() {
  const { userEmail } = useAuth();
  return (
    <>
      <header>
        <title>Chat App</title>
        <meta name="description" content="Chat App" />
        <link rel="icon" href="/favicon.ico" />
      </header>
      <nav className="flex justify-between items-center bg-slate-900 p-4 text-white">
        <h3 className="text-xl capitalize">Private Room</h3>
        <h2>{userEmail ? userEmail : "User not logged in"}</h2>
        <Link href={"/sign-in"}>
          <FaUser className="text-2xl text-slate-200 cursor-pointer" />
        </Link>
      </nav>
      <div className="font-[family-name:var(--font-geist-sans)]">
        <div className="flex justify-center items-center gap-10 mt-10">
          <Link
            href={"/chats"}
            className="border p-2 rounded hover:bg-slate-200 hover:text-black transition-all duration-300 font-bold ease-in-out"
          >
            Your Room
          </Link>
          <Link
            href={"/chat-with-ai"}
            className="border p-2 rounded hover:bg-slate-200 hover:text-black transition-all duration-300 font-bold ease-in-out"
          >
            Explore ChatBot
          </Link>
        </div>
        {/* <main className="flex flex-col items-center sm:items-start">
        <HomePage />{" "}
      </main> */}
      </div>
    </>
  );
}
