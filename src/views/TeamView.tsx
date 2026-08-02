import React from "react";
import { Users, UserCheck, Mail, ShieldCheck } from "lucide-react";
import { DEMO_TEAM } from "../data/arabicData";

export const TeamView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 py-8 animate-in fade-in duration-300">
      {/* Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold">
          <UserCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>فريق العمل والهيئة الاستشارية</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-serif">
          نخبة من الخبراء والاستشاريين لإدارة وتطوير المبادرة
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
          يضم فريق مبادرة سند نخبة متخصصة في الحوكمة، العمل الاجتماعي، التمكين الرقمي، والرعاية النفسية للأيتام.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {DEMO_TEAM.map((member) => (
          <div
            key={member.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 text-center hover:shadow-lg transition-all"
          >
            <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-blue-500/30">
              <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{member.name}</h3>
              <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mt-0.5">{member.role}</p>
              <p className="text-[11px] text-slate-400 font-semibold mt-1">{member.track}</p>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
              {member.bio}
            </p>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-400 flex items-center justify-center gap-1">
              <Mail className="w-3.5 h-3.5 text-blue-500" />
              <span>{member.email}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
