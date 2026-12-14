import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import type { RootState } from '../store';
import { setSidebarOpen, setLanguage } from '../store/slices/uiSlice';
import {
  LayoutDashboard,
  Package,
  Users,
  DollarSign,
  UserCheck,
  Megaphone,
  BarChart,
  Settings,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Bell,
  User,
  Sun,
  Moon,
  HelpCircle,
} from 'lucide-react';
import { useState } from 'react';
import { logout } from '../store/slices/authSlice';

const navigation = [
  {
    id: 'dashboard',
    label: 'navigation.dashboard',
    icon: LayoutDashboard,
    path: '/dashboard',
    module: 'DASHBOARD',
  },
  {
    id: 'purchase',
    label: 'navigation.purchase',
    icon: Package,
    children: [
      { label: 'navigation.purchaseRequisitions', path: '/purchase', module: 'PURCHASE' },
      { label: 'navigation.purchaseOrders', path: '/purchase-orders', module: 'PURCHASE' },
      { label: 'navigation.goodsReceiptNote', path: '/grn', module: 'PURCHASE' },
    ],
  },
  {
    id: 'inventory',
    label: 'navigation.inventory',
    icon: Package,
    children: [
      { label: 'navigation.rawMaterials', path: '/inventory', module: 'INVENTORY' },
      { label: 'navigation.finishedGoods', path: '/finished-goods', module: 'FINISHED_GOODS' },
      { label: 'navigation.production', path: '/production', module: 'PRODUCTION' },
      { label: 'navigation.warehouse', path: '/warehouse', module: 'WAREHOUSE' },
    ],
  },
  {
    id: 'sales',
    label: 'navigation.sales',
    icon: Users,
    children: [
      { label: 'navigation.dealers', path: '/dealers', module: 'DEALERS' },
      { label: 'navigation.salesTargets', path: '/sales-targets', module: 'SALES_TARGETS' },
      { label: 'navigation.orders', path: '/orders', module: 'ORDERS' },
      { label: 'navigation.invoicing', path: '/invoicing', module: 'INVOICING' },
      { label: 'navigation.dispatch', path: '/dispatch', module: 'DISPATCH' },
      { label: 'navigation.collections', path: '/collections', module: 'COLLECTIONS' },
    ],
  },
  {
    id: 'finance',
    label: 'navigation.finance',
    icon: DollarSign,
    children: [
      { label: 'navigation.generalLedger', path: '/general-ledger', module: 'GENERAL_LEDGER' },
      { label: 'navigation.accountsPayable', path: '/accounts-payable', module: 'ACCOUNTS_PAYABLE' },
      { label: 'navigation.accountsReceivable', path: '/accounts-receivable', module: 'ACCOUNTS_RECEIVABLE' },
      { label: 'navigation.fixedAssets', path: '/fixed-assets', module: 'FIXED_ASSETS' },
      { label: 'navigation.costing', path: '/costing', module: 'COSTING' },
    ],
  },
  {
    id: 'hr',
    label: 'navigation.hr',
    icon: UserCheck,
    children: [
      { label: 'navigation.employees', path: '/employees', module: 'EMPLOYEE' },
      { label: 'navigation.attendance', path: '/attendance', module: 'ATTENDANCE' },
      { label: 'navigation.payroll', path: '/payroll', module: 'PAYROLL' },
    ],
  },
  {
    id: 'marketing',
    label: 'navigation.marketing',
    icon: Megaphone,
    children: [
      { label: 'navigation.marketingOps', path: '/marketing', module: 'MARKETING' },
      { label: 'navigation.crm', path: '/crm', module: 'CRM' },
    ],
  },
  {
    id: 'reports',
    label: 'navigation.reports',
    icon: BarChart,
    path: '/reports',
    module: 'REPORTS',
  },
  {
    id: 'admin',
    label: 'navigation.admin',
    icon: Settings,
    path: '/admin',
    module: 'ADMIN',
  },
];

export const MainLayout = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const location = useLocation();
  const { sidebarOpen, language, theme } = useSelector((state: RootState) => state.ui);
  const { user, permissions } = useSelector((state: RootState) => state.auth);
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['inventory', 'sales', 'finance', 'hr', 'marketing']);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Check if user has access to a module
  const hasModuleAccess = (module: string) => {
    const userRole = typeof user?.role === 'string' ? user.role : '';
    if (userRole === 'SUPER_ADMIN') return true;
    return permissions.some((p: any) => p.module === module && p.actions.includes('VIEW'));
  };

  // Filter navigation based on permissions
  const filteredNavigation = navigation.filter((item) => {
    if (item.module) return hasModuleAccess(item.module);
    if (item.children) return item.children.some((child) => hasModuleAccess(child.module));
    return true;
  });

  const toggleMenu = (menuId: string) => {
    setExpandedMenus((prev) =>
      prev.includes(menuId) ? prev.filter((id) => id !== menuId) : [...prev, menuId]
    );
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const toggleTheme = () => {
    // Theme toggle would be implemented with a theme slice
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen bg-gray-900 text-white transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-20'
        } lg:translate-x-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cargill-gold to-yellow-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-cargill-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <h1 className="text-xl font-bold text-white truncate">Cargill ERP</h1>
                <p className="text-xs text-cargill-gold">{t('common.animalFeedManagement')}</p>
              </div>
            )}
          </div>
          <button
            onClick={() => dispatch(setSidebarOpen(!sidebarOpen))}
            className="lg:hidden text-gray-400 hover:text-white p-2"
            aria-label={sidebarOpen ? t('common.collapseSidebar') : t('common.expandSidebar')}
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2" role="navigation" aria-label="Main navigation">
          {filteredNavigation.map((item) => {
            const isActive = location.pathname === item.path ||
              item.children?.some((child) => location.pathname === child.path);
            const isExpanded = expandedMenus.includes(item.id);
            const hasChildren = item.children && item.children.length > 0;

            if (hasChildren) {
              return (
                <div key={item.id}>
                  <button
                    onClick={() => toggleMenu(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                      isActive || isExpanded
                        ? 'bg-cargill-green/20 text-cargill-gold'
                        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }`}
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                      {sidebarOpen && <span className="font-medium truncate">{t(item.label)}</span>}
                    </div>
                    {sidebarOpen && (
                      <ChevronDown
                        className={`w-4 h-4 flex-shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                  {sidebarOpen && isExpanded && (
                    <div className="mt-1 ml-10 space-y-1 animate-slide-down">
                      {item.children
                        ?.filter((child) => hasModuleAccess(child.module))
                        .map((child) => (
                          <NavLink
                            key={child.path}
                            to={child.path}
                            className={({ isActive }) =>
                              `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                                isActive
                                  ? 'bg-cargill-green text-white'
                                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                              }`
                            }
                          >
                            <span className="w-5 h-5 flex-shrink-0" />
                            <span>{t(child.label)}</span>
                          </NavLink>
                        ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.id}
                to={item.path || '#'}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-cargill-green text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`
                }
              >
                <item.icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                {sidebarOpen && <span className="font-medium truncate">{t(item.label)}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* User info & language toggle */}
        <div className="p-4 border-t border-gray-800">
          {sidebarOpen ? (
            <div className="space-y-3">
              {/* Language & Theme */}
              <div className="flex items-center space-x-3">
                <select
                  value={language}
                  onChange={(e) => dispatch(setLanguage(e.target.value as 'en' | 'bn'))}
                  className="flex-1 bg-gray-800 border border-gray-700 text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cargill-green"
                >
                  <option value="en">English</option>
                  <option value="bn">বাংলা</option>
                </select>
                <button
                  onClick={toggleTheme}
                  className="p-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-300 hover:text-white transition-colors"
                  aria-label={theme === 'dark' ? t('common.lightMode') : t('common.darkMode')}
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>

              {/* User profile */}
              <div className="flex items-center space-x-3 p-2 bg-gray-800/50 rounded-lg">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cargill-gold to-yellow-600 flex items-center justify-center">
                  <span className="text-cargill-black font-bold text-sm">
                    {user?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                  <p className="text-xs text-cargill-gold capitalize">
                    {typeof user?.role === 'string' ? t(`roles.${user.role.toLowerCase()}`, user.role) : ''}
                  </p>
                </div>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="p-1 text-gray-400 hover:text-white rounded"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-3">
              <select
                value={language}
                onChange={(e) => dispatch(setLanguage(e.target.value as 'en' | 'bn'))}
                className="w-full bg-gray-800 border border-gray-700 text-white px-2 py-1.5 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-cargill-green"
              >
                <option value="en">EN</option>
                <option value="bn">BN</option>
              </select>
              <button
                onClick={toggleTheme}
                className="p-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-300 hover:text-white"
                aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div className={`lg:ml-20 transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : ''}`}>
        {/* Top header */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between h-16 px-4 lg:px-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-lg font-semibold text-gray-900 hidden sm:block">
                {t(`modules.${location.pathname.split('/')[1] || 'dashboard'}`, location.pathname.split('/')[1] ? location.pathname.split('/')[1].charAt(0).toUpperCase() + location.pathname.split('/')[1].slice(1) : 'Dashboard')}
              </h1>
            </div>

            <div className="flex items-center space-x-3">
              {/* Notifications */}
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </button>

              {/* User menu dropdown */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center space-x-2 p-1.5 hover:bg-gray-100 rounded-lg"
                  aria-label="User menu"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cargill-gold to-yellow-600 flex items-center justify-center">
                    <span className="text-cargill-black font-bold text-sm">
                      {user?.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <span className="hidden md:block text-sm font-medium text-gray-700">{user?.name}</span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50 animate-fade-in">
                      <div className="px-4 py-3 border-b border-gray-200">
                        <p className="font-medium text-gray-900">{user?.name}</p>
                        <p className="text-sm text-gray-500 capitalize">
                          {typeof user?.role === 'string' ? t(`roles.${user.role.toLowerCase()}`, user.role) : ''}
                        </p>
                      </div>
                      <NavLink
                        to="/profile"
                        className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <User className="w-4 h-4" />
                        <span>{t('common.profile')}</span>
                      </NavLink>
                      <NavLink
                        to="/settings"
                        className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Settings className="w-4 h-4" />
                        <span>{t('common.settings')}</span>
                      </NavLink>
                      <NavLink
                        to="/help"
                        className="flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <HelpCircle className="w-4 h-4" />
                        <span>{t('common.help')}</span>
                      </NavLink>
                      <div className="border-t border-gray-200 my-2" />
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{t('common.logout')}</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-6">
          <Outlet />
        </main>
      </div>

      {/* Notifications dropdown */}
      {notificationsOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setNotificationsOpen(false)} />
          <div className="fixed top-16 right-4 w-80 bg-white rounded-xl shadow-lg border border-gray-200 z-50 animate-fade-in">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">{t('common.notifications')}</h3>
              <button
                onClick={() => setNotificationsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto">
              <div className="p-4 text-center text-gray-500 text-sm">
                {t('common.noNotifications')}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};