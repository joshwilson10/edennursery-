"use client";
import { useState } from "react";
import { site } from "@/lib/site";

export function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open || !site.announcement) return null;
  return (
    <div className="bg-earth-500 text-white">
      <div className="container flex items-center justify-between gap-4 py-2 text-sm">
        <p><strong>Special announcement:</strong> {site.announcement}</p>
        <button onClick={() => setOpen(false)} aria-label="Dismiss announcement" className="text-lg leading-none">×</button>
      </div>
    </div>
  );
}
