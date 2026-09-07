"use client";

import { useFormStatus } from "react-dom";

export default function HallSubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="rounded-full bg-[#8b6b2e] px-5 py-3 text-sm font-black text-white transition hover:bg-[#745822] disabled:cursor-wait disabled:opacity-60" aria-live="polite">{pending ? "Sending…" : "Submit Request"}</button>;
}
