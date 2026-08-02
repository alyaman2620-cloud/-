import React, { useState, useEffect } from "react";
import { Newspaper, Calendar, Clock, MapPin, Tag, User, ArrowLeft, X, CheckCircle2 } from "lucide-react";
import { DEMO_NEWS } from "../data/arabicData";
import { NewsArticle } from "../types";

export const NewsEventsView: React.FC = () => {
  const [news, setNews] = useState<NewsArticle[]>(DEMO_NEWS);
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [activeTabType, setActiveTabType] = useState<"أخبار" | "فعاليات">("أخبار");
  const [registeredEvent, setRegisteredEvent] = useState<string | null>(null);

  const events = [
    {
      id: "evt-1",
      title: "ورشة تدريب المشرفين على التمكين النفسي والاجتماعي للأيتام",
      date: "2025-08-15",
      time: "09:00 صباحاً - 01:00 ظهراً",
      location: "مقر المبادرة الرئيسي - الرياض (وحضور افتراضي عبر زوم)",
      organizer: "مسار الصحة والدعم النفسي",
      description: "ورشة عمل تخصصية تهدف لتأهيل 100 أخصائي ومكفوف اجتماعي على استخدام الأدلة النفسية الحديثة الصادرة عن مبادرة سند."
    },
    {
      id: "evt-2",
      title: "ملتقى الشراكات التنموية الثاني لرعاية أسر الأيتام",
      date: "2025-09-02",
      time: "10:00 صباحاً - 03:00 مساءً",
      location: "فندق الفورسيزونز - الرياض",
      organizer: "إدارة الشراكات والمسؤولية المجتمعية",
      description: "جمع الجهات الحكومية والشركات الخاصة لتوقيع مذكرات تمويل مشاريع التمكين الرقمي والأسر المنتجة للعام التنموي القادم."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-8 animate-in fade-in duration-300">
      {/* Title */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
          <Newspaper className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>الأخبار والفعاليات الإنسانية</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-serif">
          مستجدات المبادرة والملتقيات التنموية
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
          تابع أحدث الأخبار، توقيع الاتفاقيات، والورش التدريبية والحملات التوعوية القادمة في مبادرة سند.
        </p>
      </div>

      {/* Type Tabs */}
      <div className="flex justify-center gap-4">
        <button
          onClick={() => setActiveTabType("أخبار")}
          className={`px-6 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            activeTabType === "أخبار"
              ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
          }`}
        >
          أخبار المبادرة والأنشطة
        </button>
        <button
          onClick={() => setActiveTabType("فعاليات")}
          className={`px-6 py-2.5 rounded-2xl text-xs font-bold transition-all ${
            activeTabType === "فعاليات"
              ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
              : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
          }`}
        >
          الفعاليات والورش القادمة
        </button>
      </div>

      {/* News Grid */}
      {activeTabType === "أخبار" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveArticle(item)}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold">
                    {item.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                    <span>{item.publishDate}</span>
                    <span>•</span>
                    <User className="w-3.5 h-3.5 text-blue-500" />
                    <span>{item.author}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                <span>قراءة الخبر كاملاً</span>
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Events List */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((evt) => (
            <div key={evt.id} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                  {evt.organizer}
                </span>
                <span className="text-xs font-mono font-bold text-slate-400">{evt.date}</span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{evt.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{evt.description}</p>

              <div className="space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span>الوقت: {evt.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-500" />
                  <span>الموقع: {evt.location}</span>
                </div>
              </div>

              <button
                onClick={() => setRegisteredEvent(evt.id)}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2"
              >
                {registeredEvent === evt.id ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>تم التسجيل في الفعالية بنجاح!</span>
                  </>
                ) : (
                  <span>التسجيل في هذه الفعالية</span>
                )}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Full Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="fixed inset-0" onClick={() => setActiveArticle(null)} />
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10 max-h-[85vh] flex flex-col">
            <div className="relative h-48 sm:h-56">
              <img src={activeArticle.image} alt={activeArticle.title} className="w-full h-full object-cover" />
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 left-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                <span>تاريخ النشر: {activeArticle.publishDate}</span>
                <span>•</span>
                <span>الكاتب: {activeArticle.author}</span>
              </div>

              <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white">{activeArticle.title}</h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{activeArticle.content}</p>

              <div className="flex flex-wrap gap-2 pt-4">
                {activeArticle.tags.map((t, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 text-xs font-bold">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
