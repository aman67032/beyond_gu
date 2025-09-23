"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function OnboardingPage() {
  const { completeOnboarding } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("New User");
  const [hobbies, setHobbies] = useState("Music, Reading");
  const [talents, setTalents] = useState("Public Speaking");
  const [skills, setSkills] = useState("Leadership, Design");
  const [improve, setImprove] = useState("Time management");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    completeOnboarding({ name });
    router.replace("/home");
  }

  return (
    <div className="min-h-[80vh] flex flex-col justify-center gap-6">
      <h1 className="text-2xl font-bold text-center">Set up your profile</h1>
      <form onSubmit={onSubmit} className="glass card space-y-3">
        <div className="grid gap-2">
          <label className="text-sm opacity-80">Name</label>
          <input className="bg-transparent border border-white/15 rounded px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm opacity-80">Hobbies</label>
          <input className="bg-transparent border border-white/15 rounded px-3 py-2" value={hobbies} onChange={(e) => setHobbies(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm opacity-80">Talents</label>
          <input className="bg-transparent border border-white/15 rounded px-3 py-2" value={talents} onChange={(e) => setTalents(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm opacity-80">Skills</label>
          <input className="bg-transparent border border-white/15 rounded px-3 py-2" value={skills} onChange={(e) => setSkills(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <label className="text-sm opacity-80">Where to improve</label>
          <input className="bg-transparent border border-white/15 rounded px-3 py-2" value={improve} onChange={(e) => setImprove(e.target.value)} />
        </div>
        <button className="w-full py-2 rounded bg-[color:var(--primary)] hover:opacity-90 font-semibold">Continue</button>
      </form>
    </div>
  );
}


