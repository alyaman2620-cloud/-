import React from "react";
import {
  X,
  Home,
  Info,
  Layers,
  FolderKanban,
  BookOpen,
  Newspaper,
  Handshake,
  Users,
  UserCheck,
  HelpCircle,
  Mail,
  SlidersHorizontal,
  ShieldAlert,
  Compass,
  LayoutDashboard,
  Heart,
  ExternalLink
} from "lucide-react";

interface DrawerMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openOnboarding: () => void;
}

export const DrawerMenu: React.FC<DrawerMenuProps> = ({
  isOpen,
  onClose,
  activeTab,
  setActiveTab,
  openOnboarding,
}) => {
  if (!isOpen) return null;

  const menuItems = [
    { id: "home", label: "الرئيسية", icon: Home },
    { id: "about", label: "عن المبادرة", icon: Info },
    { id: "tracks", label: "المسارات الاستراتيجية", icon: Layers },
    { id: "projects", label: "المشاريع التنموية", icon: FolderKanban },
    { id: "library", label: "المكتبة الرقمية", icon: BookOpen },
    { id: "news", label: "الأخبار والفعاليات", icon: Newspaper },
    { id: "partners", label: "الشركاء والداعمين", icon: Handshake },
    { id: "volunteer", label: "برنامج التطوع", icon: Users },
    { id: "team", label: "فريق العمل", icon: UserCheck },
    { id: "faq", label: "الأسئلة الشائعة", icon: HelpCircle },
    { id: "contact", label: "تواصل معنا", icon: Mail },
    { id: "admin", label: "لوحة التحكم والإدارة", icon: LayoutDashboard },
    { id: "settings", label: "الإعدادات", icon: SlidersHorizontal },
    { id: "policies", label: "السياسات وشروط الاستخدام", icon: ShieldAlert },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="fixed inset-0"
        onClick={onClose}
      />
      <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col z-10 overflow-hidden border-r border-slate-200 dark:border-slate-800">
        {/* Drawer Header */}
        <div className="p-5 bg-gradient-to-l from-blue-900 via-indigo-900 to-blue-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
              <Heart className="w-6 h-6 text-emerald-400 fill-emerald-400/20" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-serif">مبادرة سند</h3>
              <p className="text-xs text-blue-200 font-semibold">سند لكل يتيم</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Tour Banner */}
        <div className="p-3 bg-blue-50 dark:bg-blue-950/40 border-b border-blue-100 dark:border-blue-900/50 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-800 dark:text-blue-300">
            <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>جديد بالمنصة؟ استكشف المبادرة</span>
          </div>
          <button
            onClick={() => {
              onClose();
              openOnboarding();
            }}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <span>الجولة التعريفية</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        {/* Drawer Links */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                    : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-blue-600 dark:text-blue-400"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-center">
          <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
            مبادرة سند الإنسانية - جميع الحقوق محفوظة © 2026
          </p>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
            المنصة الرقمية الموحدة لرعاية وتمكين الأيتام
          </p>
        </div>
      </div>
    </div>
  );
};
