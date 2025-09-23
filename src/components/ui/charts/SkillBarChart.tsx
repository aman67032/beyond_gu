import React from "react";

export type SkillDatum = { name: string; value: number };

export default function SkillBarChart({ data }: { data: SkillDatum[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="grid gap-2">
      {data.map((d) => (
        <div key={d.name} className="grid gap-1">
          <div className="flex items-center justify-between text-sm">
            <span>{d.name}</span>
            <span className="opacity-75">{d.value}</span>
          </div>
          <div className="h-2 bg-white/10 rounded">
            <div
              className="h-2 rounded"
              style={{
                width: `${(d.value / max) * 100}%`,
                background: "linear-gradient(90deg,var(--blue-500),var(--orange-500))",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}


