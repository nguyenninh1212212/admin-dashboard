import { useState, useMemo } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  CreditCard,
  Calendar,
  X,
} from "lucide-react";
// Giữ nguyên import của các UI components và hooks/APIs
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useData } from "../useHook/useData";
import paymentApi from "../api/paymentApi";
import planApi from "../api/planApi";
import { formatDate } from "../util/help";
import PlanDialog from "./PlanDialog";

// Interface cho dữ liệu thô (để Type-Safe hơn)
interface RawOrderData {
  id: string;
  amount: string;
  method: string;
  status: string;
  transactionId: string;
  paymentType: string;
  createdAt: string;
  currencyCode: string;
  orderId: string;
  user: {
    id: string;
    name: string | null;
    email: string;
  };
}

interface ISubscriptionHandle {
  id: string;
  name: string;
  price: number;
  duration: number;
  type: string;
}

// Interface đã chuẩn hóa cho Orders trong giao diện
interface Order {
  id: string;
  user: string; // Tên hoặc Email
  amount: string;
  method: "Card" | "Wallet" | "PayPal" | "Unknown"; // Thêm Unknown
  paymentType: "Subscription" | "Purchase" | "Donation" | "Unknown";
  status: "Completed" | "Pending" | "Failed"; // Đã chuẩn hóa
  createdDate: string; // Định dạng YYYY-MM-DD
}

interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  duration: string;
  createdAt: string;
  type: string;
}
interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  duration: string;
  createdAt: string;
  type: string;
}

// Hàm chuyển đổi dữ liệu thô thành dữ liệu đã chuẩn hóa
const normalizeOrders = (rawData: RawOrderData[]): Order[] => {
  return rawData.map((item) => {
    // Chuẩn hóa Tên người dùng: Ưu tiên Tên, nếu không có thì dùng Email
    const userName = item.user.name || item.user.email;

    // Chuẩn hóa Phương thức thanh toán (chỉ xử lý 'paypal' trong data hiện tại)
    const paymentMethod: Order["method"] =
      item.method.toLowerCase() === "paypal" ? "PayPal" : "Unknown";

    // Chuẩn hóa Loại thanh toán: Chuyển sang chữ hoa đầu tiên
    const paymentType: Order["paymentType"] = item.paymentType
      ? item.paymentType.toLowerCase() === "subscription"
        ? "Subscription"
        : item.paymentType.toLowerCase() === "purchase"
        ? "Purchase"
        : item.paymentType.toLowerCase() === "donation"
        ? "Donation"
        : "Unknown"
      : "Unknown";

    // Chuẩn hóa Status: Chuyển sang chữ hoa đầu tiên (thay 'success' bằng 'Completed')
    const status: Order["status"] =
      item.status.toLowerCase() === "success"
        ? "Completed"
        : item.status.toLowerCase() === "pending"
        ? "Pending"
        : item.status.toLowerCase() === "failed"
        ? "Failed"
        : "Pending"; // Mặc định là Pending nếu không xác định

    // Chuẩn hóa Ngày: Trích xuất phần ngày (YYYY-MM-DD)
    const createdDate = item.createdAt ? item.createdAt.split("T")[0] : "N/A";

    // Chuẩn hóa Amount: Thêm ký hiệu đô la và định dạng 2 chữ số thập phân
    const amountFormatted = `$${parseFloat(item.amount).toFixed(2)}`;

    return {
      id: item.orderId || item.id, // Sử dụng orderId nếu có, nếu không dùng id
      user: userName,
      amount: amountFormatted,
      method: paymentMethod,
      paymentType: paymentType,
      status: status,
      createdDate: createdDate,
    };
  });
};

export function PaymentsBilling() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [isPlanDialogOpen, setIsPlanDialogOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<ISubscriptionHandle | null>(
    null
  );

  // State mới cho Dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<RawOrderData | null>(null);

  // Mở dialog thêm gói
  const openAddPlanDialog = () => {
    setEditingPlan(null);
    setIsPlanDialogOpen(true);
  };

  // Mở dialog sửa gói
  const openEditPlanDialog = (plan: ISubscriptionHandle) => {
    setEditingPlan(plan);
    setIsPlanDialogOpen(true);
  };

  const { data, isLoading } = useData({
    api: async () => await paymentApi.getAllPayments(),
    queryKey: "payments",
  });
  const { data: planData, isLoading: loadingPlans } = useData({
    api: async () => await planApi.getPlans(),
    queryKey: "plans",
  });

  const planDatas = (planData as SubscriptionPlan[]) || [];
  // console.log("🚀 ~ PaymentsBilling ~ planDatas:", planDatas); // Giữ nguyên log

  const rawDatas: RawOrderData[] = (data?.data as RawOrderData[]) || [];
  const processedOrders = normalizeOrders(rawDatas);

  const getRawOrderById = (orderId: string): RawOrderData | undefined => {
    return rawDatas.find((r) => r.orderId === orderId || r.id === orderId);
  };

  // Mở dialog chi tiết đơn hàng
  const handleViewDetails = (order: Order) => {
    const rawData = getRawOrderById(order.id);
    if (rawData) {
      setSelectedOrder(rawData);
      setIsDialogOpen(true);
    }
  };

  // Tính toán đơn hàng đã lọc và chỉ số thống kê (sử dụng useMemo để tối ưu)
  const { filteredOrders, totalRevenue } = useMemo(() => {
    const filtered = processedOrders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.user.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || order.status === statusFilter;
      const matchesType =
        typeFilter === "all" || order.paymentType === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });

    // Tính toán Tổng doanh thu từ tất cả các đơn hàng đã 'Completed'
    const totalRevenue = processedOrders
      .filter((order) => order.status === "Completed")
      .reduce((sum, order) => {
        // Loại bỏ $ và chuyển đổi thành số
        const amountValue = parseFloat(order.amount.replace("$", ""));
        return sum + (isNaN(amountValue) ? 0 : amountValue);
      }, 0);

    return { filteredOrders: filtered, totalRevenue };
  }, [searchTerm, statusFilter, typeFilter, processedOrders]);

  // Hàm trả về màu cho Status Badge
  const getStatusBadgeColor = (status: Order["status"]) => {
    switch (status) {
      case "Completed":
        return "bg-green-500/10 text-green-400 border-green-500/20";
      case "Pending":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
      case "Failed":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    }
  };

  // Hàm trả về màu cho Method Badge
  const getMethodBadgeColor = (method: Order["method"]) => {
    switch (method) {
      case "Card":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "Wallet":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20";
      case "PayPal":
        return "bg-cyan-500/10 text-cyan-400 border-cyan-500/20";
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    }
  };

  // Tính toán số lượng cho Summary Stats
  const totalOrders = processedOrders.length;
  const completedOrders = processedOrders.filter(
    (o) => o.status === "Completed"
  ).length;
  const pendingOrders = processedOrders.filter(
    (o) => o.status === "Pending"
  ).length;

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-white text-2xl mb-2">Thanh toán & Đăng ký</h1>
          <p className="text-gray-400">Quản lý đơn đặt hàng và gói đăng ký</p>
        </div>

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="bg-[#0F1829] border border-gray-800/50 p-1">
            <TabsTrigger value="orders">Đơn hàng</TabsTrigger>
            <TabsTrigger value="plans">Gói đăng ký</TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
                <p className="text-gray-400 text-sm mb-2">Tổng</p>
                <p className="text-white text-2xl">{totalOrders}</p>
              </div>
              <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
                <p className="text-gray-400 text-sm mb-2">Hoàn thành</p>
                <p className="text-white text-2xl">{completedOrders}</p>
              </div>
              <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
                <p className="text-gray-400 text-sm mb-2">Đang chờ</p>
                <p className="text-white text-2xl">{pendingOrders}</p>
              </div>
              <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
                <p className="text-gray-400 text-sm mb-2">Doanh thu</p>
                <p className="text-white text-2xl">
                  ${totalRevenue.toFixed(2)}
                </p>
              </div>
            </div>
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Tìm theo ID đơn hàng hoặc người dùng..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white placeholder-gray-400 focus:outline-none focus:border-teal-500/50 transition-colors"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
              >
                <option value="all">Tất cả Trạng thái</option>
                <option value="Completed">Hoàn thành</option>
                <option value="Pending">Đang chờ</option>
                <option value="Failed">Thất bại</option>
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
              >
                <option value="all">Tất cả Loại</option>
                <option value="Subscription">Đăng ký</option>
                <option value="Purchase">Mua hàng</option>
                <option value="Donation">Quyên góp</option>
              </select>
            </div>

            {/* Orders Table */}
            <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-800/50">
                      <th className="text-left px-6 py-4 text-gray-400 text-sm">
                        ID đơn hàng
                      </th>
                      <th className="text-left px-6 py-4 text-gray-400 text-sm">
                        Người dùng
                      </th>
                      <th className="text-left px-6 py-4 text-gray-400 text-sm">
                        Tổng
                      </th>
                      <th className="text-left px-6 py-4 text-gray-400 text-sm">
                        Phương thức
                      </th>
                      <th className="text-left px-6 py-4 text-gray-400 text-sm">
                        Loại
                      </th>
                      <th className="text-left px-6 py-4 text-gray-400 text-sm">
                        Trạng thái
                      </th>
                      <th className="text-left px-6 py-4 text-gray-400 text-sm">
                        Ngày mua
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr
                        key={order.id}
                        className="border-b border-gray-800/30 hover:bg-[#0B1220] transition-colors cursor-pointer"
                        onClick={() => handleViewDetails(order)}
                      >
                        <td className="px-6 py-4 text-white font-mono">
                          {order.id}
                        </td>
                        <td className="px-6 py-4 text-white">{order.user}</td>
                        <td className="px-6 py-4 text-teal-400">
                          {order.amount}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs ${getMethodBadgeColor(
                              order.method
                            )}`}
                          >
                            {order.method}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-400">
                          {order.paymentType}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs ${getStatusBadgeColor(
                              order.status
                            )}`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-400">
                          {order.createdDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* Gói đăng ký Tab */}
          <TabsContent value="plans" className="space-y-6">
            <div className="flex justify-end">
              <button
                onClick={openAddPlanDialog}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 hover:bg-teal-500/20 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Thêm Gói mới
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {planDatas.map((plan) => (
                <div
                  key={plan.id}
                  className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6 hover:border-teal-500/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <span className="px-3 py-1 rounded-lg border bg-gray-500/10 text-gray-400 border-gray-500/20 text-xs">
                      {plan.id}
                    </span>
                  </div>

                  <h3 className="text-white text-xl mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-teal-400 text-3xl">
                      {plan.price}$
                    </span>
                    <span className="text-gray-400">
                      / {plan.duration} Ngày
                    </span>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal-400"></div>
                      <span>{formatDate(plan.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal-400"></div>
                      <span>{plan.type}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        openEditPlanDialog({
                          duration: Number(plan.duration),
                          name: plan.name,
                          price: Number(plan.price),
                          type: plan.type,
                          id: plan.id,
                        })
                      }
                      className="flex-1 px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-colors flex items-center justify-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      Sửa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* 🚀 Order Details Dialog Component */}
      <OrderDetailsDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        order={selectedOrder}
      />
      <PlanDialog
        isOpen={isPlanDialogOpen}
        onClose={() => setIsPlanDialogOpen(false)}
        plan={editingPlan}
      />
    </>
  );
}

// ----------------------------------------------------
// Component OrderDetailsDialog
// ----------------------------------------------------

interface OrderDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  order: RawOrderData | null;
}

// Hàng chi tiết trong dialog
const DetailRow = ({
  label,
  value,
}: {
  label: string;
  value: string | number | null | undefined;
}) => (
  <div className="flex justify-between py-2 border-b border-gray-700/50 last:border-b-0">
    <span className="text-gray-400">{label}</span>
    <span className="text-white font-medium">{value || "N/A"}</span>
  </div>
);

const OrderDetailsDialog: React.FC<OrderDetailsDialogProps> = ({
  isOpen,
  onClose,
  order,
}) => {
  if (!isOpen || !order) return null;

  // Lấy giá trị đã chuẩn hóa để hiển thị trạng thái
  const normalizedOrder = normalizeOrders([order])[0];
  const amountFormatted = `$${order.amount} ${order.currencyCode}`;

  // Format ngày giờ đầy đủ
  const fullDateTime = new Date(order.createdAt).toLocaleString("vi-VN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center transition-opacity duration-300 p-6">
      {/* Dialog Container */}
      <div className="bg-[#0B1220] border border-gray-800/50 rounded-2xl w-full  max-w-md mx-4 transform scale-100 transition-transform duration-300">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-800/50">
          <h3 className="text-white text-xl font-semibold">
            Chi Tiết Đơn Hàng
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Summary */}
          <div className="flex justify-between items-center p-4 rounded-xl bg-[#0F1829]">
            <span className="text-teal-400 text-3xl font-bold">
              {amountFormatted}
            </span>
            <span
              className={`px-3 py-1 rounded-full border text-sm font-medium ${
                normalizedOrder.status === "Completed"
                  ? "bg-green-500/10 text-green-400 border-green-500/20"
                  : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
              }`}
            >
              {normalizedOrder.status === "Completed"
                ? "Hoàn thành"
                : normalizedOrder.status === "Pending"
                ? "Đang chờ"
                : "Thất bại"}
            </span>
          </div>

          {/* Details Table */}
          <div className="space-y-2">
            <h4 className="text-gray-300 font-semibold mb-3 border-b border-gray-800/50 pb-2">
              Thông tin giao dịch
            </h4>

            <DetailRow label="ID Đơn hàng" value={order.orderId || order.id} />
            <DetailRow label="ID Giao dịch" value={order.transactionId} />
            <DetailRow
              label="Loại Thanh toán"
              value={normalizedOrder.paymentType}
            />
            <DetailRow label="Phương thức" value={normalizedOrder.method} />
            <DetailRow label="ID Người dùng" value={order.user.id || "N/A"} />
            <DetailRow label="Email Người dùng" value={order.user.email} />
            <DetailRow label="Ngày tạo" value={fullDateTime} />
          </div>
        </div>

        {/* Footer (Tùy chọn) */}
        <div className="p-6 pt-0 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-gray-700/30 text-gray-300 hover:bg-gray-700/50 transition-colors"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
