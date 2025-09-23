"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import Image from "next/image";
import { mockPeopleByEvent } from "@/data/mock";

type Person = { name: string; avatar: string };
type GroupKey = "participants" | "cores" | "volunteers";
type EventPeople = { id: string; name: string; participants: Person[]; cores: Person[]; volunteers: Person[] };

const EVENTS: EventPeople[] = mockPeopleByEvent as unknown as EventPeople[];

const SKILLS = ["Leadership", "Teamwork", "Communication", "Design", "Planning", "Problem Solving"];

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);
  const [openFeedbackFor, setOpenFeedbackFor] = useState<string | null>(null);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [ratings, setRatings] = useState<Record<string, number>>({});

  const event = EVENTS.find((e) => e.id === selectedEvent);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Events</h2>
      <div className="grid gap-3">
        {EVENTS.map((e) => (
          <button key={e.id} className="glass card text-left" onClick={() => setSelectedEvent(e.id)}>
            <div className="font-semibold">{e.name}</div>
            <div className="text-sm opacity-70">Tap to view participants</div>
          </button>
        ))}
      </div>

      {event && (
        <div className="space-y-3">
          <h3 className="font-semibold">{event.name} - People</h3>
          {(["participants", "cores", "volunteers"] as GroupKey[]).map((group) => (
            <div key={group} className="glass card">
              <div className="font-semibold capitalize mb-2">{group}</div>
              <div className="grid gap-2">
                {event[group].map((p) => (
                  <div key={p.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="relative w-7 h-7 rounded-full overflow-hidden">
                        <Image src={p.avatar} alt={p.name} fill sizes="28px" />
                      </div>
                      <span>{p.name}</span>
                    </div>
                    <button className="text-sm px-3 py-1 rounded bg-[color:var(--primary)]" onClick={() => setOpenFeedbackFor(p.name)}>
                      Give feedback
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!openFeedbackFor} onClose={() => setOpenFeedbackFor(null)} title={`Feedback for ${openFeedbackFor ?? ""}`}> 
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-2">
            {SKILLS.map((s) => {
              const isOn = selectedSkills.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSelectedSkills((prev) =>
                      prev.includes(s)
                        ? prev.filter((x) => x !== s)
                        : [...prev, s]
                    );
                    setRatings((prev) => (prev[s] ? prev : { ...prev, [s]: 5 }));
                  }}
                  className={`flex items-center justify-between px-3 py-2 rounded border ${
                    isOn ? "border-[color:var(--secondary)] bg-white/10" : "border-white/10"
                  }`}
                >
                  <span className="text-sm">{s}</span>
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-full"
                    style={{
                      background: isOn ? "var(--secondary)" : "#1f2937",
                    }}
                  >
                    {isOn ? "selected" : "add"}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedSkills.length > 0 && (
            <div className="grid gap-3">
              {selectedSkills.map((s) => (
                <div key={s} className="grid gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{s}</span>
                    <span className="opacity-80">{ratings[s] ?? 5}</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded">
                    <div
                      className="h-2 rounded"
                      style={{
                        width: `${((ratings[s] ?? 5) / 10) * 100}%`,
                        background:
                          "linear-gradient(90deg, var(--blue-500), var(--orange-500))",
                      }}
                    />
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={ratings[s] ?? 5}
                    onChange={(e) =>
                      setRatings((prev) => ({ ...prev, [s]: Number(e.target.value) }))
                    }
                    className="w-full accent-[color:var(--secondary)]"
                  />
                  <div className="flex justify-between text-[10px] opacity-60 -mt-1">
                    {Array.from({ length: 10 }, (_, i) => (
                      <span key={i}>{i + 1}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="grid gap-1">
            <label className="text-sm opacity-80">Improvement suggestions</label>
            <textarea className="bg-transparent border border-white/15 rounded p-2" rows={3} placeholder="Write suggestions..." />
          </div>
          <div className="grid gap-1">
            <label className="text-sm opacity-80">How to improve</label>
            <textarea className="bg-transparent border border-white/15 rounded p-2" rows={3} placeholder="Share resources, steps..." />
          </div>
          <button className="w-full py-2 rounded bg-[color:var(--secondary)]">Submit</button>
        </div>
      </Modal>
    </div>
  );
}


