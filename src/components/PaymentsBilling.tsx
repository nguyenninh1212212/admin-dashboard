import { useState } from 'react';
import { Search, Plus, Edit, Trash2, CreditCard, Calendar } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface Order {
  id: string;
  user: string;
  amount: string;
  method: 'Card' | 'Wallet' | 'PayPal';
  paymentType: 'Subscription' | 'Purchase' | 'Donation';
  status: 'Completed' | 'Pending' | 'Failed';
  createdDate: string;
}

interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  duration: string;
  features: string[];
  users: number;
}

const mockOrders: Order[] = [
  { id: 'ORD-001', user: 'Alex Morrison', amount: '$9.99', method: 'Card', paymentType: 'Subscription', status: 'Completed', createdDate: '2024-06-15' },
  { id: 'ORD-002', user: 'Luna Wave', amount: '$19.99', method: 'Wallet', paymentType: 'Subscription', status: 'Completed', createdDate: '2024-06-14' },
  { id: 'ORD-003', user: 'Mike Chen', amount: '$4.99', method: 'PayPal', paymentType: 'Purchase', status: 'Pending', createdDate: '2024-06-13' },
  { id: 'ORD-004', user: 'David Park', amount: '$9.99', method: 'Card', paymentType: 'Subscription', status: 'Completed', createdDate: '2024-06-12' },
  { id: 'ORD-005', user: 'Emma Wilson', amount: '$2.50', method: 'Wallet', paymentType: 'Donation', status: 'Completed', createdDate: '2024-06-11' },
  { id: 'ORD-006', user: 'James Taylor', amount: '$19.99', method: 'Card', paymentType: 'Subscription', status: 'Failed', createdDate: '2024-06-10' },
];

const mockPlans: SubscriptionPlan[] = [
  {
    id: 'PLAN-001',
    name: 'Free',
    price: '$0',
    duration: 'Forever',
    features: ['Basic streaming', 'Limited skips', 'Standard quality'],
    users: 12000
  },
  {
    id: 'PLAN-002',
    name: 'Basic',
    price: '$9.99',
    duration: 'Monthly',
    features: ['Ad-free listening', 'High quality audio', 'Unlimited skips', 'Offline mode'],
    users: 8000
  },
  {
    id: 'PLAN-003',
    name: 'Premium',
    price: '$19.99',
    duration: 'Monthly',
    features: ['Everything in Basic', 'Lossless audio', 'Early access', 'Exclusive content', 'Family sharing'],
    users: 4583
  },
];

export function PaymentsBilling() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          order.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesType = typeFilter === 'all' || order.paymentType === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'Pending': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'Failed': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getMethodBadgeColor = (method: string) => {
    switch (method) {
      case 'Card': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Wallet': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'PayPal': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl mb-2">Payments & Subscriptions</h1>
        <p className="text-gray-400">Manage orders and subscription plans</p>
      </div>

      <Tabs defaultValue="orders" className="space-y-6">
        <TabsList className="bg-[#0F1829] border border-gray-800/50 p-1">
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="plans">Subscription Plans</TabsTrigger>
        </TabsList>

        {/* Orders Tab */}
        <TabsContent value="orders" className="space-y-6">
          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by order ID or user..."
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
              <option value="all">All Status</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-3 rounded-xl bg-[#0F1829] border border-gray-800/50 text-white focus:outline-none focus:border-teal-500/50 transition-colors"
            >
              <option value="all">All Types</option>
              <option value="Subscription">Subscription</option>
              <option value="Purchase">Purchase</option>
              <option value="Donation">Donation</option>
            </select>
          </div>

          {/* Orders Table */}
          <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800/50">
                    <th className="text-left px-6 py-4 text-gray-400 text-sm">Order ID</th>
                    <th className="text-left px-6 py-4 text-gray-400 text-sm">User</th>
                    <th className="text-left px-6 py-4 text-gray-400 text-sm">Amount</th>
                    <th className="text-left px-6 py-4 text-gray-400 text-sm">Method</th>
                    <th className="text-left px-6 py-4 text-gray-400 text-sm">Payment Type</th>
                    <th className="text-left px-6 py-4 text-gray-400 text-sm">Status</th>
                    <th className="text-left px-6 py-4 text-gray-400 text-sm">Created Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-800/30 hover:bg-[#0B1220] transition-colors">
                      <td className="px-6 py-4 text-white font-mono">{order.id}</td>
                      <td className="px-6 py-4 text-white">{order.user}</td>
                      <td className="px-6 py-4 text-teal-400">{order.amount}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs ${getMethodBadgeColor(order.method)}`}>
                          {order.method}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-400">{order.paymentType}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-lg border text-xs ${getStatusBadgeColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-400">{order.createdDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
              <p className="text-gray-400 text-sm mb-2">Total Orders</p>
              <p className="text-white text-2xl">{mockOrders.length}</p>
            </div>
            <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
              <p className="text-gray-400 text-sm mb-2">Completed</p>
              <p className="text-white text-2xl">{mockOrders.filter(o => o.status === 'Completed').length}</p>
            </div>
            <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
              <p className="text-gray-400 text-sm mb-2">Pending</p>
              <p className="text-white text-2xl">{mockOrders.filter(o => o.status === 'Pending').length}</p>
            </div>
            <div className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6">
              <p className="text-gray-400 text-sm mb-2">Total Revenue</p>
              <p className="text-white text-2xl">$48,392</p>
            </div>
          </div>
        </TabsContent>

        {/* Subscription Plans Tab */}
        <TabsContent value="plans" className="space-y-6">
          <div className="flex justify-end">
            <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 hover:bg-teal-500/20 transition-colors">
              <Plus className="w-5 h-5" />
              Add New Plan
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockPlans.map((plan) => (
              <div key={plan.id} className="bg-[#0F1829] border border-gray-800/50 rounded-2xl p-6 hover:border-teal-500/30 transition-all">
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
                  <span className="text-teal-400 text-3xl">{plan.price}</span>
                  <span className="text-gray-400">/ {plan.duration}</span>
                </div>

                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-400 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal-400"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 mb-6 p-3 rounded-xl bg-[#0B1220] border border-gray-800/30">
                  <Calendar className="w-4 h-4 text-teal-400" />
                  <span className="text-gray-400 text-sm">{plan.users.toLocaleString()} active users</span>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-colors flex items-center justify-center gap-2">
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                  <button className="p-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
