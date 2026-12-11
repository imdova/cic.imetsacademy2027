"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowLeft, Briefcase, Building2, CheckCircle2, Globe, Loader2, Lock, Mail, Pencil, Phone, User } from "lucide-react";
import { COUNTRIES } from "@/lib/content";
import { submitLead, type Lead } from "@/lib/api";

type Errors = Partial<Record<keyof Lead, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s-]{8,16}$/;

function validate(v: Lead): Errors {
  const e: Errors = {};
  if (v.fullName.trim().length < 3) e.fullName = "الرجاء إدخال الاسم الكامل";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "بريد إلكتروني غير صالح";
  if (!PHONE_RE.test(v.phone.trim())) e.phone = "رقم هاتف غير صالح";
  return e;
}

const EMPTY: Lead = { fullName: "", email: "", phone: "", jobTitle: "", workplace: "", country: "" };

export function RegisterForm() {
  const uid = useId();
  const [values, setValues] = useState<Lead>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const set = (k: keyof Lead) => (e: { target: { value: string } }) => {
    setValues((s) => ({ ...s, [k]: e.target.value }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    try {
      await submitLead(values);
      setStatus("done");
      setValues(EMPTY);
    } catch {
      setStatus("error");
    }
  }

  const field = (
    k: keyof Lead,
    label: string,
    Icon: typeof User,
    opts: { required?: boolean; type?: string; autoComplete?: string; dir?: "ltr" } = {},
  ) => {
    const id = `${uid}-${k}`;
    return (
      <div>
        <label htmlFor={id} className="sr-only">
          {label}
        </label>
        <div
          className={`flex items-center gap-2 rounded-lg border bg-white px-3 ${
            errors[k] ? "border-red-400" : "border-blue-100 focus-within:border-brand"
          }`}
        >
          <Icon className="h-5 w-5 shrink-0 text-navy-800" aria-hidden />
          <input
            id={id}
            type={opts.type ?? "text"}
            dir={opts.dir}
            autoComplete={opts.autoComplete}
            value={values[k]}
            onChange={set(k)}
            placeholder={`${label}${opts.required ? " *" : ""}`}
            aria-invalid={!!errors[k]}
            aria-describedby={errors[k] ? `${id}-err` : undefined}
            className="w-full bg-transparent py-3 text-sm font-semibold text-navy-900 outline-none placeholder:text-slate-500 placeholder:font-semibold"
          />
        </div>
        {errors[k] && (
          <p id={`${id}-err`} className="mt-1 text-xs font-semibold text-red-600">
            {errors[k]}
          </p>
        )}
      </div>
    );
  };

  return (
    <div id="register" className="card overflow-hidden">
      <h2 className="section-title flex items-center gap-2 bg-mist px-6 py-4">
        <Pencil className="h-6 w-6 text-brand" aria-hidden />
        سجّل اهتمامك بالبرنامج
      </h2>

      {status === "done" ? (
        <div className="flex flex-col items-center gap-3 px-6 py-14 text-center" role="status">
          <CheckCircle2 className="h-14 w-14 text-emerald-500" aria-hidden />
          <p className="text-xl font-extrabold text-navy-900">تم استلام طلبك بنجاح</p>
          <p className="text-sm text-slate-600">سيتواصل معك فريقنا قريباً لإكمال إجراءات التسجيل.</p>
          <button type="button" onClick={() => setStatus("idle")} className="mt-2 text-sm font-bold text-brand underline">
            تسجيل طلب آخر
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-3 p-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {field("fullName", "الاسم الكامل", User, { required: true, autoComplete: "name" })}
            {field("email", "البريد الإلكتروني", Mail, { required: true, type: "email", autoComplete: "email", dir: "ltr" })}
            {field("phone", "رقم الجوال / الواتساب", Phone, { required: true, type: "tel", autoComplete: "tel", dir: "ltr" })}
            {field("jobTitle", "المسمى الوظيفي", Briefcase)}
            {field("workplace", "جهة العمل", Building2)}
            <div>
              <label htmlFor={`${uid}-country`} className="sr-only">
                الدولة
              </label>
              <div className="flex items-center gap-2 rounded-lg border border-blue-100 bg-white px-3 focus-within:border-brand">
                <Globe className="h-5 w-5 shrink-0 text-navy-800" aria-hidden />
                <select
                  id={`${uid}-country`}
                  value={values.country}
                  onChange={set("country")}
                  className="w-full bg-transparent py-3 text-sm font-semibold text-navy-900 outline-none"
                >
                  <option value="">الدولة</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {status === "error" && (
            <p role="alert" className="text-sm font-bold text-red-600">
              تعذّر إرسال الطلب، حاول مرة أخرى.
            </p>
          )}

          <button type="submit" disabled={status === "sending"} className="btn-gold w-full disabled:opacity-70">
            {status === "sending" ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <ArrowLeft className="h-5 w-5" aria-hidden />}
            قدّم طلب التسجيل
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
