import { Search, Bell, User } from "lucide-react";
import { useState } from "react";
import WindowModal from "./WindowModal";
import { AuthContext, useAuth } from "../useHook/useAuth";

export function Header() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-10 bg-[#0B1220]/80 backdrop-blur-xl border-b border-gray-800/50">
      <div className="flex items-center justify-between px-8 py-4">
        <div className="flex-1 max-w-xl">
          <div className="relative"></div>
        </div>

        <div className="flex items-center gap-4 ml-6">
          <div
            className="flex items-center gap-3 pl-4 border-l border-gray-800/50 cursor-pointer"
            onClick={() => setOpen(true)}
          >
            <div className="text-right">
              <p className="text-white text-sm">{user?.user.email}</p>
              <p className="text-xs text-gray-400">Admin</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center ">
              <User className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>
      <WindowModal
        open={open}
        onClose={() => setOpen(!open)}
        title="Bạn có chắc muốn đăng xuất?"
      >
        <button
          onClick={logout}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors p-4 w-full
                 "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"
            />
          </svg>
          Đăng xuất
        </button>
      </WindowModal>
    </header>
  );
}
