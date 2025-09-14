import React from "react";
import { Search, Bell, Printer, User, Menu } from "lucide-react";

/**
 * Header
 * - Shows logo, search bar, and actions
 * - Hamburger menu on small screens toggles the sidebar
 */
const Header = ({ onToggleSidebar }) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm px-4 sm:px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left: Logo + Hamburger */}
        <div className="flex items-center space-x-3">
          {/* Hamburger (mobile only) */}
          <button
            className="block md:hidden p-2 rounded-md hover:bg-gray-100"
            onClick={onToggleSidebar}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </button>

          {/* Logo */}
          <h1 className="text-xl font-bold text-gray-900" data-id="header-logo">
            FOREIGN JAO
          </h1>
        </div>

        {/* Center: Search (hidden on small screens) */}
        <div className="hidden md:block flex-1 max-w-lg mx-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-id="header-search"
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <button
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            data-id="notification-button"
          >
            <Bell className="w-5 h-5" />
          </button>

          <button
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            data-id="print-button"
          >
            <Printer className="w-5 h-5" />
          </button>

          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-gray-600" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
