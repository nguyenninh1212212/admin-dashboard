import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Music2,
  Library,
  CreditCard,
  Settings,
} from "lucide-react";
import { useAuth } from "../useHook/useAuth";

const menuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
    roleActive: ["staff", "admin"],
  },
  {
    id: "users",
    label: "Quản lý người dùng",
    icon: Users,
    path: "/users",
    roleActive: ["admin"],
  },
  {
    id: "artists",
    label: "Quản lý ca sĩ",
    icon: Music2,
    path: "/artists",
    roleActive: ["staff", "admin"],
  },
  {
    id: "songs",
    label: "Quản lý ca khúc",
    icon: Library,
    path: "/songs",
    roleActive: ["staff", "admin"],
  },
  {
    id: "payments",
    label: "Quản lý hóa đơn",
    icon: CreditCard,
    path: "/payments",
    roleActive: ["staff", "admin"],
  },
];

export function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0F1829] border-r border-gray-800/50 flex flex-col">
      <div className="p-6 border-b border-gray-800/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
            <Music2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-white">MusicAdmin</h1>
            <p className="text-xs text-gray-400">Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {menuItems
          .filter((item) =>
            item.roleActive.some((role) => user?.user.roles?.includes(role))
          )
          .map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.id}
                to={item.path}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-teal-500/10 text-teal-400 border border-teal-500/20"
                    : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
      </nav>
    </aside>
  );
}
