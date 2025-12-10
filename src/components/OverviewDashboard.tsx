import {
  Users,
  Music2,
  Library,
  DollarSign,
  // Thêm icon cho biểu đồ
  TrendingUp,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart, // Dùng BarChart cho biểu đồ cột
  Bar,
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
import { useState, useEffect, useMemo } from "react";

// Định nghĩa cấu trúc Growth Data để dùng lại
interface GrowthData {
  month: string;
  users?: number;
  revenue?: number;
  artists?: number;
}

// Định nghĩa cấu trúc State đầy đủ hơn
interface StatsState {
  totalUsers: {
    growth: GrowthData[];
    total: number;
  };
  totalArtist: {
    growth: GrowthData[];
    total: number;
  };
  totalSongs: number;
  monthRevenue: {
    growth: GrowthData[];
    total: number;
  };
  subscriptions: [{ name: string; count: number }];
}

export function OverviewDashboard() {
  const [stats, setStats] = useState<StatsState>({
    totalUsers: {
      growth: [],
      total: 0,
    },
    totalArtist: {
      growth: [],
      total: 0,
    },
    totalSongs: 0,
    monthRevenue: {
      growth: [],
      total: 0,
    },
    subscriptions: [{ name: "", count: 0 }],
  });

  useEffect(() => {
    adminApi
      .getTotal()
      .then((data) => {
        console.log("API data:", data);

        // --- LOGIC ĐỒNG BỘ DỮ LIỆU API ---
        setStats({
          // Giả định API trả về đúng format đã định nghĩa trong state
          totalUsers: {
            // Nếu API có trường grownUser, dùng nó nếu totalUsers.growth bị thiếu
            growth: data.totalUsers.growth || data.grownUser || [],
            total: data.totalUsers.total,
          },
          totalArtist: data.totalArtist,
          totalSongs: data.totalSongs,
          monthRevenue: data.monthRevenue,
          subscriptions: data.subscriptions,
        });
        // ------------------------------------
      })
      .catch((err) => {
        console.error("Error fetching admin stats:", err);
      });
  }, []);

  console.log("🚀 ~ OverviewDashboard ~ stats:", stats);

  const kpiData = [
    {
      label: "Total Users",
      value: stats.totalUsers.total,
      icon: Users,
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Total Artists",
      value: stats.totalArtist.total,
      icon: Music2,
      color: "from-purple-500 to-purple-600",
    },
    {
      label: "Tổng",
      value: stats.totalSongs,
      icon: Library,
      color: "from-teal-500 to-cyan-500",
    },
    {
      label: "Monthly Revenue",
      value: stats.monthRevenue.total,
      icon: DollarSign,
      color: "from-green-500 to-emerald-600",
    },
  ];

  // Dữ liệu cho biểu đồ
  const userGrowthData = stats.totalUsers.growth;
  const artistGrowthData = stats.totalArtist.growth;
  const revenueGrowthData = stats.monthRevenue.growth;

  const subscriptionData = stats.subscriptions.map((sub) => {
    let color = "";
    switch (sub.name) {
      case "FREE TRIAL":
        color = "#6B7280"; // Gray
        break;
      case "ARTIST":
        color = "#3B82F6"; // Blue
        break;
      case "PREMIUM":
        color = "#10B981"; // Green
        break;
      case "VIP":
        color = "#A855F7"; // Green
        break;
      default:
        color = "#9CA3AF"; // Default Gray
    }
    return {
      name: sub.name,
      value: sub.count,
      color: color,
    };
  });

  // Tùy chỉnh Tooltip cho biểu đồ Revenue
  const RevenueTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-2 rounded-lg bg-[#0F1829] border border-[#374151] text-white">
          <p className="font-semibold">{label}</p>
          <p className="text-teal-400">{`Revenue: $${payload[0].value.toFixed(
            2
          )}`}</p>
        </div>
      );
    }
    return null;
  };
  const combinedGrowthData = useMemo(() => {
    // Chúng ta hợp nhất dữ liệu từ User (users) và Artist (artists)
    const userMap = new Map(
      stats.totalUsers.growth.map((item) => [item.month, item.users])
    );
    const artistMap = new Map(
      stats.totalArtist.growth.map((item) => [item.month, item.artists])
    );

    // Lấy danh sách tháng từ bất kỳ mảng nào (đảm bảo thứ tự)
    const months = stats.totalUsers.growth.map((item) => item.month);

    return months.map((month) => ({
      month: month,
      users: userMap.get(month) || 0,
      artists: artistMap.get(month) || 0,
    }));
  }, [stats.totalUsers.growth, stats.totalArtist.growth]);
  // ------------------------------------------------------------------

  // Hàm tạo biểu đồ đường chung
  const renderLineChart = (
    data: GrowthData[],
    dataKey: string,
    strokeColor: string,
    title: string
  ) => (
    <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
      <h3 className="text-white mb-6 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-teal-400" />
        {title}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={data}
          margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
        >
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
            dataKey={dataKey}
            stroke={strokeColor}
            strokeWidth={3}
            dot={{ fill: strokeColor, r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  // Hàm tạo biểu đồ cột chung
  const renderBarChart = (
    data: GrowthData[],
    dataKey: string,
    barColor: string,
    title: string
  ) => (
    <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
      <h3 className="text-white mb-6 flex items-center gap-2">
        <DollarSign className="w-5 h-5 text-green-400" />
        {title}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
          <XAxis dataKey="month" stroke="#9CA3AF" />
          <YAxis
            stroke="#9CA3AF"
            tickFormatter={(value) =>
              dataKey === "revenue" ? `$${value}` : value
            }
          />
          <Tooltip
            content={<RevenueTooltip />} // Sử dụng Tooltip tùy chỉnh cho Revenue
            contentStyle={{
              backgroundColor: "#0F1829",
              border: "1px solid #374151",
              borderRadius: "8px",
              color: "#fff",
            }}
          />
          <Bar dataKey={dataKey} fill={barColor} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );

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
              <p className="text-white text-2xl">
                {/* Format giá trị, ví dụ: thêm $ cho Revenue */}
                {kpi.label === "Monthly Revenue"
                  ? `$${kpi.value.toFixed(2)}`
                  : kpi.value.toLocaleString()}
              </p>
            </div>
          );
        })}
      </div>

      <hr className="border-gray-800/50" />

      {/* Charts - Row 1 (User and Artist Growth) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart (Biểu đồ Đường) */}
        {renderLineChart(
          userGrowthData,
          "users",
          "#3B82F6",
          "User Signups Over Time"
        )}

        {/* Artist Growth Chart (Biểu đồ Đường) */}
        {renderLineChart(
          artistGrowthData,
          "artists",
          "#A855F7",
          "Artist Signups Over Time"
        )}
      </div>

      {/* Charts - Row 2 (Revenue and Subscription Distribution) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Revenue Chart (Biểu đồ Cột) */}
        {renderBarChart(
          revenueGrowthData,
          "revenue",
          "#10B981",
          "Monthly Revenue"
        )}

        {/* Subscription Distribution (Biểu đồ Tròn) */}
        <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
          <h3 className="text-white mb-6 flex items-center gap-2">
            <Library className="w-5 h-5 text-orange-400" />
            Subscription Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={subscriptionData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} (${(percent * 100).toFixed(0)}%)`
                }
              >
                {subscriptionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0F1829",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  color: "#fff",
                }}
                formatter={(value, name, props) => [
                  `Users: ${value.toLocaleString()}`,
                  name,
                ]}
              />
              <Legend wrapperStyle={{ paddingTop: "20px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
