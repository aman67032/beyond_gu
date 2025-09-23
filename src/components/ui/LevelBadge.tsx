import React from "react";

export default function LevelBadge({ level = "bronze" as "bronze" | "silver" | "gold" | "platinum" }) {
  const bg: Record<string, string> = {
    bronze: "#cd7f32",
    silver: "#c0c0c0",
    gold: "#ffd700",
    platinum: "#e5e4e2",
  };
  const color = level === "gold" || level === "platinum" ? "#0b0d10" : "#111827";
  return (
    <div
      className="flex items-center justify-center rounded-full shadow-md"
      style={{ width: 24, height: 24, background: bg[level], color }}
      aria-label={`${level} level`}
      title={`${level} level`}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <path d="M12 17l-5.878 3.09 1.123-6.545L2.49 8.91l6.564-.954L12 2l2.946 5.956 6.564.954-4.755 4.635 1.123 6.545z" fill={color} opacity=".9" />
      </svg>
    </div>
  );
}


