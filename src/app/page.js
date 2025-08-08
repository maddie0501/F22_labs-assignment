"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from '@/context/AuthContext'
import { useRouter } from "next/navigation";

export default function Home() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const sucessLogin = login(email, password);
    if (sucessLogin) {
      router.push("/dashboard");
    } else {
      // router.push("/");
      setError("Invalid Credentials");
    }
  };
  return (
    <div className=" flex flex-col items-center justify-center min-h-screen bg-gray-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-20 rounded shadow-md "
      >
        <h2 className="text-xl font-semibold text-center pb-5">Login User</h2>
        <input
          className="w-full p-2 mb-3 border rounded"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="w-full p-2 mb-3 border rounded"
          type="password"
          placeholder="Your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="text-gray-400 mb-2">{error}</p>}

        <button className="bg-blue-400 w-full text-white rounded shadow-md p-2">
          Login
        </button>
      </form>
    </div>
  );
}
