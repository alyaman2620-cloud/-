import React from "react";
import { Heart, Target, Eye, ShieldCheck, Sparkles, Award, CheckCircle2, ArrowLeft } from "lucide-react";

interface AboutViewProps {
  setActiveTab: (tab: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ setActiveTab }) => {
  const values = [
    { title: "الاستدامة والتمكين", desc: "التحول الشامل من الرعاية الموسمية إلى التمكين المستدام والتأهيل المهني والمالي للأسر." },
    { title: "الشفافية والحوكمة", desc: "تطبيق أعلى معايير الحوكمة وإتاحة البيانات والإحصائيات بدقة لكافة الشركاء وصناع القرار." },
    { title: "الأمان وحماية الطفل", desc: "ضمان بيئة آمنة وكريمة للأيتام تضمن حقوقهم الأساسية والتربوية والنفسية." },
    { title: "الابتكار الرقمي", desc: "تسخير تقنيات الذكاء الاصطناعي والبنية الرقمية لتسريع وصول الخدمات ورفع جودتها." },
    { title: "التكافل والشراكة", desc: "تجميع الطاقات الوطنية وحشد جهود المتطوعين والقطاعات الحكومية والخاصة والأهلية." }
  ];

  const milestones = [
    { year: "2024", title: "تأسيس مبادرة سند", desc: "إطلاق المبادرة كدليل عملي رقمي لحوكمة خدمات رعاية الأيتام بالمنطقة." },
    { year: "2025", title: "السجل الرقمي والمكتبة", desc: "إتاحة المكتبة الرقمية وإصدار 40 دليلاً عملياً وتغطية 14,000+ مستفيد." },
    { year: "2026", title: "التمكين الرقمي والتوسع", desc: "تفعيل منصة إدارة الحالات الرقمية وتأهيل 500 يتيم في مهن الذكاء الاصطناعي." }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-8 animate-in fade-in duration-300">
      {/* Header Title */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold">
          <Heart className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>عن مبادرة سند الإنسانية</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-serif">
          منظومة وطنية متكاملة لسَنَدِ وتَمْكِينِ اليَتِيم
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
          مبادرة "سند" هي منصة تنموية ومعرفية وإدارية رائدة، تعمل كدليل رقمي ومنظومة مستدامة تجمع المؤسسات والمتطوعين والخبراء لبناء مستقبل زاهر لكل يتيم.
        </p>
      </div>

      {/* Vision & Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Vision Card */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-900 to-indigo-950 text-white space-y-4 shadow-xl relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
            <Eye className="w-7 h-7 text-sky-300" />
          </div>
          <h2 className="text-2xl font-bold font-serif">رؤيتنا الاستراتيجية</h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            أن نكون المنصة الرقمية والمعرفية الأولى المعتمدة في رعاية وتمكين الأيتام، وأن نحدث تحولاً وطنياً ننتقل به بالأيتام وأسرهم من مرحلة الاحتياج إلى مرحلة الإنتاج والقيادة في المجتمع.
          </p>
        </div>

        {/* Mission Card */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-emerald-900 to-teal-950 text-white space-y-4 shadow-xl relative overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
            <Target className="w-7 h-7 text-emerald-300" />
          </div>
          <h2 className="text-2xl font-bold font-serif">رسالتنا السامية</h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            تقديم منظومة متكاملة من الخدمات التنموية والمعرفية والحلول الرقمية القائمة على حوكمة البيانات، وبناء الشراكات، وتأهيل الأيتام بأعلى معايير الحماية والكرامة والأثر المستدام.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-serif">قيمنا الجوهرية</h2>
          <p className="text-xs text-slate-500">المبادئ التي تحكم كافة أنشطة ومبادرات سند الإنسانية</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3"
            >
              <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{v.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Section */}
      <div className="p-8 rounded-3xl bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-serif">مسيرة الإنجاز والأثر</h2>
          <p className="text-xs text-slate-500">محطات رئيسية في بناء منصة سند التنموية</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {milestones.map((m, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 space-y-2">
              <span className="text-xs font-black px-3 py-1 rounded-full bg-blue-600 text-white font-mono">
                {m.year}
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">{m.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center p-8 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white space-y-4 shadow-xl">
        <h3 className="text-xl font-bold font-serif">شارِكنا في صناعة الأثر والتنمية المستدامة</h3>
        <p className="text-xs text-blue-100 max-w-lg mx-auto">
          سواء كنت متطوعاً، أو جهة مانحة، أو باحثاً، منصة سند تفتح أبوابها لكافة الطاقات المخلصة.
        </p>
        <button
          onClick={() => setActiveTab("volunteer")}
          className="px-6 py-3 rounded-2xl bg-white text-blue-700 font-bold text-sm hover:bg-blue-50 transition-colors shadow-lg"
        >
          انضم لبرنامج التطوع الآن
        </button>
      </div>
    </div>
  );
};
