"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signUp } from "@/services/auth.services";

const Page = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  const handleSignup = async () => {
    try {
      if (!email || !password) {
        setErrorMsg("Email এবং Password দিতে হবে!");
        return;
      }
      const res = await signUp(email, password);
      console.log("Signed up:", res.user);
      router.push("/");
    } catch (error) {
      if (error instanceof Error) {
        setErrorMsg(error.message);
      } else {
        setErrorMsg("Error signing up. Please try again.");
      }
      console.error("Error:", error);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen px-4 bg-gray-700">
      <div className="w-full max-w-md bg-white text-black rounded-2xl shadow-lg p-8 space-y-6">
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Create an Account
        </h2>

        {errorMsg && (
          <div className="text-red-500 text-sm bg-red-700 p-2 rounded-md text-center">
            {errorMsg}
          </div>
        )}

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition cursor-pointer"
            onClick={handleSignup}
          >
            Sign Up
          </button>
        </div>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="text-blue-600 font-medium hover:underline"
          >
            SignIn
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Page;
