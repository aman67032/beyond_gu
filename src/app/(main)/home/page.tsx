"use client";

import InfinityLogo from "@/components/ui/InfinityLogo";
import { useAuth } from "@/context/AuthContext";
import { mockEvents } from "@/data/mock";

const recentEvents = mockEvents;

export default function HomePage() {
  const { user } = useAuth();
  const latestTwo = recentEvents.slice(0, 2);
  return (
    <div className="space-y-6">
      <InfinityLogo />
      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Your recent events</h2>
        <div className="grid gap-3">
          {latestTwo.map((e) => (
            <div key={e.id} className="glass card flex items-center justify-between">
              <div className="font-semibold">{e.name}</div>
              <div className="text-sm opacity-70">{e.date}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="glass card">
        <h3 className="font-semibold mb-2">EPA Score</h3>
        <div className="h-24 bg-gradient-to-r from-[color:var(--blue-600)] via-[color:var(--orange-600)] to-[color:var(--red-600)] rounded" />
        <div className="text-sm mt-2 opacity-80">Current score: {user?.epaScore ?? 72}</div>
      </section>
      <section className="glass card">
        <h3 className="font-semibold mb-2">Suggestions</h3>
        <ul className="list-disc pl-5 opacity-90">
          <li>Join &quot;Sabrang&quot; coordination to boost leadership</li>
          <li>Volunteer in &quot;Aarambh&quot; for team-building</li>
          <li>Try weekly design sprints</li>
        </ul>
      </section>
    </div>
  );
}


