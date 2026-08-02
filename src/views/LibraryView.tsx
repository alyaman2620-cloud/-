import React, { useState, useEffect } from "react";
import { BookOpen, Download, Search, FileText, Check, Eye, X, Tag, Sparkles, Filter, ShieldCheck } from "lucide-react";
import { DEMO_RESOURCES } from "../data/arabicData";
import { ResourceItem, UserRole } from "../types";

interface LibraryViewProps {
  userRole: UserRole;
}

export const LibraryView: React.FC<LibraryViewProps> = ({ userRole }) => {
  const [resources, setResources] = useState<ResourceItem[]>(DEMO_RESOURCES);
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewResource, setPreviewResource] = useState<ResourceItem | null>(null);

  useEffect(() => {
    fetch(`/api/library?category=${encodeURIComponent(selectedCategory)}&search=${encodeURIComponent(searchQuery)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setResources(data.data);
        }
      })
      .catch(() => {});
  }, [selectedCategory, searchQuery]);

  const handleDownload = async (item: ResourceItem) => {
    try {
      const res = await fetch(`/api/library/download/${item.id}`, { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setResources(resources.map(r => r.id === item.id ? { ...r, downloads: data.downloads } : r));
      }
    } catch (err) {}
    // Trigger simulated download
    const blob = new Blob([`إصدار رسمى من مبادرة سند - ${item.title}\n\nالمؤلف: ${item.author}\nتاريخ النشر: ${item.publicationYear}\n\n${item.description}`], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${item.title}.txt`;
    a.click();
  };

  const categories = [
    "الكل",
    "الأدلة والسياسات",
    "التقارير والدراسات",
    "النماذج والحقائب التدريبية",
    "الكتب والبحوث"
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-xs font-bold">
          <BookOpen className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <span>المكتبة الرقمية الوطنية لرعاية الأيتام</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-serif">
          المرجع المعرفي الأول للأدلة والسياسات والدراسات الإنسانية
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
          تحتوي المكتبة الرقمية لمبادرة سند على مئات المراجع المفتوحة المعتمدة للجمعيات والباحثين لرفع جودة وحوكمة خدمات رعاية الأيتام.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 relative">
            <Search className="w-5 h-5 text-slate-400 absolute right-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بعناوين الأدلة، المؤلفين، أو الكلمات المفتاحية..."
              className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white pr-10 pl-4 py-2.5 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>

          <div className="md:col-span-5 flex items-center gap-2 overflow-x-auto text-xs font-semibold">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded-xl transition-all shrink-0 ${
                  selectedCategory === cat
                    ? "bg-purple-600 text-white font-bold shadow-sm"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resource Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {resources.map((res) => (
          <div
            key={res.id}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
          >
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-xs font-bold">
                  {res.category}
                </span>
                <span className="text-xs font-bold text-slate-400 font-mono">{res.format} • {res.fileSize}</span>
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-purple-600 dark:group-hover:text-purple-400">
                {res.title}
              </h3>

              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                {res.description}
              </p>

              <div className="text-[11px] text-slate-400 font-semibold space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div>المؤلف/الإعداد: <span className="text-slate-700 dark:text-slate-300 font-bold">{res.author}</span></div>
                <div>سنة النشر: <span className="font-mono">{res.publicationYear}</span> • عدد التحميلات: <span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono">{res.downloads.toLocaleString("ar-SA")}</span></div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <button
                onClick={() => setPreviewResource(res)}
                className="flex-1 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Eye className="w-4 h-4 text-purple-600" />
                <span>معاينة الدليل</span>
              </button>
              <button
                onClick={() => handleDownload(res)}
                className="flex-1 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-purple-600/20 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>تحميل الملف</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Resource Preview Dialog Modal */}
      {previewResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="fixed inset-0" onClick={() => setPreviewResource(null)} />
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 z-10 space-y-6 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-600 flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">{previewResource.title}</h3>
                  <p className="text-xs text-purple-600 dark:text-purple-400 font-semibold">{previewResource.category}</p>
                </div>
              </div>
              <button onClick={() => setPreviewResource(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 text-xs font-medium leading-relaxed text-slate-700 dark:text-slate-300 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700">
              <p className="font-bold text-sm text-slate-900 dark:text-white">ملخص ودليل العمل الإجرائي:</p>
              <p>{previewResource.description}</p>
              <p>
                هذا المستند معتمد رسمياً من قبل الأمانة العلمية لمبادرة سند، ويشتمل على كافة النماذج والسياسات الخاصة بالتطبيق التنموي والحماية في المؤسسات الأهلية.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {previewResource.keywords.map((kw, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 text-[11px] font-bold">
                    #{kw}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
              <span className="text-xs font-bold text-slate-400">الصيغة: {previewResource.format} • الحجم: {previewResource.fileSize}</span>
              <button
                onClick={() => {
                  handleDownload(previewResource);
                  setPreviewResource(null);
                }}
                className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-2 shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span>تحميل النسخة الكاملة</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
