import { Building2, ClipboardCheck, HeartPulse, Pill, ShieldCheck, Stethoscope, Users, Wrench, type LucideIcon } from "lucide-react";

export const ABOUT = {
  title: "عن IMETS Medical School",
  intro:
    "أيمتس أكاديمي هي أول وأكبر مركز تدريب متخصص في مجال الرعاية الصحية. وقد حملنا على عاتقنا مهمة تدريب وتطوير وتنمية قدرات كل العاملين في مجال الرعاية الصحية.",
  missionTitle: "رسالتنا",
  mission:
    "تدريب وتطوير وتنمية قدرات كل العاملين في مجال الرعاية الصحية، من خلال التدريب على البرامج الصحية المختلفة، لرفع جودة الخدمة وسلامة المرضى.",
  audienceTitle: "نُدرّب العاملين في الرعاية الصحية",
  audience: [
    { icon: Stethoscope, label: "أطباء" },
    { icon: Pill, label: "صيادلة" },
    { icon: HeartPulse, label: "تمريض" },
    { icon: Wrench, label: "فنيون" },
  ] as { icon: LucideIcon; label: string }[],
  fieldsTitle: "مجالات التدريب",
  fields: [
    { icon: ClipboardCheck, title: "جودة الرعاية الصحية", text: "برامج لتطبيق معايير الجودة والتحضير للاعتماد (Accreditation) ومعايير JCI." },
    { icon: Building2, title: "إدارة المستشفيات", text: "برامج لتأهيل العاملين لإدارة المنشآت الصحية بكفاءة." },
    { icon: ShieldCheck, title: "مكافحة العدوى", text: "دبلوم مكافحة العدوى والبورد الأمريكي (CBIC) لتأهيلك لقيادة برامج الوقاية من العدوى." },
  ] as { icon: LucideIcon; title: string; text: string }[],
  accreditationTitle: "اعتماد",
  accreditation: "باعتماد المعهد الأمريكي في جودة الرعاية الصحية وإدارة المستشفيات.",
  programsTitle: "برامجنا في مكافحة العدوى",
  programs: [
    { href: "/diploma-infection-control", title: "دبلوم مكافحة العدوى", text: "18 محاضرة · 80 ساعة · أونلاين" },
    { href: "/", title: "البورد الأمريكي في مكافحة العدوى (CBIC)", text: "تأهيل للحصول على شهادة البورد الأمريكي" },
  ],
  community: { icon: Users },
};
