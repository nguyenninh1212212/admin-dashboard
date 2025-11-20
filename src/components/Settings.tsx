import { Save, User, Bell, Lock, Palette } from 'lucide-react';

export function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl mb-2">Settings</h1>
        <p className="text-gray-400">Manage your admin dashboard preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white">Profile Settings</h3>
              <p className="text-gray-400 text-sm">Update your personal information</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Full Name</label>
              <input
                type="text"
                defaultValue="Sarah Johnson"
                className="w-full px-4 py-3 rounded-xl bg-[#0B1220] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Email Address</label>
              <input
                type="email"
                defaultValue="sarah.j@admin.com"
                className="w-full px-4 py-3 rounded-xl bg-[#0B1220] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Role</label>
              <input
                type="text"
                defaultValue="Administrator"
                disabled
                className="w-full px-4 py-3 rounded-xl bg-[#0B1220] border border-gray-800/50 text-gray-500"
              />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white">Notification Settings</h3>
              <p className="text-gray-400 text-sm">Manage your notification preferences</p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { label: 'New User Registrations', checked: true },
              { label: 'New Artist Verifications', checked: true },
              { label: 'Payment Notifications', checked: true },
              { label: 'System Updates', checked: false },
              { label: 'Weekly Reports', checked: true },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-[#0B1220] border border-gray-800/30">
                <span className="text-white">{item.label}</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={item.checked} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white">Security Settings</h3>
              <p className="text-gray-400 text-sm">Update your password and security options</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Current Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-[#0B1220] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-[#0B1220] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Confirm New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-[#0B1220] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
              />
            </div>
            <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
              <p className="text-yellow-400 text-sm">Two-factor authentication is currently disabled</p>
              <button className="mt-2 text-teal-400 text-sm hover:underline">Enable 2FA</button>
            </div>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white">Appearance Settings</h3>
              <p className="text-gray-400 text-sm">Customize your dashboard appearance</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Theme</label>
              <select className="w-full px-4 py-3 rounded-xl bg-[#0B1220] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors">
                <option>Dark Mode (Current)</option>
                <option>Light Mode</option>
                <option>Auto</option>
              </select>
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Accent Color</label>
              <div className="grid grid-cols-5 gap-3">
                {['teal', 'blue', 'purple', 'pink', 'green'].map((color) => (
                  <button
                    key={color}
                    className={`h-12 rounded-xl bg-${color}-500 hover:scale-105 transition-transform ${color === 'teal' ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0F1829]' : ''}`}
                  ></button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Sidebar Position</label>
              <select className="w-full px-4 py-3 rounded-xl bg-[#0B1220] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors">
                <option>Left (Current)</option>
                <option>Right</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white transition-colors">
          <Save className="w-5 h-5" />
          Save Changes
        </button>
      </div>
    </div>
  );
}
