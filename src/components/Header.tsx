import { Search, Bell, User } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-10 bg-[#0B1220]/80 backdrop-blur-xl border-b border-gray-800/50">
      <div className="flex items-center justify-between px-8 py-4">
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search anything..."
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white placeholder-gray-400 focus:outline-none focus:border-teal-500/50 transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 ml-6">
          <button className="relative p-3 rounded-xl bg-[#0F1829] border border-gray-800/50 hover:border-teal-500/50 transition-colors">
            <Bell className="w-5 h-5 text-gray-400" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-teal-400 rounded-full"></span>
          </button>

          <div className="flex items-center gap-3 pl-4 border-l border-gray-800/50">
            <div className="text-right">
              <p className="text-white text-sm">Sarah Johnson</p>
              <p className="text-xs text-gray-400">Admin</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
