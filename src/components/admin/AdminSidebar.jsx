import { useState } from "react";
import { NavLink } from "react-router-dom";
import iconExpand from "../../assets/icon-expand.svg";
import iconCollapse from "../../assets/icon-collapse.svg";
import { LayoutDashboard, BookOpen, FileText, Settings } from "lucide-react";

export default function AdminSidebar() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <aside
      className={`relative h-screen 
      bg-white dark:bg-gray-900 
      shadow-sm dark:shadow-none 
      flex flex-col 
      transition-all duration-300 
      border-r border-gray-200 dark:border-gray-700
      ${isExpanded ? "w-56" : "w-20"}`}
    >
      {/* Logo & Expand Button */}
      <div
        className={`flex items-center ${
          isExpanded ? "justify-between px-4" : "justify-center"
        } py-4 transition-all`}
      >
        <div className="flex items-center space-x-2">
          <div className="bg-[#4B6BFB] text-white font-semibold rounded-full w-10 h-10 flex items-center justify-center">
            P
          </div>
          {isExpanded && (
            <span className="text-lg font-semibold text-gray-800 dark:text-gray-100 transition-colors">
              PadiPos
            </span>
          )}
        </div>

        {/* Expand / Collapse Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`transition-all duration-300 ${
            isExpanded ? "ml-3" : "absolute left-1/2 -translate-x-1/2 top-17"
          }`}
        >
          <img
            src={isExpanded ? iconCollapse : iconExpand}
            alt="toggle"
            className="w-5 h-5 invert-0 dark:invert transition"
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col mt-8 space-y-6">
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `flex items-center transition-colors duration-200 ${
              isExpanded ? "px-5" : "justify-center"
            } ${
              isActive
                ? "text-[#4B6BFB]"
                : "text-gray-500 dark:text-gray-400 hover:text-[#4B6BFB]"
            }`
          }
        >
          <LayoutDashboard className="w-5 h-5" />
          {isExpanded && <span className="ml-3">Dashboard</span>}
        </NavLink>

        <NavLink
          to="/admin/catalog"
          className={({ isActive }) =>
            `flex items-center transition-colors duration-200 ${
              isExpanded ? "px-5" : "justify-center"
            } ${
              isActive
                ? "text-[#4B6BFB]"
                : "text-gray-500 dark:text-gray-400 hover:text-[#4B6BFB]"
            }`
          }
        >
          <BookOpen className="w-5 h-5" />
          {isExpanded && <span className="ml-3">Catalog</span>}
        </NavLink>

        <NavLink
          to="/admin/reports"
          className={({ isActive }) =>
            `flex items-center transition-colors duration-200 ${
              isExpanded ? "px-5" : "justify-center"
            } ${
              isActive
                ? "text-[#4B6BFB]"
                : "text-gray-500 dark:text-gray-400 hover:text-[#4B6BFB]"
            }`
          }
        >
          <FileText className="w-5 h-5" />
          {isExpanded && <span className="ml-3">Sales Report</span>}
        </NavLink>

        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            `flex items-center transition-colors duration-200 ${
              isExpanded ? "px-5" : "justify-center"
            } ${
              isActive
                ? "text-[#4B6BFB]"
                : "text-gray-500 dark:text-gray-400 hover:text-[#4B6BFB]"
            }`
          }
        >
          <Settings className="w-5 h-5" />
          {isExpanded && <span className="ml-3">Settings</span>}
        </NavLink>
      </nav>

      {/* Footer */}
      <div className="mt-auto mb-4 text-center text-xs text-gray-400 dark:text-gray-500 transition-colors"></div>
    </aside>
  );
}
