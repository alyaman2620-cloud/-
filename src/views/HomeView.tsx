import React, { useState, useEffect } from "react";
import {
  Heart,
  Sparkles,
  Layers,
  FolderKanban,
  BookOpen,
  Users,
  ArrowLeft,
  CheckCircle2,
  TrendingUp,
  Award,
  Download,
  Calendar,
  Building,
  GraduationCap,
  ShieldCheck,
  Globe,
  FileText
} from "lucide-react";
import { STRATEGIC_TRACKS, DEMO_PROJECTS, DEMO_NEWS, DEMO_RESOURCES, DEMO_PARTNERS, INITIAL_STATS } from "../data/arabicData";
import { SystemStats } from "../types";

interface HomeViewProps {
  setActiveTab: (tab: string) => void;
  openAIAssistant: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setActiveTab, openAIAssistant }) => {
  const [stats, setStats] = useState<SystemStats>(INITIAL_STATS);

  useEffect(() => {
    fetch("/api/stats")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setStats(data.data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-16 pb-12 animate-in fade-in duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-900 via-indigo-950 to-slate-950 text-white pt-12 pb-24 rounded-b-[40px] shadow-2xl">
        {/* Background Decorative Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Main Text Content */}
            <div className="lg:col-span-7 space-y-6 text-right">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
                <span>المنصة الرقمية الوطنية الشاملة لرعاية الأيتام</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-serif leading-tight">
                مُبَادَرَةُ <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400">سَنَد</span>
              </h1>

              <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-serif">
                سَنَدٌ لِكُلِّ يَتِيمٍ
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-medium max-w-2xl">
                منظومة إنسانية ومعرفية وإدارية متكاملة تهدف لتحويل الأيتام وأسرهم من الرعاية التقليدية إلى التمكين المستدام، عبر حوكمة البيانات، وبناء القدرات، وحشد الشراكات الوطنية.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => setActiveTab("volunteer")}
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/20 hover:from-emerald-600 hover:to-teal-700 transition-all transform active:scale-95 flex items-center gap-2"
                >
                  <Users className="w-5 h-5" />
                  <span>انضم كمتطوع في سند</span>
                </button>

                <button
                  onClick={() => setActiveTab("projects")}
                  className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm backdrop-blur-md border border-white/20 transition-all flex items-center gap-2"
                >
                  <FolderKanban className="w-5 h-5 text-blue-400" />
                  <span>استكشف المشاريع التنموية</span>
                </button>

                <button
                  onClick={openAIAssistant}
                  className="px-5 py-3.5 rounded-2xl bg-blue-600/30 hover:bg-blue-600/50 text-blue-200 border border-blue-400/30 text-xs font-bold flex items-center gap-2 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>مساعد سند الذكي</span>
                </button>
              </div>
            </div>

            {/* Hero Card & Visual Asset */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border-2 border-white/10 shadow-2xl bg-slate-900/60 backdrop-blur-xl p-6 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-lg">
                      <Heart className="w-6 h-6 fill-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">الأثر التنموي لمبادرة سند</h4>
                      <p className="text-[11px] text-slate-400">تحديث مباشر للمؤشرات الميدانية</p>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-right">
                    <div className="text-2xl font-black text-emerald-400 font-mono">
                      {stats.beneficiaries.toLocaleString("ar-SA")}+
                    </div>
                    <div className="text-xs font-bold text-slate-300 mt-1">يتيم ومستفيد</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-right">
                    <div className="text-2xl font-black text-blue-400 font-mono">
                      {stats.projects.toLocaleString("ar-SA")}
                    </div>
                    <div className="text-xs font-bold text-slate-300 mt-1">مشروع قائم وتأهيلي</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-right">
                    <div className="text-2xl font-black text-amber-400 font-mono">
                      {stats.volunteers.toLocaleString("ar-SA")}
                    </div>
                    <div className="text-xs font-bold text-slate-300 mt-1">متطوع ومتطوعة</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-right">
                    <div className="text-2xl font-black text-purple-400 font-mono">
                      {stats.resources.toLocaleString("ar-SA")}
                    </div>
                    <div className="text-xs font-bold text-slate-300 mt-1">مرجع ودليل معرفي</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-900/80 to-indigo-900/80 border border-blue-500/30 flex items-center justify-between text-xs">
                  <span className="text-blue-200 font-semibold">الدليل العملي الوطني لتطوير رعاية الأيتام:</span>
                  <button
                    onClick={() => setActiveTab("library")}
                    className="font-bold text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    <span>تحميل الآن</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              id: "tracks",
              title: "المسارات الاستراتيجية",
              desc: "7 مسارات شاملة لتنمية وتأهيل الأيتام",
              icon: Layers,
              color: "bg-blue-500/10 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
            },
            {
              id: "projects",
              title: "المشاريع التنموية",
              desc: "مشاريع تمكين وتأهيل ميدانية قائمة",
              icon: FolderKanban,
              color: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400"
            },
            {
              id: "library",
              title: "المكتبة الرقمية",
              desc: "180+ مرجع ودليل عملي وسياسة",
              icon: BookOpen,
              color: "bg-purple-500/10 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400"
            },
            {
              id: "volunteer",
              title: "برنامج التطوع",
              desc: "فرص تطوعية تخصصية وميدانية",
              icon: Users,
              color: "bg-amber-500/10 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400"
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-500/40 transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Strategic Tracks Preview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div>
            <div className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">
              منظومة العمل التنموي
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-serif">
              المسارات الاستراتيجية لمبادرة سند
            </h2>
          </div>
          <button
            onClick={() => setActiveTab("tracks")}
            className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 self-start md:self-auto"
          >
            <span>عرض تفاصيل المسارات السبعة</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STRATEGIC_TRACKS.slice(0, 6).map((track) => (
            <div
              key={track.id}
              onClick={() => setActiveTab("tracks")}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all cursor-pointer group space-y-4 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                  <Layers className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  مسار استراتيجي
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {track.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  {track.shortDesc}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                <span>استكشف الأهداف والنتائج المتوقعة</span>
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="bg-slate-100/70 dark:bg-slate-900/50 py-16 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">
                البرامج الميدانية والتنموية
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-serif">
                أبرز المشاريع التنموية القائمة
              </h2>
            </div>
            <button
              onClick={() => setActiveTab("projects")}
              className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              <span>جميع المشاريع</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DEMO_PROJECTS.slice(0, 3).map((proj) => (
              <div
                key={proj.id}
                onClick={() => setActiveTab("projects")}
                className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold">
                      {proj.status}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="text-xs font-bold text-blue-600 dark:text-blue-400">{proj.category}</div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {proj.subtitle}
                    </p>

                    {/* Progress Bar */}
                    <div className="space-y-1.5 pt-2">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-600 dark:text-slate-400">نسبة الإنجاز الميداني:</span>
                        <span className="text-blue-600 dark:text-blue-400 font-mono">{proj.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full transition-all duration-500"
                          style={{ width: `${proj.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                  <span>المستفيدون: {proj.beneficiaries.toLocaleString("ar-SA")} يتيم</span>
                  <span className="text-blue-600 dark:text-blue-400 flex items-center gap-1">
                    <span>التفاصيل</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Knowledge Library Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-950 text-white shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>المكتبة الرقمية والأدلة الوطنية</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black font-serif">
                إصدارات وأدلة حوكمة رعاية الأيتام
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                تضم المنصة أكثر من 180 دليلاً وإجراءً ومعياراً معتمداً للجمعيات والمؤسسات غير الربحية، متاحة مجاناً للتحميل والقراءة المباشرة لتطوير كفاءة رعاية الأيتام بالوطن العربي.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setActiveTab("library")}
                  className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>تصفح المكتبة وتنزيل الأدلة</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 gap-3">
              {DEMO_RESOURCES.map((res) => (
                <div
                  key={res.id}
                  onClick={() => setActiveTab("library")}
                  className="p-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md cursor-pointer transition-colors flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-xs font-bold text-white line-clamp-1">{res.title}</h4>
                    <p className="text-[11px] text-blue-200 mt-0.5">{res.category} • {res.format}</p>
                  </div>
                  <Download className="w-4 h-4 text-emerald-400 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            الشركاء الاستراتيجيون والتنفيذيون
          </h3>
          <p className="text-base font-bold text-slate-800 dark:text-slate-200">
            تتكامل مبادرة سند مع مختلف القطاعات الحكومية والأهلية والخاصة
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {DEMO_PARTNERS.map((p) => (
            <div
              key={p.id}
              onClick={() => setActiveTab("partners")}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 flex items-center gap-3 cursor-pointer hover:border-blue-500/50 transition-colors"
            >
              <img src={p.logo} alt={p.name} className="w-10 h-10 rounded-xl object-cover" />
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">{p.name}</h4>
                <p className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">{p.status}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
