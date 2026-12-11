"use client";

import { useId, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, MessageSquare, Send, User } from "lucide-react";
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";
import { submitContact } from "@/lib/api";
import { PhoneInput } from "./PhoneInput";

type Errors = { fullName?: string; email?: string; phone?: string; message?: string };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm() {
  const uid = useId();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState<CountryCode>("EG");
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const clear = (k: keyof Errors) => errors[k] && setErrors((s) => ({ ...s, [k]: undefined }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = parsePhoneNumberFromString(number, country);
    const errs: Errors = {};
    if (fullName.trim().length < 3) errs.fullName = "الرجاء إدخال الاسم الكامل";
    if (!EMAIL_RE.test(email.trim())) errs.email = "بريد إلكتروني غير صالح";
    if (!parsed?.isValid()) errs.phone = "رقم واتساب غير صالح لهذه الدولة";
    if (message.trim().length < 5) errs.message = "الرجاء كتابة رسالتك";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    try {
      await submitContact({ fullName: fullName.trim(), email: email.trim(), phone: parsed!.number, message: message.trim() });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const wrap = (bad?: string) =>
    `flex gap-2 rounded-lg border bg-white px-3 ${bad ? "border-red-400" : "border-blue-100 focus-within:border-brand"}`;
  const cls = "w-full bg-transparent py-3 text-sm font-semibold text-navy-900 outline-none placeholder:font-semibold placeholder:text-slate-500";
  const err = (id: string, m?: string) =>
    m && (
      <p id={`${id}-err`} className="mt-1 text-xs font-semibold text-red-600">
        {m}
      </p>
    );

  if (status === "done")
    return (
      <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center" role="status">
        <CheckCircle2 className="h-14 w-14 text-emerald-500" aria-hidden />
        <p className="text-xl font-extrabold text-navy-900">تم إرسال رسالتك</p>
        <p className="text-sm text-slate-600">سيتواصل معك فريقنا في أقرب وقت.</p>
        <button
          type="button"
          onClick={() => {
            setFullName("");
            setEmail("");
            setNumber("");
            setMessage("");
            setStatus("idle");
          }}
          className="mt-2 text-sm font-bold text-brand underline"
        >
          إرسال رسالة أخرى
        </button>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-3 p-6">
      <h2 className="section-title">أرسل لنا رسالة</h2>

      <div>
        <label htmlFor={`${uid}-n`} className="sr-only">الاسم</label>
        <div className={`${wrap(errors.fullName)} items-center`}>
          <User className="h-5 w-5 shrink-0 text-navy-800" aria-hidden />
          <input id={`${uid}-n`} value={fullName} onChange={(e) => { setFullName(e.target.value); clear("fullName"); }} autoComplete="name" placeholder="الاسم *" aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? `${uid}-n-err` : undefined} className={cls} />
        </div>
        {err(`${uid}-n`, errors.fullName)}
      </div>

      <div>
        <label htmlFor={`${uid}-e`} className="sr-only">البريد الإلكتروني</label>
        <div className={`${wrap(errors.email)} items-center`}>
          <Mail className="h-5 w-5 shrink-0 text-navy-800" aria-hidden />
          <input id={`${uid}-e`} type="email" dir="ltr" value={email} onChange={(e) => { setEmail(e.target.value); clear("email"); }} autoComplete="email" placeholder="البريد الإلكتروني *" aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-e-err` : undefined} className={cls} />
        </div>
        {err(`${uid}-e`, errors.email)}
      </div>

      <div>
        <label htmlFor={`${uid}-p`} className="sr-only">رقم الواتساب مع رمز الدولة</label>
        <PhoneInput id={`${uid}-p`} country={country} onCountry={(c) => { setCountry(c); clear("phone"); }} number={number} onNumber={(v) => { setNumber(v); clear("phone"); }} invalid={!!errors.phone} describedBy={errors.phone ? `${uid}-p-err` : undefined} />
        {err(`${uid}-p`, errors.phone)}
      </div>

      <div>
        <label htmlFor={`${uid}-m`} className="sr-only">رسالتك</label>
        <div className={`${wrap(errors.message)} items-start`}>
          <MessageSquare className="mt-3 h-5 w-5 shrink-0 text-navy-800" aria-hidden />
          <textarea id={`${uid}-m`} rows={5} value={message} onChange={(e) => { setMessage(e.target.value); clear("message"); }} placeholder="رسالتك *" aria-invalid={!!errors.message} aria-describedby={errors.message ? `${uid}-m-err` : undefined} className={`${cls} resize-y`} />
        </div>
        {err(`${uid}-m`, errors.message)}
      </div>

      {status === "error" && <p role="alert" className="text-sm font-bold text-red-600">تعذّر إرسال الرسالة، حاول مرة أخرى.</p>}

      <button type="submit" disabled={status === "sending"} className="btn-gold w-full disabled:opacity-70">
        {status === "sending" ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Send className="h-5 w-5 -scale-x-100" aria-hidden />}
        إرسال
      </button>
    </form>
  );
}
