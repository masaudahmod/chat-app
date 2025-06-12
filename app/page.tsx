import { currentUser } from "@/services/auth.services";
import Link from "next/link";
import { FaUser } from "react-icons/fa";
import Banner from "./(components)/Banner";

export default async function Home() {
const Auth = currentUser();
  console.log("Current user:", Auth);
  return (
    <>
      <header>
        <title>Chat App</title>
        <meta name="description" content="Chat App" />
        <link rel="icon" href="/favicon.ico" />
      </header>
      <nav className="flex justify-between items-center bg-slate-900 p-4 text-white">
        <h3>Your Chatting Room</h3>
        <Link href={"/sign-in"}>
          <FaUser className="text-2xl text-slate-200 cursor-pointer" />
        </Link>
      </nav>
      <div className="font-[family-name:var(--font-geist-sans)]">
        <div className="flex justify-center items-center mt-10">
          <Link
            href={"/chats"}
            className="border p-2 rounded hover:bg-slate-200 hover:text-black transition-all duration-300 font-bold ease-in-out"
          >
            Your Room
          </Link>
        </div>
        {/* <main className="flex flex-col items-center sm:items-start">
        <HomePage />{" "}
      </main> */}
      </div>
      <Banner />
    </>
  );
}
