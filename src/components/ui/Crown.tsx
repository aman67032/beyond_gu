import React from "react";

export default function Crown({ level = "bronze" as "bronze" | "silver" | "gold" | "platinum" }) {
  const fills: Record<string, string> = {
    bronze: "#cd7f32",
    silver: "#c0c0c0",
    gold: "#ffd700",
    platinum: "#e5e4e2",
  };
  const fill = fills[level];
  return (
    <svg width="26" height="18" viewBox="0 0 26 18" fill="none">
      <path d="M3 15h20l-2-8-6 5-5-5-5 5 2-8 6 5 6-5 2 8z" fill={fill} stroke="#00000033" strokeWidth="1" />
    </svg>
  );
}


