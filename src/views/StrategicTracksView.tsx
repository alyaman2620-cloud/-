import React, { useState } from "react";
import { Layers, Database, ShieldCheck, GraduationCap, TrendingUp, HeartPulse, Users, Cpu, ArrowLeft, CheckCircle2 } from "lucide-react";
import { STRATEGIC_TRACKS } from "../data/arabicData";

interface StrategicTracksViewProps {
  setActiveTab: (tab: string) => void;
}

export const StrategicTracksView: React.FC<StrategicTracksViewProps> = ({ setActiveTab }) => {
  const [selectedTrackId, setSelectedTrackId] = useState<string>(STRATEGIC_TRACKS[0].id);

  const selectedTrack = STRATEGIC_TRACKS.find(t => t.id === selectedTrackId) || STRATEGIC_TRACKS[0];

  const getTrackIcon = (iconName: string) => {
    switch (iconName) {
      case "Database": return Database;
      case "ShieldCheck": return ShieldCheck;
      case "GraduationCap": return GraduationCap;
      case "TrendingUp": return TrendingUp;
      case "HeartPulse": return HeartPulse;
      case "Users": return Users;
      case "Cpu": return Cpu;
      default: return Layers;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 py-8 animate-in fade-in duration-300">
      {/* Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold">
          <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>المسارات الاستراتيجية لمبادرة سند</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-serif">
          7 مسارات تنموية متكاملة لتمكين الأيتام
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
          تم تصميم هذه المسارات بعناية لتغطية الاحتياجات المعرفية، والنفسية، والتعليمية، والاقتصادية، والتقنية للأيتام وأسرهم.
        </p>
      </div>

      {/* Track Tabs Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {STRATEGIC_TRACKS.map((track) => {
          const Icon = getTrackIcon(track.iconName);
          const isSelected = track.id === selectedTrackId;
          return (
            <button
              key={track.id}
              onClick={() => setSelectedTrackId(track.id)}
              className={`shrink-0 flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                isSelected
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{track.title}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Track Detail Card */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 dark:border-slate-800 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg">
              {React.createElement(getTrackIcon(selectedTrack.iconName), { className: "w-8 h-8" })}
            </div>
            <div>
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                مسار عمل معتمد
              </span>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white font-serif">{selectedTrack.title}</h2>
            </div>
          </div>

          <button
            onClick={() => setActiveTab("projects")}
            className="px-5 py-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold text-xs hover:bg-blue-100 flex items-center gap-2 transition-colors self-start md:self-auto"
          >
            <span>عرض المشاريع التابعة لهذا المسار</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">وصف المسار والتأثير الميداني</h3>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
            {selectedTrack.fullDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Objectives */}
          <div className="p-6 rounded-2xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 space-y-4">
            <h4 className="text-base font-bold text-blue-900 dark:text-blue-300 font-serif flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>الأهداف الاستراتيجية للمسار</span>
            </h4>
            <ul className="space-y-2.5">
              {selectedTrack.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Expected Outcomes */}
          <div className="p-6 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40 space-y-4">
            <h4 className="text-base font-bold text-emerald-900 dark:text-emerald-300 font-serif flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>النتائج والمؤشرات المتوقعة</span>
            </h4>
            <ul className="space-y-2.5">
              {selectedTrack.expectedOutcomes.map((out, i) => (
                <li key={i} className="flex items-start gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
