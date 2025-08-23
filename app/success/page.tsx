'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SuccessPage() {
  const router = useRouter();
  const [checkingLogin, setCheckingLogin] = useState(true);

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");
    if (!loggedIn) {
      router.replace("/"); // immediately redirect
    } else {
      setCheckingLogin(false); // logged in, stop checking
    }
  }, [router]);

  if (checkingLogin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-lg font-medium text-slate-700">Checking login...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-100">
      <h1 className="text-4xl font-extrabold text-green-800 mb-4">
        🎉 Success!
      </h1>
      <p className="text-lg text-green-700 mb-6">
        You are now logged in.
      </p>
      <button
        onClick={() => {
          localStorage.removeItem("loggedIn");
          router.push("/"); // log out
        }}
        className="bg-red-600 cursor-pointer hover:bg-red-700 text-white px-4 py-2 rounded-lg"
      >
        Log out
      </button>
    </div>
  );
}
