import React, { useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  BookOpen,
  Newspaper,
  Users,
  Handshake,
  TrendingUp,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Search,
  Download
} from "lucide-react";
import { DEMO_PROJECTS, DEMO_NEWS, DEMO_RESOURCES, DEMO_PARTNERS, DEMO_VOLUNTEERS, INITIAL_STATS } from "../data/arabicData";
import { Project, NewsArticle, ResourceItem, PartnerItem, VolunteerApplication } from "../types";

export const AdminDashboardView: React.FC = () => {
  const [activeSection, setActiveSection] = useState<"projects" | "library" | "news" | "volunteers" | "partners">("projects");
  const [projectsList, setProjectsList] = useState<Project[]>(DEMO_PROJECTS);
  const [libraryList, setLibraryList] = useState<ResourceItem[]>(DEMO_RESOURCES);
  const [volunteersList, setVolunteersList] = useState<VolunteerApplication[]>(DEMO_VOLUNTEERS);

  const handleDeleteProject = (id: string) => {
    setProjectsList(projectsList.filter(p => p.id !== id));
  };

  const handleDeleteResource = (id: string) => {
    setLibraryList(libraryList.filter(r => r.id !== id));
  };

  const handleApproveVolunteer = (id: string) => {
    setVolunteersList(volunteersList.map(v => v.id === id ? { ...v, status: "مقبول" } : v));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-8 animate-in fade-in duration-300">
      {/* Dashboard Title & Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-900 text-blue-200 text-xs font-bold mb-2">
            <LayoutDashboard className="w-4 h-4 text-emerald-400" />
            <span>لوحة التحكم والإدارة الشاملة - مبادرة سند</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white font-serif">
            إدارة البيانات والأنشطة الإنسانية
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-300 dark:border-emerald-800">
            النظام متصل وقائم 100%
          </span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-blue-600 dark:text-blue-400 mb-2">
            <Users className="w-6 h-6" />
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950">الميداني</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">14,850+</div>
          <div className="text-xs font-bold text-slate-500 mt-1">إجمالي الأيتام المستفيدين</div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 mb-2">
            <FolderKanban className="w-6 h-6" />
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950">المشاريع</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">{projectsList.length}</div>
          <div className="text-xs font-bold text-slate-500 mt-1">مشروع تنموي مسجل</div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-purple-600 dark:text-purple-400 mb-2">
            <BookOpen className="w-6 h-6" />
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950">المكتبة</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">{libraryList.length}</div>
          <div className="text-xs font-bold text-slate-500 mt-1">دليل ووثيقة معرفية</div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-amber-600 dark:text-amber-400 mb-2">
            <Handshake className="w-6 h-6" />
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950">التطوع</span>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">{volunteersList.length}</div>
          <div className="text-xs font-bold text-slate-500 mt-1">طلب تطوع مسجل</div>
        </div>
      </div>

      {/* Admin Section Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 dark:border-slate-800 pb-3 text-xs font-bold">
        {[
          { id: "projects", label: "إدارة المشاريع التنموية", icon: FolderKanban },
          { id: "library", label: "إدارة المكتبة الرقمية", icon: BookOpen },
          { id: "volunteers", label: "طلبات المتطوعين", icon: Users },
        ].map((sec) => {
          const Icon = sec.icon;
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* Section Content */}
      {activeSection === "projects" && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">سجل المشاريع التنموية</h3>
            <span className="text-xs font-bold text-slate-400">عدد المشاريع: {projectsList.length}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs font-semibold">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  <th className="p-3 rounded-r-xl">المشروع</th>
                  <th className="p-3">المسار</th>
                  <th className="p-3">الموقع</th>
                  <th className="p-3">المستفيدين</th>
                  <th className="p-3">الإنجاز</th>
                  <th className="p-3 rounded-l-xl text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {projectsList.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{p.title}</td>
                    <td className="p-3 text-blue-600 dark:text-blue-400">{p.track}</td>
                    <td className="p-3">{p.location}</td>
                    <td className="p-3 font-mono">{p.beneficiaries}</td>
                    <td className="p-3 font-mono text-emerald-600 dark:text-emerald-400">{p.progress}%</td>
                    <td className="p-3 text-center space-x-2 space-x-reverse">
                      <button
                        onClick={() => handleDeleteProject(p.id)}
                        className="p-1.5 rounded-lg bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400 hover:bg-red-100"
                        title="حذف المشروع"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSection === "library" && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">سجل الأدلة والمكتبة الرقمية</h3>
            <span className="text-xs font-bold text-slate-400">إجمالي وثائق المكتبة: {libraryList.length}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs font-semibold">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  <th className="p-3 rounded-r-xl">عنوان الوثيقة</th>
                  <th className="p-3">التصنيف</th>
                  <th className="p-3">المؤلف</th>
                  <th className="p-3">التحميلات</th>
                  <th className="p-3 rounded-l-xl text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {libraryList.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{r.title}</td>
                    <td className="p-3 text-purple-600 dark:text-purple-400">{r.category}</td>
                    <td className="p-3">{r.author}</td>
                    <td className="p-3 font-mono text-emerald-600">{r.downloads}</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => handleDeleteResource(r.id)}
                        className="p-1.5 rounded-lg bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400 hover:bg-red-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSection === "volunteers" && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-serif">سجل المتطوعين المتقدمين</h3>
            <span className="text-xs font-bold text-slate-400">طلبات التطوع: {volunteersList.length}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs font-semibold">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  <th className="p-3 rounded-r-xl">الاسم</th>
                  <th className="p-3">التخصص</th>
                  <th className="p-3">المدينة</th>
                  <th className="p-3">الجوال</th>
                  <th className="p-3">الحالة</th>
                  <th className="p-3 rounded-l-xl text-center">الإجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {volunteersList.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{v.name}</td>
                    <td className="p-3 text-amber-600 dark:text-amber-400">{v.specialty}</td>
                    <td className="p-3">{v.city}</td>
                    <td className="p-3 font-mono">{v.phone}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        v.status === "مقبول"
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                          : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                      }`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      {v.status !== "مقبول" && (
                        <button
                          onClick={() => handleApproveVolunteer(v.id)}
                          className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-bold text-[11px] hover:bg-emerald-700"
                        >
                          قَبُول الطلب
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
