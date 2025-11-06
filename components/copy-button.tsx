'use client';

import { useState } from "react";

type CopyButtonProps = {
  content: string;
  label?: string;
};

export function CopyButton({ content, label = "Copy JSON" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy workflow JSON", error);
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-200"
    >
      {copied ? "Copied!" : label}
    </button>
  );
}
