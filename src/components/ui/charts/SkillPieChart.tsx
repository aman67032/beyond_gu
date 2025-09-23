import React from "react";

export type PieDatum = { name: string; value: number };

function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} L ${cx} ${cy} Z`;
}

export default function SkillPieChart({ data }: { data: PieDatum[] }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  let start = 0;
  const radius = 64;
  const cx = 70;
  const cy = 70;

  return (
    <svg width={140} height={140} viewBox="0 0 140 140">
      {data.map((d, i) => {
        const angle = (d.value / total) * 360;
        const end = start + angle;
        const path = arcPath(cx, cy, radius, start, end);
        start = end;
        const colorStops = ["var(--blue-500)", "var(--orange-500)", "var(--red-500)"];
        const fill = colorStops[i % colorStops.length];
        return <path key={d.name} d={path} fill={fill} opacity={0.9} />;
      })}
      <circle cx={cx} cy={cy} r={40} fill="var(--background)" opacity={0.9} />
      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize="14" fill="var(--foreground)">
        Skills
      </text>
    </svg>
  );
}


