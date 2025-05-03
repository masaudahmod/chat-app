import Link from "next/link";

export default function Home() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)]">
      
      <div className="flex justify-center items-center mt-10">
        <Link href={"/chats"} className="border p-2 rounded hover:bg-slate-200 hover:text-black transition-all duration-300 font-bold ease-in-out">Your Room</Link>
      </div>
      {/* <main className="flex flex-col items-center sm:items-start">
        <HomePage />{" "}
      </main> */}
    </div>
  );
}
