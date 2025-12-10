import { useState } from "react";
import {
  Search,
  Filter,
  Eye,
  Edit,
  Ban,
  CheckCircle,
  Ticket,
  Check,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { useData, usePostData } from "../useHook/useData";
import userApi from "../api/auth";
import { formatDate } from "../util/help";
import AppDialog from "./WindowModal";
import CreateAccountDialog from "./CreateAccountDialog";
import admin from "../api/admin";
import { useQueryClient } from "@tanstack/react-query";

interface User {
  id: string;
  name: string;
  email: string;
  roles: {
    name: string;
  }[];
  subscriptions: {
    plan: {
      name: string;
    };
    status: string;
  }[];
  wallet: string;
  status: "active" | "blocked";
  createdAt: string;
}

export function UsersManagement() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [subscriptionFilter, setSubscriptionFilter] = useState<string>("all");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const { data, isLoading } = useData({
    api: async () => userApi.getAllUsers(),
    queryKey: "users",
  });

  const users = data?.data || [];
  const queryClient = useQueryClient();

  const mutate = usePostData<{ isBan: boolean; id: string }>({
    api: async ({ isBan, id }) =>
      await admin.ban({ ban: "ban-user", isBan: !isBan, id }),

    queryKey: "ban-user",

    onSuccess: () => {
      alert("Success");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },

    onError: () => {
      alert("Failed");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const filteredUsers = users.filter((user: any) => {
    const matchesSearch =
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole =
      roleFilter === "all" ||
      user.roles.some((role: any) => role.name === roleFilter);
    const matchesSubscription =
      subscriptionFilter === "all" ||
      user.subscriptions.length == 0 ||
      user.subscriptions.some(
        (sub: any) => sub.plan.name === subscriptionFilter
      );
    return matchesSearch && matchesRole && matchesSubscription;
  });

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      case "artist":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20";
      case "staff":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
      default:
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    }
  };

  const getSubscriptionBadgeColor = (subscription: string) => {
    switch (subscription) {
      case "Premium":
        return "bg-teal-500/10 text-teal-400 border-teal-500/20";
      case "Basic":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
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
          <h1 className="text-white text-2xl mb-2">Quản lý người dùng</h1>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-4 bg-red-500 text-white"
        >
          Tạo tài khoản
        </button>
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
          <option value="all">Tất cả các quyền</option>
          <option value="user">user</option>
          <option value="artist">artist</option>
          <option value="admin">admin</option>
        </select>

        <select
          value={subscriptionFilter}
          onChange={(e) => setSubscriptionFilter(e.target.value)}
          className="px-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
        >
          <option value="all">Tất cả các gói đăng ký</option>
          <option value="">Free</option>
          <option value="ARTIST">Artist</option>
          <option value="PREMIUM">Premium</option>
          <option value="VIP">Vip</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800/50">
                <th className="text-left px-6 py-4 text-gray-400 text-sm">
                  ID
                </th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">
                  Name
                </th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">
                  Email
                </th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">
                  Role
                </th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">
                  Subscription
                </th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">
                  Status
                </th>
                <th className="text-left px-6 py-4 text-gray-400 text-sm">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user: any) => (
                <tr
                  key={user.id}
                  className="border-b border-gray-800/30 hover:bg-[#0B1220] transition-colors"
                >
                  <td className="px-6 py-4 text-gray-300">{user.id}</td>
                  <td className="px-6 py-4 text-white">{user.name}</td>
                  <td className="px-6 py-4 text-gray-400">{user.email}</td>
                  <td className="px-6 py-4">
                    {user.roles &&
                      user.roles.map((role: any) => {
                        return (
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs ${getRoleBadgeColor(
                              role.name
                            )}`}
                          >
                            {role.name}
                          </span>
                        );
                      })}
                  </td>
                  <td className="px-6 py-4 flex-wrap gap-2">
                    {user.subscriptions &&
                      user.subscriptions.map((sub: any) => {
                        return (
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs ${getSubscriptionBadgeColor(
                              sub.plan.name
                            )}`}
                          >
                            {sub.plan.name}
                          </span>
                        );
                      })}
                  </td>

                  <td className="px-6 py-4 cursor-pointer">
                    {!user.isBan ? (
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

                      <button
                        onClick={() =>
                          mutate.mutateAsync({ isBan: user.isBan, id: user.id })
                        }
                        className={`p-2 rounded-lg  cursor-pointer hover:${
                          !user.isBan
                            ? "bg-red-500/20 bg-red-500/10 border border-red-500/20 text-red-400"
                            : "bg-green-500/20 bg-green-500/10 border border-green-500/20 text-green-400"
                        } transition-colors`}
                      >
                        {!user.isBan ? (
                          <Ban className="w-4 h-4" />
                        ) : (
                          <Check className="w-4 h-4" />
                        )}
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
                  {selectedUser.roles &&
                    selectedUser.roles.map((role: any) => {
                      return (
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs ${getRoleBadgeColor(
                            role.name
                          )}`}
                        >
                          {role.name}
                        </span>
                      );
                    })}
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Subscription</p>
                  {selectedUser.subscriptions &&
                    selectedUser.subscriptions.map((sub: any) => {
                      return (
                        <span
                          className={`inline-flex  px-3 py-1 rounded-lg border text-xs flex flex-col  ${getSubscriptionBadgeColor(
                            sub.plan.name
                          )}`}
                        >
                          {sub.plan.name}
                          <p> Hết hạn vào ngày :{formatDate(sub.expiresAt)}</p>
                          <p> Trạng thái : {sub.status}</p>
                        </span>
                      );
                    })}
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Join Date</p>
                  <p className="text-white">
                    {formatDate(selectedUser.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      <CreateAccountDialog onClose={() => setIsOpen(!isOpen)} open={isOpen} />
    </div>
  );
}
