import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Search,
  BookOpen,
  GraduationCap,
  Video,
  FileText,
  User,
  X,
} from "lucide-react";

/**
 * Sidebar
 * - Fixed on desktop
 * - Slides in/out on mobile
 */
const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedId, setSelectedId] = useState(null);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { id: "college-finder", label: "College Finder", icon: Search, path: "/college-finder" },
    { id: "assets", label: "Assets", icon: BookOpen, path: "/assets" },
    { id: "courses", label: "Courses", icon: GraduationCap, path: "/courses" },
    { id: "live-sessions", label: "Live Sessions", icon: Video, path: "/live-sessions" },
    { id: "test-papers", label: "Test & Papers", icon: FileText, path: "/test-papers" },
  ];

  const handleNavigation = (path, id) => {
    setSelectedId(id);
    navigate(path);
    if (onClose) onClose(); // close sidebar on mobile after navigation
  };

  return (
    <>
      {/* Backdrop for mobile */}
      <div
        className={`fixed inset-0 bg-black/30 z-30 md:hidden transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Sidebar panel */}
      <aside
        className={`fixed md:static top-0 left-0 h-full w-64 bg-white shadow-lg border-r border-gray-200 z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Close button (mobile only) */}
        <div className="flex items-center justify-between p-4 md:hidden border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
          <button
            onClick={onClose}
            className="p-2 rounded hover:bg-gray-100"
            aria-label="Close menu"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100%-90px)] md:h-auto">
          {menuItems.map((item) => {
            const isRouteActive =
              location.pathname === item.path ||
              location.pathname.startsWith(item.path + "/");
            const isActive = isRouteActive || selectedId === item.id;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.path, item.id)}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                  isActive
                    ? "bg-purple-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                data-id={`sidebar-${item.id}`}
              >
                <Icon className="w-5 h-5 mr-3" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User profile */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center p-3 bg-gray-50 rounded-lg">
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center mr-3">
              <User className="w-5 h-5 text-gray-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p
                className="text-sm font-medium text-gray-900 truncate"
                data-id="user-name"
              >
                Olivia Rhye
              </p>
              <p
                className="text-xs text-gray-500 truncate"
                data-id="user-email"
              >
                olivia@untitledui.com
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
