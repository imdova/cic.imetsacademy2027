"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./Icons";
import { NAV, whatsappLink } from "@/lib/content";

export function Header({ registerHref = "#register" }: { registerHref?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-blue-100 bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="IMETS Medical School">
          <Logo className="h-11 w-auto sm:h-12" />
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-bold text-navy-900 lg:flex" aria-label="التنقل الرئيسي">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="inline-flex items-center gap-1 hover:text-brand">
              {n.dropdown && <ChevronDown className="h-4 w-4" aria-hidden />}
              {n.label}
            </a>
          ))}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-brand"
          >
            <WhatsAppIcon className="h-5 w-5 text-emerald-500" />
            تواصل معنا
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a href={registerHref} className="btn-gold !px-5 !py-2 text-sm">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            سجّل الآن
          </a>
          <button
            type="button"
            className="rounded-lg p-2 text-navy-900 lg:hidden"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-blue-100 bg-white px-4 py-3 lg:hidden" aria-label="قائمة الجوال">
          <ul className="flex flex-col gap-1 text-sm font-bold text-navy-900">
            {[...NAV, { label: "تواصل معنا", href: whatsappLink }].map((n) => (
              <li key={n.label}>
                <a href={n.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 hover:bg-mist">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
