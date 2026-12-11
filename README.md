# البورد الأمريكي في مكافحة العدوى — IMETS Medical School

Frontend-only landing page (Next.js App Router, TypeScript, Tailwind CSS v4, RTL Arabic).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Configuration (`.env.local`, see `.env.example`)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` – international format, no `+` (used by "تواصل معنا").
- `NEXT_PUBLIC_INTRO_VIDEO_URL` – intro video file URL shown in the modal.

## Structure
- `src/lib/content.ts` – all copy, icons and lists.
- `src/lib/api.ts` – `submitLead()` stub; replace with a real endpoint/CRM call.
- `src/components/*` – page sections.
