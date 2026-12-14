"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { branches } from "@/lib/content/branches";

const interests = ["Outdoor recreation", "Camps", "Volunteering", "Family programs", "Adult programs", "Events"];

// Barebones: shows the 2-step flow but does not send data anywhere yet.
// Hook up your email tool (Mailchimp, ConvertKit...) inside handleSubmit.
export function NewsletterSignup() {
  const [step, setStep] = useState<"email" | "prefs" | "done">("email");
  const [email, setEmail] = useState("");

  return (
    <section className="bg-earth-100">
      <div className="container max-w-3xl py-14 text-center">
        <h2 className="font-heading text-3xl text-brand-900">Let's keep in touch!</h2>
        {step === "email" && (
          <form className="mx-auto mt-6 flex max-w-md gap-2"
            onSubmit={(e) => { e.preventDefault(); setStep("prefs"); }}>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com" className="flex-1 rounded-full border border-black/15 px-4 py-2.5" />
            <Button type="submit">Sign up</Button>
          </form>
        )}
        {step === "prefs" && (
          <form className="mt-6 space-y-6 text-left" onSubmit={(e) => { e.preventDefault(); setStep("done"); }}>
            <p className="text-center text-sm text-ink/70">Thanks! Tell us what you're interested in (optional).</p>
            <fieldset>
              <legend className="font-semibold text-brand-900">Branches</legend>
              <div className="mt-2 flex flex-wrap gap-4">
                {branches.map((b) => <label key={b.slug} className="flex gap-2 text-sm"><input type="checkbox" name="branch" value={b.slug} />{b.name}</label>)}
              </div>
            </fieldset>
            <fieldset>
              <legend className="font-semibold text-brand-900">Interests</legend>
              <div className="mt-2 flex flex-wrap gap-4">
                {interests.map((i) => <label key={i} className="flex gap-2 text-sm"><input type="checkbox" name="interest" value={i} />{i}</label>)}
              </div>
            </fieldset>
            <div className="flex justify-center gap-3">
              <Button type="button" variant="secondary" onClick={() => setStep("done")}>No thanks</Button>
              <Button type="submit">Save preferences</Button>
            </div>
          </form>
        )}
        {step === "done" && <p className="mt-6 text-brand-700">You're on the list. Watch your inbox for our weekly guide.</p>}
      </div>
    </section>
  );
}
