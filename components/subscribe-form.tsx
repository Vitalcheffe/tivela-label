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
      className="flex w-full max-w-[480px]"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your Email"
        aria-label="Your Email"
        disabled={done}
        className="footer-input flex-1 min-w-0 rounded-none border-r-0"
      />
      <button
        type="submit"
        disabled={done}
        className="shrink-0 bg-black text-white text-[0.6875rem] font-bold uppercase tracking-[0.18em] px-8 border border-black rounded-none hover:bg-accent hover:border-accent transition-colors disabled:opacity-60"
      >
        {done ? "Subscribed" : "Submit"}
      </button>
    </form>
  );
}
