import React, { useState } from "react";
import { SlidersHorizontal, Moon, Sun, Bell, UserCheck, Volume2, RotateCcw, CheckCircle2 } from "lucide-react";
import { UserRole } from "../types";

interface SettingsViewProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  darkMode,
  setDarkMode,
  userRole,
  setUserRole,
}) => {
  const [notifications, setNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [fontSize, setFontSize] = useState<"standard" | "large">("standard");
  const [resetSuccess, setResetSuccess] = useState(false);

  const roles = [
    { id: "guest", label: "زائر / متصفح", desc: "تصفح المشاريع والمكتبة الرقمية والأخبار" },
    { id: "manager", label: "مدير محتوى إنساني", desc: "إضافة وتعديل المشاريع والمكتبة الرقمية" },
    { id: "admin", label: "مسؤول إداري الشامل", desc: "صلاحيات كاملة للتحكم في المنصة والمستخدمين" }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-8 animate-in fade-in duration-300">
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold">
          <SlidersHorizontal className="w-4 h-4 text-blue-600" />
          <span>إعدادات وتخصيص المنصة</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-serif">
          تخصيص المظهر وتجربة الاستخدام
        </h1>
      </div>

      <div className="space-y-6">
        {/* Role Switcher */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white font-serif flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-blue-600" />
            <span>نوع الحساب والصلاحيات الإدارية</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {roles.map((r) => (
              <div
                key={r.id}
                onClick={() => setUserRole(r.id as UserRole)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                  userRole === r.id
                    ? "bg-blue-50 dark:bg-blue-950/60 border-blue-600 shadow-sm"
                    : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-blue-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white">{r.label}</h3>
                  {userRole === r.id && <CheckCircle2 className="w-4 h-4 text-blue-600" />}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Appearance & Sound */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white font-serif">إعدادات المظهر والإنتاجية</h2>

          {/* Dark Mode */}
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              {darkMode ? <Moon className="w-5 h-5 text-blue-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">الوضع الداكن (Dark Mode)</h3>
                <p className="text-[11px] text-slate-400">تغيير الثيم لحماية العين في الأوقات الليلة</p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${darkMode ? "bg-blue-600" : "bg-slate-300"}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${darkMode ? "transform translate-x-[-24px]" : ""}`} />
            </button>
          </div>

          {/* Push Notifications */}
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-emerald-500" />
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">إشعارات الفعاليات والمشاريع</h3>
                <p className="text-[11px] text-slate-400">استلام تنبيهات عند إضافة مستندات أو مشاريع جديدة</p>
              </div>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${notifications ? "bg-emerald-600" : "bg-slate-300"}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notifications ? "transform translate-x-[-24px]" : ""}`} />
            </button>
          </div>

          {/* Sound Effects */}
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-purple-500" />
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">التأثيرات الصوتية التفاعلية</h3>
                <p className="text-[11px] text-slate-400">تغيم ونغمات التأكيد عند إجراء العمليات</p>
              </div>
            </div>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${soundEnabled ? "bg-purple-600" : "bg-slate-300"}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${soundEnabled ? "transform translate-x-[-24px]" : ""}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
