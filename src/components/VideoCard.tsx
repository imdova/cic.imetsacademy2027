"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { SITE } from "@/lib/content";

/** Poster thumbnail that opens the intro video in a modal. */
export function VideoCard({ className = "", label = "مقدمة عن البرنامج" }: { className?: string; label?: string }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="شاهد الفيديو التعريفي"
        className={`group relative block overflow-hidden rounded-2xl bg-cover bg-center shadow-xl ${className}`}
        style={{ backgroundImage: "linear-gradient(rgba(10,42,122,.25), rgba(10,42,122,.55)), url(/images/hero.webp)" }}
      >
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid h-16 w-16 place-items-center rounded-full border-4 border-white/90 bg-white/20 text-white transition group-hover:scale-110">
            <Play className="h-7 w-7 fill-white" aria-hidden />
          </span>
        </span>
        <span className="absolute bottom-3 start-4 text-start text-white">
          <span className="block text-sm font-bold" dir="ltr">{SITE.videoDuration}</span>
          <span className="block font-extrabold">{label}</span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialogRef.current && setOpen(false)}
        className="m-auto w-[min(92vw,56rem)] rounded-2xl bg-black p-0 backdrop:bg-black/70"
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="إغلاق"
          className="absolute end-3 top-3 z-10 rounded-full bg-white/90 p-2 text-navy-900"
        >
          <X className="h-5 w-5" />
        </button>
        {open &&
          (SITE.introVideoUrl ? (
            <video src={SITE.introVideoUrl} controls autoPlay className="aspect-video w-full" />
          ) : (
            <div className="grid aspect-video place-items-center p-6 text-center text-white">
              <p className="text-lg font-bold">سيتم إضافة الفيديو التعريفي قريباً</p>
            </div>
          ))}
      </dialog>
    </>
  );
}
