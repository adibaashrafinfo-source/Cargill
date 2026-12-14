import type { RootState } from '../../store';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  Package,
  Factory,
  ShoppingCart,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  CreditCard,
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from 'recharts';
import { mockApi } from '../../services/mockApi';
import { formatNumber, formatCurrency } from '../../utils/formatters';

export const DashboardPage = () => {
  const { t } = useTranslation();
  const { user } = useSelector((state: RootState) => state.auth);
  const userRole = user?.toLowerCase() || '';
  const [kpis, setKpis] = useState<any>(null);
  const [salesTrend, setSalesTrend] = useState<any[]>([]);
  const [productionVsTarget, setProductionVsTarget] = useState<any[]>([]);
  const [stockMovement, setStockMovement] = useState<any[]>([]);
  const [topProducts, setTopProducts] = useState<any[]>([]);
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [kpiData, salesData, prodData, stockData, productsData, activitiesData, notifData] = await Promise.all([
          mockApi.getDashboardKPIs(),
          mockApi.getSalesTrend(30),
          mockApi.getProductionVsTarget(),
          mockApi.getStockMovement(),
          mockApi.getTopProducts(),
          mockApi.getRecentActivities(),
          mockApi.getNotifications(),
        ]);

        setKpis(kpiData);
        setSalesTrend(salesData);
        setProductionVsTarget(prodData);
        setStockMovement(stockData);
        setTopProducts(productsData);
        setRecentActivities(activitiesData);
        setNotifications(notifData);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-cargill-green border-t-transparent"></div>
      </div>
    );
  }

  const kpiCards = [
    {
      title: t('dashboard.totalStockValue'),
      value: formatCurrency(kpis?.totalStockValue || 0),
      icon: Package,
      color: 'bg-cargill-green',
      iconColor: 'text-cargill-green',
      trend: { value: '+12.5%', positive: true },
    },
    {
      title: t('dashboard.todaysProduction'),
      value: formatNumber(kpis?.todaysProduction || 0, 'tons'),
      icon: Factory,
      color: 'bg-blue-600',
      iconColor: 'text-blue-600',
      trend: { value: '+8.2%', positive: true },
    },
    {
      title: t('dashboard.todaysSales'),
      value: formatNumber(kpis?.todaysSales || 0, 'tons'),
      icon: ShoppingCart,
      color: 'bg-purple-600',
      iconColor: 'text-purple-600',
      trend: { value: '-3.1%', positive: false },
    },
    {
      title: t('dashboard.outstandingReceivables'),
      value: formatCurrency(kpis?.outstandingReceivables || 0),
      icon: DollarSign,
      color: 'bg-orange-600',
      iconColor: 'text-orange-600',
      trend: { value: '+5.7%', positive: false },
    },
    {
      title: t('dashboard.lowStockAlerts'),
      value: kpis?.lowStockAlerts || 0,
      icon: AlertTriangle,
      color: 'bg-red-600',
      iconColor: 'text-red-600',
      trend: { value: '+3', positive: false },
    },
  ];

  const COLORS = ['#2E7D32', '#FFB300', '#1976D2', '#7B1FA2', '#C62828'];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('dashboard.title')}</h1>
          <p className="text-gray-500 mt-1">{t('dashboard.subtitle')}</p>
        </div>
        <div className="flex items-center space-x-3">
          <select className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cargill-green">
            <option value="today">{t('dashboard.today')}</option>
            <option value="week">{t('dashboard.thisWeek')}</option>
            <option value="month">{t('dashboard.thisMonth')}</option>
            <option value="quarter">{t('dashboard.thisQuarter')}</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpiCards.map((kpi, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{kpi.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</p>
                <div className="flex items-center space-x-1 mt-2">
                  {kpi.trend.positive ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                  <span className={`text-sm font-medium ${kpi.trend.positive ? 'text-green-500' : 'text-red-500'}`}>
                    {kpi.trend.value}
                  </span>
                  <span className="text-sm text-gray-500">vs last period</span>
                </div>
              </div>
              <div className={`p-3 rounded-xl ${kpi.color}`}>
                <kpi.icon className={`w-6 h-6 ${kpi.iconColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{t('dashboard.salesTrend')}</h3>
            <span className="text-sm text-gray-500">Last 30 Days</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={salesTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: '#999' }}
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  interval={3}
                />
                <YAxis tick={{ fontSize: 11, fill: '#999' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '8px' }}
                  formatter={(value: number) => [formatNumber(value), 'Sales']}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#2E7D32"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 6 }}
                  name={t('dashboard.actualSales')}
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#FFB300"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  activeDot={{ r: 6 }}
                  name={t('dashboard.target')}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Production vs Target */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{t('dashboard.productionVsTarget')}</h3>
            <span className="text-sm text-gray-500">Monthly</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productionVsTarget}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#999' }} />
                <YAxis tick={{ fontSize: 11, fill: '#999' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: '8px' }}
                  formatter={(value: number) => [formatNumber(value, 'tons'), 'Production']}
                />
                <Legend />
                <Bar dataKey="production" fill="#2E7D32" name={t('dashboard.production')} radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" fill="#FFB300" name={t('dashboard.target')} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stock Movement */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{t('dashboard.recentStockMovements')}</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b border-gray-200">
                  <th className="pb-3 font-medium">{t('common.date')}</th>
                  <th className="pb-3 font-medium">{t('common.type')}</th>
                  <th className="pb-3 font-medium">{t('common.product')}</th>
                  <th className="pb-3 font-medium">{t('common.quantity')}</th>
                  <th className="pb-3 font-medium">{t('common.warehouse')}</th>
                </tr>
              </thead>
              <tbody>
                {stockMovement.slice(0, 8).map((item, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 text-sm text-gray-900">{item.date}</td>
                    <td className="py-3 text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.type === 'Receipt' ? 'bg-green-100 text-green-700' :
                          item.type === 'Issue' ? 'bg-red-100 text-red-700' :
                          item.type === 'Transfer' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {item.type}
                      </span>
                    </td>
                    <td className="py-3 text-sm text-gray-700">{item.product}</td>
                    <td className="py-3 text-sm text-gray-900 font-medium">{formatNumber(item.quantity)}</td>
                    <td className="py-3 text-sm text-gray-500">{item.warehouse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{t('dashboard.topProducts')}</h3>
          </div>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-8 h-8 rounded-full bg-cargill-green/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-cargill-green">{index + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                  <p className="text-xs text-gray-500">{formatNumber(product.sales)} {t('common.tonsSold')}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{formatCurrency(product.revenue)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row - Recent Activities & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{t('dashboard.recentActivities')}</h3>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50">
                <div className="w-10 h-10 rounded-full bg-cargill-green/10 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-cargill-green" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                  <p className="text-sm text-gray-500">{activity.action} - {activity.module}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    activity.status === 'Approved' || activity.status === 'Completed' ? 'bg-green-100 text-green-700' :
                    activity.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-blue-100 text-blue-700'
                  }`}
                >
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{t('common.notifications')}</h3>
          </div>
          <div className="space-y-3">
            {notifications.map((notif, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border-l-4 ${
                  notif.type === 'warning' ? 'bg-yellow-50 border-yellow-400' :
                  notif.type === 'error' ? 'bg-red-50 border-red-400' :
                  notif.type === 'success' ? 'bg-green-50 border-green-400' :
                  'bg-blue-50 border-blue-400'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{notif.title}</p>
                    <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                  </div>
                  {!notif.read && (
                    <span className="w-2 h-2 rounded-full bg-cargill-green flex-shrink-0 mt-1" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('dashboard.quickActions')}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: t('dashboard.newProductionOrder'), icon: Factory, color: 'bg-blue-600', path: '/production/new' },
            { label: t('dashboard.newSalesOrder'), icon: ShoppingCart, color: 'bg-purple-600', path: '/orders/new' },
            { label: t('dashboard.stockTransfer'), icon: ArrowUpRight, color: 'bg-orange-600', path: '/warehouse/transfer' },
            { label: t('dashboard.paymentCollection'), icon: CreditCard, color: 'bg-cargill-green', path: '/collections/new' },
          ].map((action, index) => (
            <a
              key={index}
              href={action.path}
              className="flex items-center space-x-4 p-4 rounded-xl border border-gray-200 hover:border-cargill-green hover:bg-cargill-green/5 transition-colors"
            >
              <div className={`p-3 rounded-xl ${action.color}`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <span className="font-medium text-gray-900">{action.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};