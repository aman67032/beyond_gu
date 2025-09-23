"use client";

import React from "react";

export default function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title?: string; children: React.ReactNode; }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-full sm:w-[560px] glass card rounded-t-2xl sm:rounded-2xl">
        {title && <div className="text-lg font-semibold mb-2">{title}</div>}
        {children}
      </div>
    </div>
  );
}


