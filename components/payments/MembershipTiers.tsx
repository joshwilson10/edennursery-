"use client";
import { useState } from "react";
import { useAuth, SignInButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/Button";
import { membershipTiers } from "@/lib/content/support";
import { authEnabled } from "@/lib/auth-enabled";
import { startCheckout } from "./startCheckout";

export function MembershipTiers() {
  return authEnabled ? <TiersWithAuth /> : <Tiers signedIn={false} disabled />;
}

function TiersWithAuth() {
  const { isSignedIn } = useAuth();
  return <Tiers signedIn={Boolean(isSignedIn)} />;
}

function Tiers({ signedIn, disabled = false }: { signedIn: boolean; disabled?: boolean }) {
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function join(tierId: string) {
    setError(""); setLoading(tierId);
    try { await startCheckout({ kind: "membership", tierId }); }
    catch (err) { setError((err as Error).message); setLoading(null); }
  }

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {membershipTiers.map((t) => (
          <div key={t.id} className="flex flex-col rounded-card bg-white p-6 shadow-sm ring-1 ring-black/5">
            <h3 className="font-heading text-2xl text-brand-900">{t.name}</h3>
            <p className="mt-2 text-3xl font-bold text-brand-700">
              ${t.amountCents / 100}<span className="text-base font-normal text-ink/60">/year</span>
            </p>
            <ul className="mt-4 flex-1 space-y-2 text-sm text-ink/80">
              {t.perks.map((p) => <li key={p}>✓ {p}</li>)}
            </ul>
            {disabled ? (
              <Button className="mt-6" disabled>Coming soon</Button>
            ) : signedIn ? (
              <Button className="mt-6" disabled={loading !== null} onClick={() => join(t.id)}>
                {loading === t.id ? "Redirecting…" : "Join today"}
              </Button>
            ) : (
              <SignInButton mode="modal">
                <Button className="mt-6">Sign in to join</Button>
              </SignInButton>
            )}
          </div>
        ))}
      </div>
      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
    </div>
  );
}
