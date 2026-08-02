import React from "react";
import {
  Search,
  Moon,
  Sun,
  Menu,
  Sparkles,
  Heart,
  ShieldCheck,
  UserCheck,
  ChevronDown
} from "lucide-react";
import { UserRole } from "../types";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  setIsSearchOpen: (val: boolean) => void;
  setIsAIAssistantOpen: (val: boolean) => void;
  setIsDrawerOpen: (val: boolean) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  setIsSearchOpen,
  setIsAIAssistantOpen,
  setIsDrawerOpen,
  userRole,
  setUserRole,
}) => {
  const [roleMenuOpen, setRoleMenuOpen] = React.useState(false);

  const roleLabels: Record<UserRole, string> = {
    guest: "زائر المنصة",
    volunteer: "متطوع سند",
    editor: "محرر محتوى",
    content_manager: "مدير المعرفة",
    project_manager: "مدير مشروع",
    admin: "مدير النظام",
    super_admin: "مشرف عام المبادرة",
    case_manager: "مدير حالات الأيتام"
  };

  const navItems = [
    { id: "home", label: "الرئيسية" },
    { id: "about", label: "عن المبادرة" },
    { id: "tracks", label: "المسارات" },
    { id: "projects", label: "المشاريع" },
    { id: "library", label: "المكتبة الرقمية" },
    { id: "news", label: "الأخبار" },
    { id: "volunteer", label: "التطوع" },
    { id: "partners", label: "الشركاء" },
    { id: "faq", label: "الأسئلة الشائعة" },
    { id: "admin", label: "لوحة التحكم" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-200 shadow-sm">
      {/* Top Notification / Emergency Helpline Bar */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500 text-white px-2 py-0.5 rounded-full text-[10px] font-bold animate-pulse">
              مباشر
            </span>
            <span className="truncate">
              المكتبة الرقمية الوطنية لرعاية الأيتام متاحة الآن للتصفح والتحميل المباشر
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-[11px] text-blue-200">
            <span>خط مساندة الأيتام المجاني: 800-124-7777</span>
            <span>•</span>
            <button
              onClick={() => setActiveTab("contact")}
              className="hover:underline hover:text-white"
            >
              تواصل معنا
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("home")}>
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-700 via-indigo-600 to-emerald-500 p-0.5 shadow-lg shadow-blue-500/20">
              <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[14px] flex items-center justify-center">
                <Heart className="w-7 h-7 text-blue-600 dark:text-blue-400 fill-blue-600/10" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white font-serif">
                  مبادرة <span className="text-blue-600 dark:text-blue-400">سَنَد</span>
                </span>
                <span className="hidden md:inline-block px-2 py-0.5 text-[10px] font-semibold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 rounded-md">
                  منصة رقمية
                </span>
              </div>
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 -mt-0.5">
                سَنَدٌ لِكُلِّ يَتِيمٍ
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 shadow-sm"
                      : "text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Tools */}
          <div className="flex items-center gap-2">
            {/* Global Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="البحث الشامل"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* AI Assistant Button */}
            <button
              onClick={() => setIsAIAssistantOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700 text-xs font-bold shadow-md shadow-indigo-500/20 transition-all transform active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span className="hidden sm:inline">مساعد سند الذكي</span>
            </button>

            {/* User Role Switcher Dropdown */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700/80 transition-colors"
              >
                <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>{roleLabels[userRole]}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {roleMenuOpen && (
                <div className="absolute left-0 mt-2 w-52 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 border-b border-slate-100 dark:border-slate-700/50">
                    تبديل الصلاحية (معاينة النظام)
                  </div>
                  {(Object.keys(roleLabels) as UserRole[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        setUserRole(r);
                        setRoleMenuOpen(false);
                      }}
                      className={`w-full text-right px-3 py-2 text-xs font-semibold flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-700/60 ${
                        userRole === r
                          ? "text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/30"
                          : "text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      <span>{roleLabels[r]}</span>
                      {userRole === r && <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={darkMode ? "الوضع النهاري" : "الوضع الليلي"}
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Mobile / Drawer Menu Opener */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="p-2.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors xl:hidden"
              title="القائمة الشاملة"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
