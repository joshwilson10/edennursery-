"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ex } from "@/lib/placeholder";

// Barebones: shows a thank-you message but doesn't send anywhere yet.
// Later: connect to email (e.g. Resend) or a form service in handleSubmit.
export function QuoteForm() {
  const [sent, setSent] = useState(false);
  if (sent) return <p className="text-lg text-brand-700">Thanks! {ex(4)}</p>;
  const field = "mt-1 w-full rounded-lg border border-black/15 bg-white px-3 py-2";
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}
      className="grid max-w-2xl gap-4 rounded-card bg-white p-6 shadow-sm ring-1 ring-black/5 sm:grid-cols-2">
      <label className="text-sm">Name<input required name="name" className={field} /></label>
      <label className="text-sm">Email<input required type="email" name="email" className={field} /></label>
      <label className="text-sm">Phone<input type="tel" name="phone" className={field} /></label>
      <label className="text-sm">Project type
        <select name="type" className={field}>
          <option>{ex(1)} 1</option><option>{ex(1)} 2</option><option>{ex(1)} 3</option>
        </select>
      </label>
      <label className="text-sm sm:col-span-2">Project details<textarea name="details" rows={5} className={field} /></label>
      <div className="sm:col-span-2"><Button type="submit">Request a quote</Button></div>
    </form>
  );
}
