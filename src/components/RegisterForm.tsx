"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2, Loader2, Lock, Mail, PlayCircle, Stethoscope, User } from "lucide-react";
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";
import { FREE_LECTURE_URL, SPECIALTIES } from "@/lib/content";
import { submitLead } from "@/lib/api";
import { PhoneInput } from "./PhoneInput";

type Errors = { fullName?: string; email?: string; phone?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function RegisterForm({
  title = "سجّل الآن واحصل على المحاضرة المجانية",
  submitLabel = "شاهد المحاضرة المجانية من هنا",
  successText = "يمكنك الآن مشاهدة المحاضرة المجانية.",
  showLectureLink = true,
  program = "cic",
}: {
  title?: string;
  submitLabel?: string;
  successText?: string;
  showLectureLink?: boolean;
  program?: "cic" | "diploma-ic";
} = {}) {
  const uid = useId();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState<CountryCode>("EG");
  const [number, setNumber] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [website, setWebsite] = useState("");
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
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      await submitLead({ fullName: fullName.trim(), email: email.trim(), phone: parsed!.number, specialty, program, website });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const inputWrap = (invalid?: string) =>
    `flex items-center gap-2 rounded-lg border bg-white px-3 ${
      invalid ? "border-red-400" : "border-blue-100 focus-within:border-brand"
    }`;
  const inputCls =
    "w-full bg-transparent py-3 text-sm font-semibold text-navy-900 outline-none placeholder:font-semibold placeholder:text-slate-500";
  const err = (id: string, msg?: string) =>
    msg && (
      <p id={`${id}-err`} className="mt-1 text-xs font-semibold text-red-600">
        {msg}
      </p>
    );

  return (
    <div id="register" className="card overflow-hidden">
      <h2 className="section-title flex items-center gap-2 bg-mist px-6 py-4">
        <PlayCircle className="h-6 w-6 text-brand" aria-hidden />
        {title}
      </h2>

      {status === "done" ? (
        <div className="flex flex-col items-center gap-3 px-6 py-12 text-center" role="status">
          <CheckCircle2 className="h-14 w-14 text-emerald-500" aria-hidden />
          <p className="text-xl font-extrabold text-navy-900">تم التسجيل بنجاح</p>
          <p className="text-sm text-slate-600">{successText}</p>
          {showLectureLink && FREE_LECTURE_URL ? (
            <a href={FREE_LECTURE_URL} target="_blank" rel="noopener noreferrer" className="btn-gold mt-2">
              <ArrowLeft className="h-5 w-5" aria-hidden />
              شاهد المحاضرة المجانية من هنا
            </a>
          ) : (
            <p className="text-sm font-bold text-navy-900">سنتواصل معك قريباً على واتساب والبريد الإلكتروني.</p>
          )}
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-3 p-6">
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
          />
          <div>
            <label htmlFor={`${uid}-name`} className="sr-only">الاسم</label>
            <div className={inputWrap(errors.fullName)}>
              <User className="h-5 w-5 shrink-0 text-navy-800" aria-hidden />
              <input
                id={`${uid}-name`}
                value={fullName}
                onChange={(e) => { setFullName(e.target.value); clear("fullName"); }}
                autoComplete="name"
                placeholder="الاسم *"
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? `${uid}-name-err` : undefined}
                className={inputCls}
              />
            </div>
            {err(`${uid}-name`, errors.fullName)}
          </div>

          <div>
            <label htmlFor={`${uid}-email`} className="sr-only">البريد الإلكتروني</label>
            <div className={inputWrap(errors.email)}>
              <Mail className="h-5 w-5 shrink-0 text-navy-800" aria-hidden />
              <input
                id={`${uid}-email`}
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => { setEmail(e.target.value); clear("email"); }}
                autoComplete="email"
                placeholder="البريد الإلكتروني *"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? `${uid}-email-err` : undefined}
                className={inputCls}
              />
            </div>
            {err(`${uid}-email`, errors.email)}
          </div>

          <div>
            <label htmlFor={`${uid}-phone`} className="sr-only">رقم الواتساب مع رمز الدولة</label>
            <PhoneInput
              id={`${uid}-phone`}
              country={country}
              onCountry={(c) => { setCountry(c); clear("phone"); }}
              number={number}
              onNumber={(v) => { setNumber(v); clear("phone"); }}
              invalid={!!errors.phone}
              describedBy={errors.phone ? `${uid}-phone-err` : undefined}
            />
            {err(`${uid}-phone`, errors.phone)}
          </div>

          <div>
            <label htmlFor={`${uid}-spec`} className="sr-only">التخصص (اختياري)</label>
            <div className={inputWrap()}>
              <Stethoscope className="h-5 w-5 shrink-0 text-navy-800" aria-hidden />
              <select
                id={`${uid}-spec`}
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className={`${inputCls} ${specialty ? "" : "text-slate-500"}`}
              >
                <option value="">التخصص (اختياري)</option>
                {SPECIALTIES.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>
          </div>

          {status === "error" && (
            <p role="alert" className="text-sm font-bold text-red-600">تعذّر إرسال الطلب، حاول مرة أخرى.</p>
          )}

          <button type="submit" disabled={status === "sending"} className="btn-gold w-full disabled:opacity-70">
            {status === "sending" ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <ArrowLeft className="h-5 w-5" aria-hidden />}
            {submitLabel}
          </button>
          <p className="flex items-center justify-center gap-1.5 text-xs text-slate-600">
            <Lock className="h-3.5 w-3.5" aria-hidden />
            معلوماتك آمنة وتستخدم فقط للتواصل حول البرنامج
          </p>
        </form>
      )}
    </div>
  );
}
