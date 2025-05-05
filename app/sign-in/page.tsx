"use client";

import { signIn } from "@/services/auth.services";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const LoginPage = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Email এবং Password দিতে হবে!");
      return;
    }

    try {
      const res = await signIn(email, password);
      console.log("✅ Logged in:", res.user);
      router.push("/");
    } catch (error) {
      setError((error as Error).message || "Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-900 px-4">
      <div className="w-full max-w-sm bg-slate-800 p-6 rounded-xl shadow-lg space-y-6">
        <h2 className="text-2xl font-bold text-center text-white">Login to Your Account</h2>

        {error && (
          <div className="bg-red-600 text-white text-sm p-2 rounded text-center">{error}</div>
        )}

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 bg-slate-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 bg-slate-700 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition"
          >
            Login
          </button>
        </div>

        <p className="text-sm text-gray-400 text-center">
          Don&apos;t have an account?{" "}
          <Link href="/sign-up" className="text-blue-400 hover:underline">
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;