import {
  BarChart3,
  BookOpen,
  Clock,
  Headset,
  Infinity as InfinityIcon,
  Languages,
  MonitorPlay,
  UsersRound,
  Wifi,
  type LucideIcon,
} from "lucide-react";

export const DIPLOMA_PATH = "/diploma-infection-control";
export const PHONE_DISPLAY = "+20 100 881 5007";
export const PHONE_E164 = "+201008815007";
export const PHONE_HREF = `tel:${PHONE_E164}`;

export const DIPLOMA = {
  accreditation: "باعتماد المعهد الأمريكي في جودة الرعاية الصحية وإدارة المستشفيات",
  title: "دبلوم مكافحة العدوى",
  stats: [
    { icon: BookOpen, value: "18", label: "محاضرة" },
    { icon: Wifi, value: "أونلاين", label: "الحضور" },
    { icon: BarChart3, value: "الكل", label: "المستوى" },
    { icon: Clock, value: "80 ساعة", label: "المدة" },
    { icon: Languages, value: "عربي - English", label: "اللغة" },
  ] as { icon: LucideIcon; value: string; label: string }[],

  overviewTitle: "نظرة عامة عن دبلوم مكافحة العدوى",
  overview: [
    "إن تدابير الوقاية من العدوى ومكافحتها تهدف إلى حماية أولئك الذين قد يكونون عرضة لاكتساب عدوى في المجتمع عموماً، وأثناء تلقي رعاية بسبب مشاكل صحية، على حد سواء، في العديد من المواطن.",
    "وإن العدوى المرتبطة بالرعاية الصحية تُعتبر الأحداث السلبية الأكثر تواتراً والتي تهدد سلامة المرضى في جميع أنحاء العالم.",
  ],
  figures: [
    { big: "5% – 15%", text: "من المرضى المقبولين في مستشفيات العناية الفائقة في البلدان المتقدمة يكتسبون عدوى مرتبطة بالرعاية الصحية في أي وقت من الأوقات." },
    { big: "2 – 20 ×", text: "هو خطر اكتساب العدوى في البلدان النامية مقارنةً بالبلدان المتقدمة." },
  ],

  whoTitle: "من يمكنه حضور دبلوم مكافحة العدوى؟",
  whoBody:
    "الدبلوم موجّه للسادة العاملين في القطاع الطبي، لتطوّر حياتك المادية والمهنية بحصولك على أقوى شهادة دولية معترف بها ومتخصصة في مجال مكافحة العدوى.",

  benefitsTitle: "ماذا تستفيد من دراسة دبلوم مكافحة العدوى؟",
  benefits: [
    "Enhance understanding of the world of microbiology, which will then enable the candidate to formulate a management strategy to care for infectious patients and prevent further spread of disease.",
    "Ensure that candidates are fully prepared to lead infection prevention and control services and are capable of developing, implementing, supervising and auditing a comprehensive infection prevention and control program in different healthcare facilities.",
    "Guarantee that Infection Control professionals are capable of working within the integrated programs of quality assurance and accreditation.",
    "Describe nosocomial infections definitions, terms, concepts, etc.",
    "Assess the ongoing status and design a correction plan for infection control practices.",
    "Establish an infection control program.",
    "Supervise and evaluate the infection control practitioners.",
    "Communicate easily with infection control customers.",
  ],

  videoTitle: "فيديو تعريفي عن دبلوم مكافحة العدوى",

  curriculumTitle: "محتوى البرنامج",
  modules: [
    "Introduction To Infection Control",
    "Surveillance and Epidemiologic Investigation",
    "Preventing/Controlling the Transmission of Infectious Agents",
    "Employee/Occupational Health",
    "Management and Communications",
    "Education and Research",
    "Environment of Care",
    "Cleaning, Sterilization, Disinfection, Asepsis",
  ],

  related: {
    title: "كورسات ذات صلة",
    name: "البورد الأمريكي في مكافحة العدوى - CIC",
    text: "هنأهّلك للحصول على شهادة البورد الأمريكي في مكافحة العدوى",
  },

  whyTitle: "لماذا تنضم إلى IMETS Academy؟",
  why: [
    { icon: Headset, title: "دعم فني 24/7", text: "نقدم الدعم الفني لعملائنا على مدار الأسبوع للمساعدة على اختيار البرامج التدريبية المختلفة." },
    { icon: UsersRound, title: "أفضل المدربين", text: "تضم الأكاديمية نخبة من أفضل المدربين في مجال الرعاية الصحية في مصر والوطن العربي." },
    { icon: MonitorPlay, title: "الحضور أونلاين / أوف لاين", text: "نقدم خدمة الحضور في الكورسات والبرامج التعليمية المختلفة أونلاين وأوفلاين بما يتماشى مع الظروف الحالية." },
    { icon: InfinityIcon, title: "عضوية مدى الحياة", text: "نقدم لعملائنا عضوية مدى الحياة وإمكانية الحضور في ورش العمل والمؤتمرات التي تنظمها الأكاديمية على مدار العام." },
  ] as { icon: LucideIcon; title: string; text: string }[],

  aboutTitle: "تعرّف أكثر على أيمتس أكاديمي",
  about:
    "أيمتس أكاديمي هي أول وأكبر مركز تدريب متخصص في مجال الرعاية الصحية. وقد حملنا على عاتقنا مهمة تدريب وتطوير وتنمية قدرات كل العاملين في مجال الرعاية الصحية من أطباء وصيادلة وتمريض وفنيين، وذلك من خلال التدريب على البرامج الصحية المختلفة مثل جودة الرعاية الصحية وإدارة المستشفيات ومكافحة العدوى… إلخ.",

  testimonialsTitle: "آراء عملائنا",
  testimonials: [
    {
      name: "د. عبد الله الجفري",
      text: "أنا حضرت دبلوم مكافحة العدوى مع د. غادة عبد المنعم علشان ده مجال شغلي في المستشفى. الحقيقة عندهم معلومات غزيرة وساعدوني أطوّر من شغلي، والحمد لله بقيت مدير قسم إدارة الجودة في إحدى المستشفيات المرموقة في المملكة بفضل التدريب في أيمتس أكاديمي.",
    },
    {
      name: "د. منار السيد",
      text: "مركز متميز جداً والقائمين عليه ناس في قمة الاحترام. أنا حضرت البورد الأمريكي في مكافحة العدوى مع د. غادة عبد المنعم ود. شروق، استفدت كتير واتعلمت يعني إيه جودة، والحمد لله نجحت في الامتحان من أول مرة… شكراً جزيلاً ليكم.",
    },
    {
      name: "د. محمد مصطفى",
      text: "أنا د. محمد مصطفى خريج صيدلة جامعة أكتوبر. بعد ما اتخرجت ماكنتش عارف أشتغل في إيه، خاصة إني مش حابب شغل الصيدليات والمبيعات، لحد ما اشتركت في كورس CIC، وده ساعدني أقدّم على شغل في إحدى المستشفيات الخاصة، وكان بداية الطريق ليا في مجال مكافحة العدوى.",
    },
    {
      name: "د. مرام سيد",
      text: "اشتركت في كورس التحضير للاعتماد (Accreditation)، الحمد لله ساعدني كتير في تحضير المستشفى اللي بشتغل فيها للاعتماد ومعايير الجودة أو ما يعرف بـ JCI Standards. ربنا يكرمكم جميعاً.",
    },
  ],

  finalCta: "الحياة مليئة بالفرص، متضيّعش وقت وكلّمنا دلوقتي",
};
