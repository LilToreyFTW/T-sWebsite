"use client";

import { useState } from "react";
import { Clipboard, Check } from "lucide-react";

type CopyUsernameButtonProps = {
  username: string;
};

export function CopyUsernameButton({ username }: CopyUsernameButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copyUsername() {
    let didCopy = false;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(username);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      const textarea = document.createElement("textarea");
      textarea.value = username;
      textarea.setAttribute("readonly", "true");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      didCopy = document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={copyUsername}
      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-electric via-silver to-volt px-5 py-3 text-sm font-black text-ink shadow-glow transition hover:-translate-y-0.5 sm:w-fit"
      aria-live="polite"
    >
      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Clipboard className="h-4 w-4" aria-hidden="true" />}
      {copied ? "Copied!" : "Copy Username"}
    </button>
  );
}
