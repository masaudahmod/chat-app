"use client"; // if using App Router

import { signIn } from "@/services/auth.services";
import { useState } from "react";

const Page = () => {
  const [email, setEmail] = useState<string | null>(null);
  const [password, setPassword] = useState<string | null>(null);

  const handleLogin = async () => {
    if (!email || !password) {
      console.error("Email and password are required");
      return;
    }
    try {
      const res = await signIn(email, password);
      console.log("Logged in:", res.user);
    } catch (error) {
      console.error("Error:", (error as Error).message);
    }
  };

  return (
    <div>
      <input type="email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Page;
