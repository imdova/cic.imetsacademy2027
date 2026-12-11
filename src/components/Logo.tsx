export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2" dir="ltr" aria-label="IMETS Medical School">
      <svg viewBox="0 0 48 40" className="h-9 w-11" aria-hidden>
        <path d="M2 12 24 8l22 4v24L24 40 2 36z" fill="#ffc21a" />
        <path d="M5 13.5 23 10.5V37L5 34z" fill="#1346b8" />
        <path d="M43 13.5 25 10.5V37l18-3z" fill="#0a2a7a" />
        <path d="M22.5 2h3v5h-3zM20.5 3.5h7v2h-7z" fill="#1346b8" />
      </svg>
      <span className="leading-none">
        <span className={`block text-2xl font-black tracking-wide ${light ? "text-white" : "text-navy-900"}`}>
          IMETS
        </span>
        <span className="block text-[10px] font-bold text-brand">Medical School</span>
      </span>
    </span>
  );
}
