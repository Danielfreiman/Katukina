"use client";
import { useRef, useState } from "react";
export function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const key = useRef("");
  return (
    <form
      className="commerce-form"
      style={{ maxWidth: "36rem" }}
      onSubmit={async (event) => {
        event.preventDefault();
        if (busy) return;
        const form = event.currentTarget;
        const fields = Object.fromEntries(new FormData(form));
        key.current ||= crypto.randomUUID();
        setBusy(true);
        setStatus("");
        try {
          const response = await fetch("/api/commerce/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...fields, key: key.current }),
          });
          if (!response.ok) throw Error();
          form.reset();
          key.current = "";
          setStatus("Your message has been received.");
        } catch {
          setStatus("Your message could not be confirmed. Please try again.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <label>
        Name
        <input name="name" autoComplete="name" required maxLength={120} />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        Message
        <textarea name="message" rows={6} required maxLength={4000} />
      </label>
      <button disabled={busy} className="button primary">
        {busy ? "Sending…" : "Send"}
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
