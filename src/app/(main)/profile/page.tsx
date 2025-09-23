"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import { mockSkills } from "@/data/mock";
import Crown from "@/components/ui/Crown";
import LevelBadge from "@/components/ui/LevelBadge";
import SkillBarChart from "@/components/ui/charts/SkillBarChart";
import SkillPieChart from "@/components/ui/charts/SkillPieChart";

const SKILL_SCORES = mockSkills;

const EVENT_BREAKDOWN: Record<string, { event: string; score: number }[]> = {
  Leadership: [
    { event: "Aarambh", score: 78 },
    { event: "Sabrang", score: 73 },
  ],
  Design: [
    { event: "Aarambh", score: 64 },
    { event: "Sabrang", score: 71 },
  ],
  Communication: [
    { event: "Aarambh", score: 85 },
    { event: "Sabrang", score: 79 },
  ],
  Planning: [
    { event: "Aarambh", score: 69 },
    { event: "Sabrang", score: 74 },
  ],
};

export default function ProfilePage() {
  const { user } = useAuth();
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="relative h-32 rounded-xl overflow-hidden" style={{ background: "linear-gradient(90deg, var(--blue-600), var(--orange-600))" }} />
      <div className="relative -mt-10 flex items-end gap-3 px-2">
        <div className="relative w-20 h-20 rounded-full ring-4 ring-black/20 overflow-hidden">
          <Image src={user?.avatarUrl || "/avatars/user1.svg"} alt="avatar" fill sizes="80px" />
          <div className="absolute -top-2 -right-2 rotate-6 drop-shadow">
            <Crown level={user?.badgeLevel || "bronze"} />
          </div>
          <div className="absolute -bottom-2 -left-2">
            <LevelBadge level={user?.badgeLevel || "bronze"} />
          </div>
        </div>
        <div>
          <div className="text-xl font-bold">{user?.name ?? "User"}</div>
          <div className="opacity-80 text-sm capitalize">{user?.role}</div>
          {user?.bio && <div className="text-sm opacity-80 max-w-[28ch]">{user.bio}</div>}
        </div>
      </div>

      <section className="glass card">
        <h3 className="font-semibold mb-3">Overall skills</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <SkillPieChart data={SKILL_SCORES.map((s) => ({ name: s.name, value: s.score }))} />
          <div>
            <SkillBarChart data={SKILL_SCORES.map((s) => ({ name: s.name, value: s.score }))} />
            <div className="grid grid-cols-2 gap-2 mt-3">
              {SKILL_SCORES.map((s) => (
                <button key={s.name} className="px-3 py-2 rounded border border-white/10 text-left" onClick={() => setSelectedSkill(s.name)}>
                  <div className="font-semibold text-sm">{s.name}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {selectedSkill && (
        <section className="glass card">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{selectedSkill} by event</h3>
            <button className="text-sm opacity-80" onClick={() => setSelectedSkill(null)}>Close</button>
          </div>
          <div className="grid gap-2 mt-2">
            {EVENT_BREAKDOWN[selectedSkill].map((r) => (
              <div key={r.event} className="flex items-center justify-between">
                <div>{r.event}</div>
                <div>{r.score}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="glass card">
        <h3 className="font-semibold mb-2">AI Analyzer</h3>
        <div className="opacity-90">
          You excel at communication and teamwork. Consider structured weekly planning to improve time management. Keep leveraging your design skills in cross-functional projects.
        </div>
      </section>
    </div>
  );
}


