"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import InfinityLogo from "@/components/ui/InfinityLogo";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("demo@beyond.app");
  const [password, setPassword] = useState("demo123");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    router.replace("/home");
  }

  return (
    <div className="min-h-[80vh] flex flex-col justify-center gap-6">
      <div className="text-center">
        <InfinityLogo />
        <h1 className="text-2xl font-bold mt-4">Welcome to Beyond</h1>
        <p className="opacity-80">Sign in to continue</p>
      </div>
      <form onSubmit={onSubmit} className="glass card space-y-3">
        <div className="grid gap-2">
          <label className="text-sm opacity-80">Email</label>
          <input className="bg-transparent border border-white/15 rounded px-3 py-2 outline-none focus:border-[color:var(--primary)]" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm opacity-80">Password</label>
          <input type="password" className="bg-transparent border border-white/15 rounded px-3 py-2 outline-none focus:border-[color:var(--primary)]" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button disabled={loading} className="w-full py-2 rounded bg-[color:var(--primary)] hover:opacity-90 font-semibold">
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
      <button onClick={() => router.push("/signup")} className="text-center text-sm opacity-80 hover:opacity-100">New here? Create an account</button>
    </div>
  );
}


