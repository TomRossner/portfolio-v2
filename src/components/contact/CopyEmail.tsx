"use client";

import { useState } from "react";
import { IoCheckmarkDoneOutline, IoCopyOutline } from "react-icons/io5";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can be blocked; the address is still visible to copy by hand.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      title="Copy email"
      aria-label={copied ? "Email copied" : "Copy email"}
      className="grid size-9 place-items-center rounded-full text-lg transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-800"
    >
      {copied ? <IoCheckmarkDoneOutline className="text-green-600 dark:text-green-400" /> : <IoCopyOutline />}
    </button>
  );
}
