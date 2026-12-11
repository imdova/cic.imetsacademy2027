"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import {
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js";
import "flag-icons/css/flag-icons.min.css";

const PRIORITY: CountryCode[] = [
  "EG", "SA", "AE", "KW", "QA", "BH", "OM", "JO", "IQ", "LY", "SD", "YE", "LB", "PS", "SY", "DZ", "TN", "MA",
];

type Entry = { iso: CountryCode; name: string; code: string };

function buildEntries(): Entry[] {
  const dn = new Intl.DisplayNames(["ar"], { type: "region" });
  const all = getCountries().map((iso) => ({
    iso,
    name: dn.of(iso) ?? iso,
    code: getCountryCallingCode(iso),
  }));
  const top = PRIORITY.map((iso) => all.find((c) => c.iso === iso)!).filter(Boolean);
  const rest = all.filter((c) => !PRIORITY.includes(c.iso)).sort((a, b) => a.name.localeCompare(b.name, "ar"));
  return [...top, ...rest];
}

export function PhoneInput({
  country,
  onCountry,
  number,
  onNumber,
  invalid,
  describedBy,
  id,
}: {
  country: CountryCode;
  onCountry: (c: CountryCode) => void;
  number: string;
  onNumber: (v: string) => void;
  invalid?: boolean;
  describedBy?: string;
  id: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const entries = useMemo(() => (open ? buildEntries() : []), [open]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => !rootRef.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const term = q.trim().replace(/^\+/, "").toLowerCase();
  const shown = term
    ? entries.filter((c) => c.name.includes(term) || c.code.startsWith(term) || c.iso.toLowerCase() === term)
    : entries;

  return (
    <div ref={rootRef} className="relative">
      <div
        dir="ltr"
        className={`flex items-center rounded-lg border bg-white ${
          invalid ? "border-red-400" : "border-blue-100 focus-within:border-brand"
        }`}
      >
        <button
          type="button"
          onClick={() => {
            setOpen((v) => !v);
            setQ("");
          }}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-label="اختر رمز الدولة"
          className="flex shrink-0 items-center gap-1.5 border-e border-blue-100 px-3 py-3 text-sm font-bold text-navy-900"
        >
          <span className={`fi fi-${country.toLowerCase()} rounded-sm`} aria-hidden />
          <span>+{getCountryCallingCode(country)}</span>
          <ChevronDown className="h-4 w-4 text-slate-500" aria-hidden />
        </button>
        <input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          value={number}
          onChange={(e) => onNumber(e.target.value)}
          placeholder="رقم الواتساب *"
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className="w-full bg-transparent px-3 py-3 text-sm font-semibold text-navy-900 outline-none placeholder:font-semibold placeholder:text-slate-500"
          dir="ltr"
        />
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full z-30 mt-1 rounded-xl border border-blue-100 bg-white shadow-xl">
          <div className="flex items-center gap-2 border-b border-blue-100 px-3">
            <Search className="h-4 w-4 text-slate-500" aria-hidden />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث عن دولة أو رمز"
              aria-label="ابحث عن دولة"
              className="w-full py-2.5 text-sm outline-none"
            />
          </div>
          <ul id={listId} role="listbox" aria-label="الدول" className="max-h-60 overflow-y-auto py-1">
            {shown.map((c) => (
              <li key={c.iso} role="option" aria-selected={c.iso === country}>
                <button
                  type="button"
                  onClick={() => {
                    onCountry(c.iso);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 px-3 py-2 text-start text-sm hover:bg-mist ${
                    c.iso === country ? "bg-mist font-extrabold" : ""
                  }`}
                >
                  <span className={`fi fi-${c.iso.toLowerCase()} shrink-0 rounded-sm`} aria-hidden />
                  <span className="flex-1">{c.name}</span>
                  <span dir="ltr" className="text-slate-500">+{c.code}</span>
                </button>
              </li>
            ))}
            {shown.length === 0 && <li className="px-3 py-3 text-sm text-slate-500">لا توجد نتائج</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
