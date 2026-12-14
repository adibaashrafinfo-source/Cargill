import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setCredentials, setUser, setPermissions, setLoading } from '../store/slices/authSlice';
import { mockApi } from '../services/mockApi';
import type { User, Permission } from '../types';

// Layouts
import { AuthLayout } from '../layouts/AuthLayout';
import { MainLayout } from '../layouts/MainLayout';

// Pages
import { LoginPage } from '../pages/auth/LoginPage';
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '../pages/auth/ResetPasswordPage';

// Module pages (placeholders for now)
import { PlaceholderPage } from '../pages/PlaceholderPage';
import { PurchaseManagementPage } from '../pages/inventory/purchase-management/PurchaseManagementPage';

// Protected route wrapper
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, user, permissions, loading } = useSelector(
    (state: RootState) => state.auth
  );
  const dispatch = useDispatch();

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('accessToken');
      const userStr = localStorage.getItem('user');
      const refreshToken = localStorage.getItem('refreshToken');

      if (token && userStr) {
        try {
          const user = JSON.parse(userStr);
          const rolePerms = (await mockApi.getPermissions()).find((r) => r.role === user.role);
          const permissions = rolePerms?.permissions || [];

          dispatch(setCredentials({ accessToken: token, refreshToken: refreshToken || '' }));
          dispatch(setUser(user));
          dispatch(setPermissions(permissions));
        } catch {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          localStorage.removeItem('user');
        }
      }
      dispatch(setLoading(false));
    };

    initAuth();
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-cargill-green border-t-transparent"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// Module access check wrapper
const ModuleRoute = ({
  module,
  action = 'VIEW',
  children
}: {
  module: string;
  action?: 'VIEW' | 'ADD' | 'EDIT' | 'DELETE' | 'APPROVE' | 'EXPORT' | 'PRINT';
  children: React.ReactNode;
}) => {
  const { permissions } = useSelector((state: RootState) => state.auth);

  const hasAccess = permissions.some(
    (p: Permission) => p.module === module && p.actions.includes(action)
  );

  // Super Admin has access to everything
  const isSuperAdmin = permissions.some(
    (p: Permission) => p.module === 'ADMIN' && p.actions.includes('APPROVE')
  );

  if (!hasAccess && !isSuperAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <svg className="mx-auto h-16 w-16 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h2 className="mt-4 text-xl font-semibold text-gray-900">Access Denied</h2>
          <p className="mt-2 text-gray-600">You don't have permission to access this module.</p>
          <p className="mt-1 text-sm text-gray-500">Required: {module} - {action}</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

// Route components with module protection
const DashboardRoute = () => (
  <ModuleRoute module="DASHBOARD">
    <DashboardPage />
  </ModuleRoute>
);

const InventoryRoute = () => (
  <ModuleRoute module="INVENTORY">
    <PlaceholderPage title="Raw Materials" module="INVENTORY" />
  </ModuleRoute>
);

const FinishedGoodsRoute = () => (
  <ModuleRoute module="FINISHED_GOODS">
    <PlaceholderPage title="Finished Goods" module="FINISHED_GOODS" />
  </ModuleRoute>
);

const ProductionRoute = () => (
  <ModuleRoute module="PRODUCTION">
    <PlaceholderPage title="Production" module="PRODUCTION" />
  </ModuleRoute>
);

const WarehouseRoute = () => (
  <ModuleRoute module="WAREHOUSE">
    <PlaceholderPage title="Warehouse" module="WAREHOUSE" />
  </ModuleRoute>
);

const DealersRoute = () => (
  <ModuleRoute module="DEALERS">
    <PlaceholderPage title="Dealers & Customers" module="DEALERS" />
  </ModuleRoute>
);

const SalesTargetsRoute = () => (
  <ModuleRoute module="SALES_TARGETS">
    <PlaceholderPage title="Sales Targets" module="SALES_TARGETS" />
  </ModuleRoute>
);

const OrdersRoute = () => (
  <ModuleRoute module="ORDERS">
    <PlaceholderPage title="Orders" module="ORDERS" />
  </ModuleRoute>
);

const InvoicingRoute = () => (
  <ModuleRoute module="INVOICING">
    <PlaceholderPage title="Invoicing & Challan" module="INVOICING" />
  </ModuleRoute>
);

const DispatchRoute = () => (
  <ModuleRoute module="DISPATCH">
    <PlaceholderPage title="Stock Deduction & Dispatch" module="DISPATCH" />
  </ModuleRoute>
);

const CollectionsRoute = () => (
  <ModuleRoute module="COLLECTIONS">
    <PlaceholderPage title="Payment Collection" module="COLLECTIONS" />
  </ModuleRoute>
);

const GeneralLedgerRoute = () => (
  <ModuleRoute module="GENERAL_LEDGER">
    <PlaceholderPage title="General Ledger" module="GENERAL_LEDGER" />
  </ModuleRoute>
);

const AccountsPayableRoute = () => (
  <ModuleRoute module="ACCOUNTS_PAYABLE">
    <PlaceholderPage title="Accounts Payable" module="ACCOUNTS_PAYABLE" />
  </ModuleRoute>
);

const AccountsReceivableRoute = () => (
  <ModuleRoute module="ACCOUNTS_RECEIVABLE">
    <PlaceholderPage title="Accounts Receivable" module="ACCOUNTS_RECEIVABLE" />
  </ModuleRoute>
);

const FixedAssetsRoute = () => (
  <ModuleRoute module="FIXED_ASSETS">
    <PlaceholderPage title="Fixed Assets" module="FIXED_ASSETS" />
  </ModuleRoute>
);

const CostingRoute = () => (
  <ModuleRoute module="COSTING">
    <PlaceholderPage title="Costing & Profitability" module="COSTING" />
  </ModuleRoute>
);

const EmployeeRoute = () => (
  <ModuleRoute module="EMPLOYEE">
    <PlaceholderPage title="Employee Management" module="EMPLOYEE" />
  </ModuleRoute>
);

const AttendanceRoute = () => (
  <ModuleRoute module="ATTENDANCE">
    <PlaceholderPage title="Attendance & Leave" module="ATTENDANCE" />
  </ModuleRoute>
);

const PayrollRoute = () => (
  <ModuleRoute module="PAYROLL">
    <PlaceholderPage title="Payroll Processing" module="PAYROLL" />
  </ModuleRoute>
);

const MarketingRoute = () => (
  <ModuleRoute module="MARKETING">
    <PlaceholderPage title="Marketing Operations" module="MARKETING" />
  </ModuleRoute>
);

const CRMRoute = () => (
  <ModuleRoute module="CRM">
    <PlaceholderPage title="CRM & Lead Management" module="CRM" />
  </ModuleRoute>
);

const ReportsRoute = () => (
  <ModuleRoute module="REPORTS">
    <PlaceholderPage title="MIS & Executive Reports" module="REPORTS" />
  </ModuleRoute>
);

const AdminRoute = () => (
  <ModuleRoute module="ADMIN">
    <PlaceholderPage title="System Administration" module="ADMIN" />
  </ModuleRoute>
);

const PurchaseRoute = () => (
  <ModuleRoute module="PURCHASE">
    <PurchaseManagementPage />
  </ModuleRoute>
);

// Create the router
export const router = createBrowserRouter([
  {
    path: '/',
    element: <ProtectedRoute><MainLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <DashboardRoute /> },
      { path: 'dashboard', element: <DashboardRoute /> },

      // Inventory & Production
      { path: 'inventory', element: <InventoryRoute /> },
      { path: 'finished-goods', element: <FinishedGoodsRoute /> },
      { path: 'production', element: <ProductionRoute /> },
      { path: 'warehouse', element: <WarehouseRoute /> },

      // Sales & Distribution
      { path: 'dealers', element: <DealersRoute /> },
      { path: 'sales-targets', element: <SalesTargetsRoute /> },
      { path: 'orders', element: <OrdersRoute /> },
      { path: 'invoicing', element: <InvoicingRoute /> },
      { path: 'dispatch', element: <DispatchRoute /> },
      { path: 'collections', element: <CollectionsRoute /> },

      // Finance & Accounts
      { path: 'general-ledger', element: <GeneralLedgerRoute /> },
      { path: 'accounts-payable', element: <AccountsPayableRoute /> },
      { path: 'accounts-receivable', element: <AccountsReceivableRoute /> },
      { path: 'fixed-assets', element: <FixedAssetsRoute /> },
      { path: 'costing', element: <CostingRoute /> },

      // HR & Payroll
      { path: 'employees', element: <EmployeeRoute /> },
      { path: 'attendance', element: <AttendanceRoute /> },
      { path: 'payroll', element: <PayrollRoute /> },

      // Marketing & CRM
      { path: 'marketing', element: <MarketingRoute /> },
      { path: 'crm', element: <CRMRoute /> },

      // Reports & Admin
      { path: 'reports', element: <ReportsRoute /> },
      { path: 'admin', element: <AdminRoute /> },
      { path: 'purchase', element: <PurchaseRoute /> },
    ],
  },
  {
    path: '/login',
    element: <AuthLayout><LoginPage /></AuthLayout>,
  },
  {
    path: '/forgot-password',
    element: <AuthLayout><ForgotPasswordPage /></AuthLayout>,
  },
  {
    path: '/reset-password',
    element: <AuthLayout><ResetPasswordPage /></AuthLayout>,
  },
  {
    path: '*',
    element: <ProtectedRoute><MainLayout><NotFoundPage /></MainLayout></ProtectedRoute>,
  },
]);

export default router;