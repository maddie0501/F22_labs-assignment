"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace("/");
    }
  }, [user, router]);

  return (
    <div>
      <h1 className="text-xl font-semibold text-center pb-5">
        Welcome to Dashboard
      </h1>

      <div className="flex justify-center items-center">
        <button
          className="bg-blue-400  text-white rounded shadow-md p-2"
          onClick={() => logout()}
        >
          LogOut
        </button>
      </div>
    </div>
  );
}
