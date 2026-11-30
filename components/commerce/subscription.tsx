"use client";
import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { commerceRequest } from "@/lib/commerce/client";

export function SubscriptionForm({ productId, compact = false }: { productId?: number; compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await commerceRequest("subscribe", {
        email,
        consent,
        purpose: productId ? "back_in_stock" : "marketing",
        ...(productId ? { product_id: productId } : {}),
      });
      setMessage(
        "Check your email to confirm your subscription. You can unsubscribe at any time.",
      );
    } catch {
      setMessage(
        "Email updates are unavailable at the moment. Please try again later.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className={compact ? "footer-email-form" : "commerce-form"} onSubmit={submit}>
      {productId ? <h2>Notify me when available</h2> : null}
      <div className={compact ? "footer-email-field" : undefined}>
        <label>
          <span className={compact ? "sr-only" : undefined}>Email address</span>
          <input type="email" autoComplete="email" required
            placeholder={compact ? "Your email address" : "you@example.com"}
            value={email} onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        {compact && <button type="submit" aria-label="Request email confirmation" disabled={busy}>
          <ArrowUpRight size={21} aria-hidden="true" />
        </button>}
      </div>
      <label className="commerce-check">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
        />
        I agree to receive{" "}
        {productId
          ? "an availability update for this product"
          : "Katukina news and offers"}{" "}
        by email. I can unsubscribe at any time.
      </label>
      {!compact && <button className="button primary" disabled={busy || !consent}>
        {!productId && <Send size={16} aria-hidden="true" />}
        {busy ? "Sending request…" : "Request email confirmation"}
      </button>}
      {compact && busy && <span role="status">Sending request?</span>}
      {message && <p aria-live="polite">{message}</p>}
    </form>
  );
}
