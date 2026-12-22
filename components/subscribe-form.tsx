"use client";

import { useState } from "react";

export function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (email.includes("@")) setDone(true);
      }}
      className="flex w-full max-w-[440px]"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your Email"
        aria-label="Your Email"
        disabled={done}
        className="footer-input rounded-none rounded-l-sm flex-1 min-w-0"
      />
      <button
        type="submit"
        disabled={done}
        className="shrink-0 bg-white text-black text-[0.72rem] font-bold uppercase tracking-[0.16em] px-6 border border-white rounded-none rounded-r-sm hover:bg-accent hover:text-white hover:border-accent transition-colors disabled:opacity-60"
      >
        {done ? "Subscribed" : "Submit"}
      </button>
    </form>
  );
}
