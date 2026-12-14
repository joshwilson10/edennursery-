"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

// Opens the Stripe customer portal (update card, cancel membership, see receipts).
export function ManageBillingButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  async function open() {
    setLoading(true); setError("");
    const res = await fetch("/api/portal", { method: "POST" });
    const data = (await res.json()) as { url?: string; error?: string };
    if (data.url) window.location.href = data.url;
    else { setError(data.error ?? "Could not open billing"); setLoading(false); }
  }
  return (
    <div>
      <Button variant="secondary" onClick={open} disabled={loading}>
        {loading ? "Opening…" : "Manage billing & receipts"}
      </Button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
