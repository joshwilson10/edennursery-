"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { donationAmounts } from "@/lib/content/support";
import { startCheckout } from "./startCheckout";

const usd = (c: number) => `$${(c / 100).toLocaleString()}`;

export function DonateForm() {
  const [recurring, setRecurring] = useState(false);
  const [amount, setAmount] = useState<number>(donationAmounts[1] ?? 5000);
  const [custom, setCustom] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const cents = custom ? Math.round(Number(custom) * 100) : amount;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!cents || cents < 100) return setError("Please enter at least $1.");
    setError(""); setLoading(true);
    try { await startCheckout({ kind: "donation", amountCents: cents, recurring }); }
    catch (err) { setError((err as Error).message); setLoading(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-6 rounded-card bg-white p-6 shadow-sm ring-1 ring-black/5">
      <div className="grid grid-cols-2 gap-2 rounded-full bg-brand-50 p-1">
        {[false, true].map((r) => (
          <button type="button" key={String(r)} onClick={() => setRecurring(r)}
            className={`rounded-full py-2 text-sm font-semibold ${recurring === r ? "bg-white text-brand-700 shadow" : "text-ink/60"}`}>
            {r ? "Monthly" : "One-time"}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {donationAmounts.map((a) => (
          <button type="button" key={a} onClick={() => { setAmount(a); setCustom(""); }}
            className={`rounded-lg py-3 font-semibold ring-1 ${!custom && amount === a ? "bg-brand-500 text-white ring-brand-500" : "ring-black/15"}`}>
            {usd(a)}
          </button>
        ))}
      </div>
      <label className="block text-sm">
        Other amount (USD)
        <input type="number" min="1" step="1" value={custom} onChange={(e) => setCustom(e.target.value)}
          placeholder="e.g. 35" className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2" />
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Redirecting…" : `Give ${cents ? usd(cents) : ""}${recurring ? " / month" : ""}`}
      </Button>
      <p className="text-center text-xs text-ink/60">Secure payment by Stripe.</p>
    </form>
  );
}
