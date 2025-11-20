import { useState } from 'react';
import { Search, Filter, Eye, Edit, Ban, CheckCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Badge } from './ui/badge';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'USER' | 'ARTIST' | 'ADMIN';
  subscription: 'Free' | 'Basic' | 'Premium';
  wallet: string;
  status: 'active' | 'blocked';
  joinDate: string;
}

const mockUsers: User[] = [
  { id: 'U001', name: 'Alex Morrison', email: 'alex.m@email.com', role: 'USER', subscription: 'Premium', wallet: '0x742d...5f3a', status: 'active', joinDate: '2024-01-15' },
  { id: 'U002', name: 'Luna Wave', email: 'luna@wave.com', role: 'ARTIST', subscription: 'Premium', wallet: '0x8b3c...2e1d', status: 'active', joinDate: '2024-02-20' },
  { id: 'U003', name: 'Mike Chen', email: 'mike.c@email.com', role: 'USER', subscription: 'Basic', wallet: '0x4f1a...9c7b', status: 'active', joinDate: '2024-03-10' },
  { id: 'U004', name: 'Sarah Johnson', email: 'sarah.j@admin.com', role: 'ADMIN', subscription: 'Premium', wallet: '0x6d2e...4a8f', status: 'active', joinDate: '2023-12-01' },
  { id: 'U005', name: 'David Park', email: 'david.p@email.com', role: 'USER', subscription: 'Free', wallet: '0x9a5b...7d3c', status: 'active', joinDate: '2024-04-05' },
  { id: 'U006', name: 'Emma Wilson', email: 'emma.w@email.com', role: 'USER', subscription: 'Basic', wallet: '0x3c8f...1e9a', status: 'blocked', joinDate: '2024-02-28' },
  { id: 'U007', name: 'Neon Pulse', email: 'neon@pulse.com', role: 'ARTIST', subscription: 'Premium', wallet: '0x7e4d...6b2f', status: 'active', joinDate: '2024-01-08' },
  { id: 'U008', name: 'James Taylor', email: 'james.t@email.com', role: 'USER', subscription: 'Free', wallet: '0x2b9c...5a4e', status: 'active', joinDate: '2024-05-12' },
];

export function UsersManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [subscriptionFilter, setSubscriptionFilter] = useState<string>('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showDialog, setShowDialog] = useState(false);

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesSubscription = subscriptionFilter === 'all' || user.subscription === subscriptionFilter;
    return matchesSearch && matchesRole && matchesSubscription;
  });

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'ARTIST': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default: return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    }
  };

  const getSubscriptionBadgeColor = (subscription: string) => {
    switch (subscription) {
      case 'Premium': return 'bg-teal-500/10 text-teal-400 border-teal-500/20';
      case 'Basic': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const handleViewDetails = (user: User) => {
    setSelectedUser(user);
    setShowDialog(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl mb-2">Users Management</h1>
          <p className="text-gray-400">Manage all registered users and their permissions</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white placeholder-gray-400 focus:outline-none focus:border-teal-500/50 transition-colors"
          />
        </div>
        
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
        >
          <option value="all">All Roles</option>
          <option value="USER">User</option>
          <option value="ARTIST">Artist</option>
          <option value="ADMIN">Admin</option>
        </select>

        <select
          value={subscriptionFilter}
          onChange={(e) => setSubscriptionFilter(e.target.value)}
          className="px-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
        >
          <option value="all">All Subscriptions</option>
          <option value="Free">Free</option>
          <option value="Basic">Basic</option>
          <option value="Premium">Premium</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800/50">
                <th className="text-left px-6 py-4 text-gray-400 text-sm">ID</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Name</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Email</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Role</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Subscription</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Wallet Address</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Status</th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-gray-800/30 hover:bg-[#0B1220] transition-colors">
                  <td className="px-6 py-4 text-gray-300">{user.id}</td>
                  <td className="px-6 py-4 text-white">{user.name}</td>
                  <td className="px-6 py-4 text-gray-400">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs ${getRoleBadgeColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs ${getSubscriptionBadgeColor(user.subscription)}`}>
                      {user.subscription}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400 font-mono text-sm">{user.wallet}</td>
                  <td className="px-6 py-4">
                    {user.status === 'active' ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg border bg-green-500/10 text-green-400 border-green-500/20 text-xs">
                        <CheckCircle className="w-3 h-3" />
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg border bg-red-500/10 text-red-400 border-red-500/20 text-xs">
                        <Ban className="w-3 h-3" />
                        Blocked
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleViewDetails(user)}
                        className="p-2 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 hover:bg-teal-500/20 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors">
                        <Ban className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Details Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="bg-[#0F1829] border border-gray-800/50 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">ID</p>
                  <p className="text-white">{selectedUser.id}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Name</p>
                  <p className="text-white">{selectedUser.name}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Email</p>
                  <p className="text-white">{selectedUser.email}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Role</p>
                  <span className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs ${getRoleBadgeColor(selectedUser.role)}`}>
                    {selectedUser.role}
                  </span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Subscription</p>
                  <span className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs ${getSubscriptionBadgeColor(selectedUser.subscription)}`}>
                    {selectedUser.subscription}
                  </span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Join Date</p>
                  <p className="text-white">{selectedUser.joinDate}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-gray-400 text-sm mb-1">Wallet Address</p>
                  <p className="text-white font-mono">{selectedUser.wallet}</p>
                </div>
              </div>

              <div>
                <h4 className="text-white mb-3">Recent Activity</h4>
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-[#0B1220] border border-gray-800/30">
                    <p className="text-white text-sm">Subscribed to Premium plan</p>
                    <p className="text-gray-400 text-xs mt-1">2 days ago</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0B1220] border border-gray-800/30">
                    <p className="text-white text-sm">Added 5 songs to library</p>
                    <p className="text-gray-400 text-xs mt-1">1 week ago</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
