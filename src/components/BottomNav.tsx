import React from "react";
import { Home, FolderKanban, BookOpen, Newspaper, Menu } from "lucide-react";

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  setIsDrawerOpen: (val: boolean) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  setIsDrawerOpen,
}) => {
  const items = [
    { id: "home", label: "الرئيسية", icon: Home },
    { id: "projects", label: "المشاريع", icon: FolderKanban },
    { id: "library", label: "المكتبة", icon: BookOpen },
    { id: "news", label: "الأخبار", icon: Newspaper },
    { id: "more", label: "المزيد", icon: Menu, isMore: true },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 shadow-lg px-2 py-1.5">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.isMore) {
                  setIsDrawerOpen(true);
                } else {
                  setActiveTab(item.id);
                }
              }}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
                isActive && !item.isMore
                  ? "text-blue-600 dark:text-blue-400 font-bold"
                  : "text-slate-600 dark:text-slate-400 font-medium hover:text-blue-600"
              }`}
            >
              <div className={`p-1 rounded-xl ${isActive && !item.isMore ? "bg-blue-50 dark:bg-blue-950/60" : ""}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[11px] mt-0.5">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
