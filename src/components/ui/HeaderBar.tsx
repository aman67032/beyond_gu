"use client";

import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

function Badge({ level }: { level?: "bronze" | "silver" | "gold" | "platinum" }) {
  const color =
    level === "platinum" ? "linear-gradient(135deg,#e5e7eb,#94a3b8)" :
    level === "gold" ? "linear-gradient(135deg,#fde68a,#f59e0b)" :
    level === "silver" ? "linear-gradient(135deg,#e5e7eb,#9ca3af)" :
    "linear-gradient(135deg,#d1d5db,#6b7280)";
  return (
    <div className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: color, color: "#111827" }}>
      {level ?? "bronze"}
    </div>
  );
}

export default function HeaderBar() {
  const { user } = useAuth();
  return (
    <header className="flex items-center justify-between p-4">
      <Link href="/profile" className="flex items-center gap-2">
        <div className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-[color:var(--primary)]">
          <Image src={user?.avatarUrl || "/avatar.png"} alt="avatar" fill sizes="36px" />
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-sm opacity-80">Hello</span>
          <span className="font-semibold">{user?.name ?? "Guest"}</span>
        </div>
      </Link>
      <Badge level={user?.badgeLevel} />
    </header>
  );
}


