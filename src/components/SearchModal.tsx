import React, { useState } from "react";
import { Search, X, FolderKanban, BookOpen, Newspaper, HelpCircle, ArrowLeft, Tag } from "lucide-react";
import { DEMO_PROJECTS, DEMO_NEWS, DEMO_RESOURCES, DEMO_FAQS, STRATEGIC_TRACKS } from "../data/arabicData";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  setActiveTab,
}) => {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"الكل" | "المشاريع" | "المكتبة" | "الأخبار" | "الأسئلة">("الكل");

  if (!isOpen) return null;

  const popularKeywords = ["التمكين الرقمي", "الدليل المعرفي", "الدعم النفسي", "المنح الدراسية", "الأسر المنتجة", "التطوع"];

  // Filter Results
  const projectsResult = DEMO_PROJECTS.filter(p =>
    p.title.includes(query) || p.description.includes(query) || p.track.includes(query)
  );

  const newsResult = DEMO_NEWS.filter(n =>
    n.title.includes(query) || n.summary.includes(query) || n.content.includes(query)
  );

  const resourcesResult = DEMO_RESOURCES.filter(r =>
    r.title.includes(query) || r.description.includes(query) || r.category.includes(query)
  );

  const faqsResult = DEMO_FAQS.filter(f =>
    f.question.includes(query) || f.answer.includes(query)
  );

  const tracksResult = STRATEGIC_TRACKS.filter(t =>
    t.title.includes(query) || t.shortDesc.includes(query)
  );

  const totalCount =
    (activeFilter === "الكل" || activeFilter === "المشاريع" ? projectsResult.length : 0) +
    (activeFilter === "الكل" || activeFilter === "الأخبار" ? newsResult.length : 0) +
    (activeFilter === "الكل" || activeFilter === "المكتبة" ? resourcesResult.length : 0) +
    (activeFilter === "الكل" || activeFilter === "الأسئلة" ? faqsResult.length : 0);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10 flex flex-col max-h-[85vh]">
        {/* Search Input Field Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-800/40">
          <Search className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في جميع مشاريع، أدلة، أخبار، وأنشطة مبادرة سند..."
            className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 font-bold text-base focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs bg-slate-200 dark:bg-slate-700 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            إغلاق
          </button>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 overflow-x-auto text-xs font-semibold">
          {(["الكل", "المشاريع", "المكتبة", "الأخبار", "الأسئلة"] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeFilter === filter
                  ? "bg-blue-600 text-white font-bold shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Search Content Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {!query ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <Tag className="w-4 h-4 text-blue-500" />
                <span>الكلمات المفتاحية الأكثر بحثاً:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {popularKeywords.map((kw) => (
                  <button
                    key={kw}
                    onClick={() => setQuery(kw)}
                    className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-bold hover:bg-blue-100 transition-colors"
                  >
                    #{kw}
                  </button>
                ))}
              </div>
            </div>
          ) : totalCount === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Search className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto animate-bounce" />
              <h4 className="text-base font-bold text-slate-700 dark:text-slate-300">لا توجد نتائج مطابقة لـ "{query}"</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                يرجى التأكد من كتابة الكلمات بشكل صحيح أو استخدام كلمات مفتاحية أخرى مثل "التعليم"، "التطوع"، "الدليل".
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Projects Results */}
              {(activeFilter === "الكل" || activeFilter === "المشاريع") && projectsResult.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-2">
                    <FolderKanban className="w-4 h-4" />
                    <span>المشاريع التنموية ({projectsResult.length})</span>
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {projectsResult.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          setActiveTab("projects");
                          onClose();
                        }}
                        className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50/60 dark:hover:bg-blue-950/30 border border-slate-200/60 dark:border-slate-800 cursor-pointer flex items-center justify-between group transition-all"
                      >
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            {p.title}
                          </h5>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{p.subtitle}</p>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-transform group-hover:-translate-x-1" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Library Results */}
              {(activeFilter === "الكل" || activeFilter === "المكتبة") && resourcesResult.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span>المكتبة الرقمية والأدلة ({resourcesResult.length})</span>
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {resourcesResult.map((r) => (
                      <div
                        key={r.id}
                        onClick={() => {
                          setActiveTab("library");
                          onClose();
                        }}
                        className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-emerald-50/60 dark:hover:bg-emerald-950/30 border border-slate-200/60 dark:border-slate-800 cursor-pointer flex items-center justify-between group transition-all"
                      >
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                            {r.title}
                          </h5>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{r.description}</p>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-transform group-hover:-translate-x-1" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* News Results */}
              {(activeFilter === "الكل" || activeFilter === "الأخبار") && newsResult.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-purple-600 dark:text-purple-400 flex items-center gap-2">
                    <Newspaper className="w-4 h-4" />
                    <span>الأخبار والفعاليات ({newsResult.length})</span>
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {newsResult.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          setActiveTab("news");
                          onClose();
                        }}
                        className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-purple-50/60 dark:hover:bg-purple-950/30 border border-slate-200/60 dark:border-slate-800 cursor-pointer flex items-center justify-between group transition-all"
                      >
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400">
                            {n.title}
                          </h5>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{n.summary}</p>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition-transform group-hover:-translate-x-1" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQs Results */}
              {(activeFilter === "الكل" || activeFilter === "الأسئلة") && faqsResult.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4" />
                    <span>الأسئلة الشائعة ({faqsResult.length})</span>
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {faqsResult.map((f) => (
                      <div
                        key={f.id}
                        onClick={() => {
                          setActiveTab("faq");
                          onClose();
                        }}
                        className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-amber-50/60 dark:hover:bg-amber-950/30 border border-slate-200/60 dark:border-slate-800 cursor-pointer flex items-center justify-between group transition-all"
                      >
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400">
                            {f.question}
                          </h5>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{f.answer}</p>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transition-transform group-hover:-translate-x-1" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
