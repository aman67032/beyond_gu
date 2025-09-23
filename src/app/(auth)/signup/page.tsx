"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth, UserRole } from "@/context/AuthContext";

const ROLES: UserRole[] = ["admin", "volunteer", "participant", "core"];

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const [role, setRole] = useState<UserRole>("participant");
  const [email, setEmail] = useState("new@beyond.app");
  const [password, setPassword] = useState("demo123");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await signup(role, email, password);
    router.replace("/onboarding");
  }

  return (
    <div className="min-h-[80vh] flex flex-col justify-center gap-6">
      <h1 className="text-2xl font-bold text-center">Create your account</h1>
      <form onSubmit={onSubmit} className="glass card space-y-3">
        <div className="grid gap-2">
          <label className="text-sm opacity-80">I am a</label>
          <div className="grid grid-cols-2 gap-2">
            {ROLES.map((r) => (
              <button type="button" key={r} onClick={() => setRole(r)} className={`py-2 rounded border ${role === r ? "border-[color:var(--secondary)] bg-white/10" : "border-white/10"}`}>
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-2">
          <label className="text-sm opacity-80">Email</label>
          <input className="bg-transparent border border-white/15 rounded px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm opacity-80">Password</label>
          <input type="password" className="bg-transparent border border-white/15 rounded px-3 py-2" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button disabled={loading} className="w-full py-2 rounded bg-[color:var(--secondary)] hover:opacity-90 font-semibold">
          {loading ? "Creating..." : "Continue"}
        </button>
      </form>
    </div>
  );
}


