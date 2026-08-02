import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { BottomNav } from "./components/BottomNav";
import { DrawerMenu } from "./components/DrawerMenu";
import { SearchModal } from "./components/SearchModal";
import { AIAssistantModal } from "./components/AIAssistantModal";
import { OnboardingModal } from "./components/OnboardingModal";
import { Footer } from "./components/Footer";

// Import Views
import { HomeView } from "./views/HomeView";
import { AboutView } from "./views/AboutView";
import { StrategicTracksView } from "./views/StrategicTracksView";
import { ProjectsView } from "./views/ProjectsView";
import { LibraryView } from "./views/LibraryView";
import { NewsEventsView } from "./views/NewsEventsView";
import { VolunteerProgramView } from "./views/VolunteerProgramView";
import { PartnersView } from "./views/PartnersView";
import { TeamView } from "./views/TeamView";
import { ContactFAQView } from "./views/ContactFAQView";
import { PoliciesView } from "./views/PoliciesView";
import { SettingsView } from "./views/SettingsView";
import { AdminDashboardView } from "./views/AdminDashboardView";

import { UserRole } from "./types";

export function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<UserRole>("guest");

  // Modal States
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isAIOpen, setIsAIOpen] = useState<boolean>(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);

  // Sync Dark Mode with document HTML tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200 selection:bg-blue-500 selection:text-white flex flex-col justify-between">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        userRole={userRole}
        setUserRole={setUserRole}
        openSearch={() => setIsSearchOpen(true)}
        openAIAssistant={() => setIsAIOpen(true)}
        openDrawer={() => setIsDrawerOpen(true)}
      />

      {/* Main Container Views */}
      <main className="flex-1">
        {activeTab === "home" && (
          <HomeView setActiveTab={setActiveTab} openAIAssistant={() => setIsAIOpen(true)} />
        )}
        {activeTab === "about" && (
          <AboutView setActiveTab={setActiveTab} />
        )}
        {activeTab === "tracks" && (
          <StrategicTracksView setActiveTab={setActiveTab} />
        )}
        {activeTab === "projects" && (
          <ProjectsView userRole={userRole} />
        )}
        {activeTab === "library" && (
          <LibraryView userRole={userRole} />
        )}
        {activeTab === "news" && (
          <NewsEventsView />
        )}
        {activeTab === "volunteer" && (
          <VolunteerProgramView />
        )}
        {activeTab === "partners" && (
          <PartnersView setActiveTab={setActiveTab} />
        )}
        {activeTab === "team" && (
          <TeamView />
        )}
        {(activeTab === "contact" || activeTab === "faq") && (
          <ContactFAQView />
        )}
        {activeTab === "policies" && (
          <PoliciesView />
        )}
        {activeTab === "settings" && (
          <SettingsView
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            userRole={userRole}
            setUserRole={setUserRole}
          />
        )}
        {activeTab === "admin" && (
          <AdminDashboardView />
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Mobile Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        setIsDrawerOpen={setIsDrawerOpen}
      />

      {/* Global Modals & Drawers */}
      <DrawerMenu
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openOnboarding={() => setIsOnboardingOpen(true)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        setActiveTab={setActiveTab}
      />

      <AIAssistantModal
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        setActiveTab={setActiveTab}
      />

      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        setActiveTab={setActiveTab}
      />
    </div>
  );
}

export default App;
