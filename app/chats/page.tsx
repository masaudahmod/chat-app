import { FC } from "react";
import HomePage from "../(components)/HomePage";

const page: FC = () => {
  return (
    <>
      <header>
        <h1 className="text-2xl font-bold text-center py-4">
          💬 Realtime Chat
        </h1>
        <p className="text-center text-gray-500">
          Press Ctrl + K or Spacebar to focus the input
        </p>
      </header>
      <HomePage />
    </>
  );
};

export default page;
