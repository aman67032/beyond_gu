"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

type Tab = {
  href: string;
  label: string;
  icon: React.ReactNode;
};

function IconHome({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 10.5L12 4l9 6.5V20a2 2 0 0 1-2 2h-4.5v-6h-5V22H5A2 2 0 0 1 3 20v-9.5z"
        stroke={active ? "var(--primary)" : "#94a3b8"}
        strokeWidth="1.6"
        fill={active ? "rgba(59,130,246,0.15)" : "none"}
      />
    </svg>
  );
}

function IconCalendar({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="16" rx="2" stroke={active ? "var(--secondary)" : "#94a3b8"} strokeWidth="1.6" />
      <path d="M3 10h18" stroke={active ? "var(--secondary)" : "#94a3b8"} strokeWidth="1.6" />
    </svg>
  );
}

function IconDashboard({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z" fill={active ? "var(--danger)" : "#94a3b8"} />
    </svg>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  const tabs: Tab[] = [
    { href: "/home", label: "Home", icon: <IconHome active={pathname?.startsWith("/home") ?? false} /> },
    { href: "/events", label: "Events", icon: <IconCalendar active={pathname?.startsWith("/events") ?? false} /> },
    { href: "/dashboard", label: "Dashboard", icon: <IconDashboard active={pathname?.startsWith("/dashboard") ?? false} /> },
  ];

  return (
    <nav className="glass card flex items-center justify-around py-3 sticky bottom-0">
      {tabs.map((t) => {
        const active = pathname?.startsWith(t.href) ?? false;
        return (
          <Link key={t.href} href={t.href} className="flex flex-col items-center gap-1 text-xs">
            {React.cloneElement(t.icon as any, { active })}
            <span style={{ color: active ? "var(--primary)" : "#cbd5e1" }}>{t.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default BottomNav;


