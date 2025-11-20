import {
  Users,
  Music2,
  Library,
  DollarSign,
  TrendingUp,
  Play,
} from "lucide-react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import adminApi from "../api/admin";
import { useState, useEffect } from "react";

export function OverviewDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalArtist: 0,
    totalSongs: 0,
    monthRevenue: 0,
    userGrowth: [{ month: "", users: 0 }],
  });

  useEffect(() => {
    adminApi
      .getTotal()
      .then((data) => {
        console.log("API data:", data); // <-- kiểm tra xem backend trả gì
        setStats({
          totalUsers: data.totalUsers,
          totalArtist: data.totalArtist,
          totalSongs: data.totalSongs,
          monthRevenue: data.monthRevenue,
          userGrowth: data.grownUser,
        });
      })
      .catch((err) => {
        console.error("Error fetching admin stats:", err);
      });
  }, []);

  console.log("🚀 ~ OverviewDashboard ~ stats:", stats);

  const kpiData = [
    {
      label: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Total Artists",
      value: stats.totalArtist,
      icon: Music2,
      color: "from-purple-500 to-purple-600",
    },
    {
      label: "Total Songs",
      value: stats.totalSongs,
      icon: Library,
      color: "from-teal-500 to-cyan-500",
    },
    {
      label: "Monthly Revenue",
      value: stats.monthRevenue,
      icon: DollarSign,
      color: "from-green-500 to-emerald-600",
    },
  ];

  const userGrowthData = stats.userGrowth;
  console.log("🚀 ~ OverviewDashboard ~ stats.userGrowth:", stats.userGrowth);

  const subscriptionData = [
    { name: "Free", value: 12000, color: "#6B7280" },
    { name: "Basic", value: 8000, color: "#3B82F6" },
    { name: "Premium", value: 4583, color: "#14B8A6" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl mb-2">Overview Dashboard</h1>
        <p className="text-gray-400">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div
              key={index}
              className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${kpi.color} flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-1">{kpi.label}</p>
              <p className="text-white text-2xl">{kpi.value}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
          <h3 className="text-white mb-6">User Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0F1829",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#14B8A6"
                strokeWidth={3}
                dot={{ fill: "#14B8A6", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Subscription Distribution */}
      </div>

      {/* Top Songs */}
    </div>
  );
}
