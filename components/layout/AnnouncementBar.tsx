"use client";
import { useState } from "react";
import { ex } from "@/lib/placeholder";

export function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="bg-earth-500 text-white">
      <div className="container flex items-center justify-between gap-4 py-2 text-sm">
        <p><strong>{ex(1)}:</strong> {ex(6)}</p>
        <button onClick={() => setOpen(false)} aria-label="Dismiss announcement" className="text-lg leading-none">×</button>
      </div>
    </div>
  );
}
