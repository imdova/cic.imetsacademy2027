"use client";

import { Share2 } from "lucide-react";

export function ShareButton({ text, message }: { text: string; message: string }) {
  async function share() {
    const url = window.location.href.split("#")[0];
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, text: message, url });
        return;
      } catch {
        return; // user cancelled
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${message}\n${url}`)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <button type="button" onClick={share} className="btn-gold">
      <Share2 className="h-5 w-5" aria-hidden />
      {text}
    </button>
  );
}
