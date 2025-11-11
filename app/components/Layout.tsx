"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Home, Book, Calendar, Bell, LogOut, User, TrendingUp, Mail, Menu, X } from "lucide-react";
import { useAuth } from "@/lib/hooks/useAuth";
import { useAuthContext } from "@/lib/context/AuthContext";

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  onNavigate: (page: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activePage, onNavigate }) => {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { logout, loading } = useAuth();
  const { user } = useAuthContext();

  const navItems = [
    { id: "home", label: "Home", icon: <Home size={20} /> },
    { id: "catalog", label: "Skill Catalog", icon: <Book size={20} /> },
    { id: "swaps", label: "My Swaps", icon: <Calendar size={20} /> },
    { id: "messages", label: "Messages", icon: <Mail size={20} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={20} /> },
    { id: "logs", label: "Transaction & Logs", icon: <TrendingUp size={20} /> },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleNavigation = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-slate-900 text-white p-6 fixed h-screen">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-indigo-500 p-2 rounded-xl">
            <div className="w-6 h-6 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <span className="text-xl font-bold">SkillSwap</span>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activePage === item.id
                  ? "bg-indigo-600 text-white"
                  : "text-gray-300 hover:bg-slate-800"
              }`}
            >
              {item.icon}
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="border-t border-slate-800 pt-4 mt-4">
          {user && (
            <div className="px-4 py-2 mb-3 text-sm text-gray-400">
              <p className="font-medium text-white truncate">{user.displayName || "User"}</p>
              <p className="text-xs truncate">{user.email}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            disabled={loading}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-red-900/20 hover:text-red-400 transition-colors disabled:opacity-50"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">{loading ? "Logging out..." : "Logout"}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`lg:hidden fixed top-0 left-0 h-screen w-64 bg-slate-900 text-white p-6 z-50 transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-500 p-2 rounded-xl">
              <div className="w-6 h-6 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <span className="text-xl font-bold">SkillSwap</span>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-gray-300 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activePage === item.id
                  ? "bg-indigo-600 text-white"
                  : "text-gray-300 hover:bg-slate-800"
              }`}
            >
              {item.icon}
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="border-t border-slate-800 pt-4 mt-6">
          {user && (
            <div className="px-4 py-2 mb-3 text-sm text-gray-400">
              <p className="font-medium text-white truncate">{user.displayName || "User"}</p>
              <p className="text-xs truncate">{user.email}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            disabled={loading}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-red-900/20 hover:text-red-400 transition-colors disabled:opacity-50"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">{loading ? "Logging out..." : "Logout"}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 pb-20 lg:pb-8">
        <div className="bg-white border-b border-gray-200 px-4 lg:px-8 py-4 sticky top-0 z-30">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-3">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden text-gray-700 hover:text-indigo-600 transition-colors"
              >
                <Menu size={24} />
              </button>

              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="bg-indigo-500 p-2 rounded-xl">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                      <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
                <span className="text-lg font-bold text-gray-900">SkillSwap</span>
              </div>
            </div>

            <button 
              onClick={() => onNavigate('profile')}
              className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center hover:bg-indigo-200 transition-colors"
            >
              {user?.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt="Profile" 
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <User size={20} className="text-indigo-600" />
              )}
            </button>
          </div>
        </div>

        <div className="p-4 lg:p-8 max-w-7xl mx-auto">{children}</div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-1 py-2 z-30 shadow-lg">
        <div className="flex justify-around items-center max-w-lg mx-auto">
          {navItems.slice(0, 5).map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1 px-2 py-2 rounded-lg transition-colors min-w-0 flex-1 ${
                activePage === item.id ? "text-indigo-600 bg-indigo-50" : "text-gray-400"
              }`}
            >
              <div className="flex-shrink-0">
                {item.icon}
              </div>
              <span className="text-xs font-medium truncate max-w-full">
                {item.id === "logs"
                  ? "Logs"
                  : item.id === "messages"
                  ? "Chat"
                  : item.id === "catalog"
                  ? "Catalog"
                  : item.id === "notifications"
                  ? "Alerts"
                  : item.label.split(" ")[0]}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Layout;