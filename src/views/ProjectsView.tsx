import React, { useState, useEffect } from "react";
import { FolderKanban, Filter, Plus, Search, MapPin, Calendar, DollarSign, Users, CheckCircle2, X, ArrowLeft, Loader2 } from "lucide-react";
import { DEMO_PROJECTS } from "../data/arabicData";
import { Project, UserRole } from "../types";

interface ProjectsViewProps {
  userRole: UserRole;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ userRole }) => {
  const [projects, setProjects] = useState<Project[]>(DEMO_PROJECTS);
  const [selectedTrack, setSelectedTrack] = useState<string>("الكل");
  const [selectedStatus, setSelectedStatus] = useState<string>("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // New Project Form State
  const [newTitle, setNewTitle] = useState("");
  const [newSubtitle, setNewSubtitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newTrack, setNewTrack] = useState("مسار التعليم والتأهيل");
  const [newStatus, setNewStatus] = useState<"قيد التنفيذ" | "مكتمل" | "مستقبلي">("قيد التنفيذ");
  const [newLocation, setNewLocation] = useState("الرياض");
  const [newBudget, setNewBudget] = useState("500,000 ر.س");
  const [newBeneficiaries, setNewBeneficiaries] = useState("300");

  useEffect(() => {
    fetch(`/api/projects?track=${encodeURIComponent(selectedTrack)}&status=${encodeURIComponent(selectedStatus)}&search=${encodeURIComponent(searchQuery)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setProjects(data.data);
        }
      })
      .catch(() => {});
  }, [selectedTrack, selectedStatus, searchQuery]);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;
    setLoading(true);

    const newProjObj = {
      title: newTitle,
      subtitle: newSubtitle || newTitle,
      description: newDesc,
      category: newTrack,
      track: newTrack,
      status: newStatus,
      startDate: new Date().toISOString().split("T")[0],
      endDate: "2026-12-31",
      location: newLocation,
      budget: newBudget,
      fundingSource: "مبادرة سند وشراكات القطاع الأهلي",
      beneficiaries: Number(newBeneficiaries) || 200,
      progress: newStatus === "مكتمل" ? 100 : 25,
      manager: "إدارة مشاريع سند",
      image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=800&q=80",
      goals: ["توسيع نطاق التغطية الميدانية", "تمكين الأيتام المستهدفين"]
    };

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProjObj)
      });
      const data = await res.json();
      if (data.success && data.data) {
        setProjects([data.data, ...projects]);
        setIsAddModalOpen(false);
        // Reset
        setNewTitle("");
        setNewDesc("");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const tracksOptions = [
    "الكل",
    "مسار البيانات والمعرفة",
    "مسار الرعاية والحماية",
    "مسار التعليم والتأهيل",
    "مسار التمكين الاقتصادي",
    "مسار الصحة والدعم النفسي",
    "مسار التطوع والشراكات",
    "مسار الابتكار والتحول الرقمي"
  ];

  const statusOptions = ["الكل", "قيد التنفيذ", "مكتمل", "مستقبلي"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-8 animate-in fade-in duration-300">
      {/* Header & Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold mb-2">
            <FolderKanban className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>بوابة المشاريع التنموية</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white font-serif">
            المشاريع التنموية والتأهيلية للأيتام
          </h1>
        </div>

        {userRole !== "guest" && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-600/20 flex items-center gap-2 self-start md:self-auto transition-all transform active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة مشروع جديد</span>
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-6 relative">
            <Search className="w-5 h-5 text-slate-400 absolute right-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم المشروع، الموقع، أو التفاصيل..."
              className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white pr-10 pl-4 py-2.5 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedTrack}
              onChange={(e) => setSelectedTrack(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-2xl text-xs font-bold focus:outline-none"
            >
              {tracksOptions.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-2xl text-xs font-bold focus:outline-none"
            >
              {statusOptions.map((s) => (
                <option key={s} value={s}>حالة المشروع: {s}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="relative h-48 overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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

                <div className="flex items-center gap-4 text-[11px] text-slate-500 font-semibold pt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-500" />
                    <span>{proj.location}</span>
                  </span>
                  <span>•</span>
                  <span>الميزانية: {proj.budget}</span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-600 dark:text-slate-400">الإنجاز الميداني:</span>
                    <span className="text-blue-600 dark:text-blue-400 font-mono">{proj.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full"
                      style={{ width: `${proj.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                {proj.beneficiaries.toLocaleString("ar-SA")} يتيم
              </span>
              <button
                onClick={() => setActiveProject(proj)}
                className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
              >
                عرض التفاصيل
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="fixed inset-0" onClick={() => setActiveProject(null)} />
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10 max-h-[90vh] flex flex-col">
            <div className="relative h-48 sm:h-56">
              <img src={activeProject.image} alt={activeProject.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 left-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 right-4 text-white space-y-1">
                <span className="px-3 py-1 bg-blue-600 text-xs font-bold rounded-full">
                  {activeProject.status}
                </span>
                <h3 className="text-xl font-bold font-serif">{activeProject.title}</h3>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeProject.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs font-semibold">
                <div>
                  <div className="text-slate-400">المكان:</div>
                  <div className="text-slate-900 dark:text-white font-bold">{activeProject.location}</div>
                </div>
                <div>
                  <div className="text-slate-400">المستفيدون:</div>
                  <div className="text-emerald-600 dark:text-emerald-400 font-bold">{activeProject.beneficiaries.toLocaleString("ar-SA")} يتيم</div>
                </div>
                <div>
                  <div className="text-slate-400">الميزانية:</div>
                  <div className="text-blue-600 dark:text-blue-400 font-bold">{activeProject.budget}</div>
                </div>
              </div>

              {activeProject.goals && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">أهداف المشروع:</h4>
                  <ul className="space-y-1.5">
                    {activeProject.goals.map((g, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Project Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="fixed inset-0" onClick={() => setIsAddModalOpen(false)} />
          <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 z-10 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">إضافة مشروع تنموي جديد</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">اسم المشروع *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="مثال: برنامج الدعم الأكاديمي الشامل"
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">المسار الاستراتيجي</label>
                <select
                  value={newTrack}
                  onChange={(e) => setNewTrack(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700"
                >
                  {tracksOptions.filter(t => t !== "الكل").map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">وصف المشروع *</label>
                <textarea
                  required
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="أدخل التفاصيل والأهداف والمستهدفين..."
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 mb-1">الموقع / المنطقة</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 mb-1">عدد المستفيدين</label>
                  <input
                    type="number"
                    value={newBeneficiaries}
                    onChange={(e) => setNewBeneficiaries(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2 rounded-xl bg-blue-600 text-white font-bold flex items-center gap-2 hover:bg-blue-700"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>حفظ وإضافة المشروع</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
