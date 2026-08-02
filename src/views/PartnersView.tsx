import React from "react";
import { Handshake, Building, Award, ShieldCheck, ArrowLeft } from "lucide-react";
import { DEMO_PARTNERS } from "../data/arabicData";

interface PartnersViewProps {
  setActiveTab: (tab: string) => void;
}

export const PartnersView: React.FC<PartnersViewProps> = ({ setActiveTab }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 py-8 animate-in fade-in duration-300">
      {/* Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          <Handshake className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>الشركاء الاستراتيجيون والداعمون</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-serif">
          شبكة شراكات وطنية تعزز التكافل والأثر
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
          تعتمد مبادرة سند على التكامل الوثيق بين القطاع الحكومي، والقطاع الأهلي، والقطاع الخاص لضمان شمولية التمكين واستدامة الموارد.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {DEMO_PARTNERS.map((p) => (
          <div
            key={p.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 hover:shadow-lg transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <img src={p.logo} alt={p.name} className="w-16 h-16 rounded-2xl object-cover border border-slate-100 shadow-md" />
              <div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                  {p.type}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">{p.name}</h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{p.contribution}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <span>الحالة: {p.status}</span>
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>

      {/* Partnership Proposal CTA */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-950 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 text-right">
          <h3 className="text-xl font-bold font-serif">هل تمثل مؤسسة أو شركة ترغب في بناء شراكة تنموية؟</h3>
          <p className="text-xs text-emerald-200">
            نرحب بتوقيع مذكرات التفاهم ورعاية مشاريع التمكين الرقمي والمنح الدراسية.
          </p>
        </div>
        <button
          onClick={() => setActiveTab("contact")}
          className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shrink-0 shadow-lg"
        >
          طلب عقد شراكة استراتيجية
        </button>
      </div>
    </div>
  );
};
