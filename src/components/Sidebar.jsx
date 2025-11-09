import { useState } from "react";
import { Calendar, Brain, Clock, Folder, Info, Mail, LogOut, User, Sparkles, Database } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ onSelect, user }) {
  const [active, setActive] = useState("Doppelganger");
  const { logout } = useAuth();

  const menus = [
    { name: "Scheduler", icon: <Calendar size={22} /> },
    { name: "Study With Me", icon: <Clock size={22} /> },
    { name: "Doppelganger", icon: <Brain size={22} /> },
    { name: "ML Recommendations", icon: <Sparkles size={22} /> },
    { name: "ML Training", icon: <Database size={22} /> },
    { name: "Previous Activity", icon: <Folder size={22} /> },
    { name: "About", icon: <Info size={22} /> },
    { name: "Contact Us", icon: <Mail size={22} /> },
  ];

  const handleMenuClick = (menuName) => {
    setActive(menuName);
    onSelect(menuName);
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      logout();
    }
  };

  return (
    <div className="h-screen w-64 bg-gray-900 text-white p-6 flex flex-col justify-between">
      <div>
        <h1 className="text-2xl font-bold mb-10 text-purple-400 tracking-wide">
          Digital Doppelgänger
        </h1>

        {/* User Avatar Info */}
        {user && (
          <div className="mb-6 p-3 bg-gray-800 rounded-lg border border-purple-500">
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: user.avatar?.color || "#8b5cf6" }}
              >
                {user.avatar?.nickname?.charAt(0).toUpperCase() || "U"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-purple-300 truncate">
                  {user.avatar?.nickname || "User"}
                </div>
                <div className="text-xs text-gray-400 truncate">
                  {user.email}
                </div>
              </div>
            </div>
          </div>
        )}

        <ul>
          {menus.map((item) => (
            <li
              key={item.name}
              className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg mb-3 transition-all duration-200 ${
                active === item.name
                  ? "bg-purple-600 text-white"
                  : "hover:bg-gray-700 text-gray-300"
              }`}
              onClick={() => handleMenuClick(item.name)}
            >
              {item.icon}
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 p-2 rounded-lg mb-3 hover:bg-gray-700 text-gray-300 transition-all duration-200"
        >
          <LogOut size={22} />
          <span>Logout</span>
        </button>

        <div className="text-sm text-gray-500 text-center">
          © 2025 Digital Doppelgänger
        </div>
      </div>
    </div>
  );
}
