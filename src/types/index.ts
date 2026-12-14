export type UserRole =
  | 'SUPER_ADMIN'
  | 'ADMIN'
  | 'MANAGEMENT'
  | 'ACCOUNTS_MANAGER'
  | 'STORE_MANAGER'
  | 'SALES_MANAGER'
  | 'REGIONAL_AREA_MANAGER'
  | 'MARKETING_OFFICER'
  | 'POS_OPERATOR';

export type PermissionAction =
  | 'VIEW'
  | 'ADD'
  | 'EDIT'
  | 'DELETE'
  | 'APPROVE'
  | 'EXPORT'
  | 'PRINT';

export type ModuleName =
  | 'DASHBOARD'
  | 'RAW_MATERIALS'
  | 'FINISHED_GOODS'
  | 'PRODUCTION'
  | 'WAREHOUSE'
  | 'DEALER_MANAGEMENT'
  | 'SALES_TARGETS'
  | 'ORDER_MANAGEMENT'
  | 'INVOICING'
  | 'STOCK_DISPATCH'
  | 'PAYMENT_COLLECTION'
  | 'CHART_OF_ACCOUNTS'
  | 'ACCOUNTS_PAYABLE'
  | 'ACCOUNTS_RECEIVABLE'
  | 'FIXED_ASSETS'
  | 'COSTING_PROFITABILITY'
  | 'EMPLOYEE_MANAGEMENT'
  | 'ATTENDANCE_LEAVE'
  | 'PAYROLL'
  | 'MARKETING_OPERATIONS'
  | 'CRM_LEAD_MANAGEMENT'
  | 'MIS_REPORTS'
  | 'SYSTEM_ADMIN'
  | 'INTEGRATION_API';

export interface Permission {
  module: ModuleName;
  actions: PermissionAction[];
}

export interface RolePermissions {
  role: UserRole;
  permissions: Permission[];
}

export interface User {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  department?: string;
  designation?: string;
  branchId?: string;
  warehouseId?: string;
  reportingTo?: string;
  avatar?: string;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  permissions: Permission[];
}

export interface OfficerHierarchyLevel {
  id: string;
  name: string;
  level: number;
  parentId?: string;
  children?: OfficerHierarchyLevel[];
}

export const OFFICER_HIERARCHY: OfficerHierarchyLevel[] = [
  {
    id: 'MO',
    name: 'Marketing Officer',
    level: 1,
  },
  {
    id: 'ASM',
    name: 'Area Sales Manager',
    level: 2,
    parentId: 'MO',
  },
  {
    id: 'RSM',
    name: 'Regional Sales Manager',
    level: 3,
    parentId: 'ASM',
  },
  {
    id: 'DSM',
    name: 'Divisional Sales Manager',
    level: 4,
    parentId: 'RSM',
  },
  {
    id: 'SM',
    name: 'Sales Manager',
    level: 5,
    parentId: 'DSM',
  },
  {
    id: 'NSM',
    name: 'National Sales Manager',
    level: 6,
    parentId: 'SM',
  },
  {
    id: 'GM_DGM',
    name: 'General Manager / Deputy General Manager',
    level: 7,
    parentId: 'NSM',
  },
  {
    id: 'HEAD_MARKETING',
    name: 'Head of Marketing',
    level: 8,
    parentId: 'GM_DGM',
  },
];

export const ROLE_PERMISSIONS: RolePermissions[] = [
  {
    role: 'SUPER_ADMIN',
    permissions: Object.values({
      DASHBOARD: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      RAW_MATERIALS: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      FINISHED_GOODS: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      PRODUCTION: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      WAREHOUSE: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      DEALER_MANAGEMENT: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      SALES_TARGETS: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      ORDER_MANAGEMENT: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      INVOICING: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      STOCK_DISPATCH: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      PAYMENT_COLLECTION: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      CHART_OF_ACCOUNTS: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      ACCOUNTS_PAYABLE: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      ACCOUNTS_RECEIVABLE: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      FIXED_ASSETS: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      COSTING_PROFITABILITY: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      EMPLOYEE_MANAGEMENT: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      ATTENDANCE_LEAVE: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      PAYROLL: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      MARKETING_OPERATIONS: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      CRM_LEAD_MANAGEMENT: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      MIS_REPORTS: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      SYSTEM_ADMIN: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
      INTEGRATION_API: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'],
    }).flatMap((actions, module) => ({ module: module as ModuleName, actions })),
  },
  {
    role: 'ADMIN',
    permissions: [
      { module: 'DASHBOARD', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'RAW_MATERIALS', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'FINISHED_GOODS', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'PRODUCTION', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'WAREHOUSE', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'DEALER_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'SALES_TARGETS', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'ORDER_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'INVOICING', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'STOCK_DISPATCH', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'PAYMENT_COLLECTION', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'CHART_OF_ACCOUNTS', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'ACCOUNTS_PAYABLE', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'ACCOUNTS_RECEIVABLE', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'FIXED_ASSETS', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'COSTING_PROFITABILITY', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'EMPLOYEE_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'ATTENDANCE_LEAVE', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'PAYROLL', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'MARKETING_OPERATIONS', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'CRM_LEAD_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'MIS_REPORTS', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'SYSTEM_ADMIN', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'INTEGRATION_API', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
    ],
  },
  {
    role: 'MANAGEMENT',
    permissions: [
      { module: 'DASHBOARD', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'RAW_MATERIALS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'FINISHED_GOODS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'PRODUCTION', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'WAREHOUSE', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'DEALER_MANAGEMENT', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'SALES_TARGETS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'ORDER_MANAGEMENT', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'INVOICING', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'STOCK_DISPATCH', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'PAYMENT_COLLECTION', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'CHART_OF_ACCOUNTS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'ACCOUNTS_PAYABLE', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'ACCOUNTS_RECEIVABLE', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'FIXED_ASSETS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'COSTING_PROFITABILITY', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'EMPLOYEE_MANAGEMENT', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'ATTENDANCE_LEAVE', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'PAYROLL', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'MARKETING_OPERATIONS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'CRM_LEAD_MANAGEMENT', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'MIS_REPORTS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'SYSTEM_ADMIN', actions: ['VIEW'] },
      { module: 'INTEGRATION_API', actions: ['VIEW'] },
    ],
  },
  {
    role: 'ACCOUNTS_MANAGER',
    permissions: [
      { module: 'DASHBOARD', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'CHART_OF_ACCOUNTS', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'ACCOUNTS_PAYABLE', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'ACCOUNTS_RECEIVABLE', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'FIXED_ASSETS', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'COSTING_PROFITABILITY', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'PAYMENT_COLLECTION', actions: ['VIEW', 'ADD', 'EDIT', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'INVOICING', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'MIS_REPORTS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
    ],
  },
  {
    role: 'STORE_MANAGER',
    permissions: [
      { module: 'DASHBOARD', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'RAW_MATERIALS', actions: ['VIEW', 'ADD', 'EDIT', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'FINISHED_GOODS', actions: ['VIEW', 'ADD', 'EDIT', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'WAREHOUSE', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'PRODUCTION', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'STOCK_DISPATCH', actions: ['VIEW', 'ADD', 'EDIT', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'MIS_REPORTS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
    ],
  },
  {
    role: 'SALES_MANAGER',
    permissions: [
      { module: 'DASHBOARD', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'DEALER_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'SALES_TARGETS', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'ORDER_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'INVOICING', actions: ['VIEW', 'ADD', 'EDIT', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'STOCK_DISPATCH', actions: ['VIEW', 'ADD', 'EDIT', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'PAYMENT_COLLECTION', actions: ['VIEW', 'ADD', 'EDIT', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'CRM_LEAD_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'MARKETING_OPERATIONS', actions: ['VIEW', 'ADD', 'EDIT', 'EXPORT', 'PRINT'] },
      { module: 'MIS_REPORTS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
    ],
  },
  {
    role: 'REGIONAL_AREA_MANAGER',
    permissions: [
      { module: 'DASHBOARD', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'DEALER_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'SALES_TARGETS', actions: ['VIEW', 'ADD', 'EDIT', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'ORDER_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'INVOICING', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'STOCK_DISPATCH', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'PAYMENT_COLLECTION', actions: ['VIEW', 'ADD', 'EDIT', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'CRM_LEAD_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'MARKETING_OPERATIONS', actions: ['VIEW', 'ADD', 'EDIT', 'EXPORT', 'PRINT'] },
      { module: 'MIS_REPORTS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
    ],
  },
  {
    role: 'MARKETING_OFFICER',
    permissions: [
      { module: 'DASHBOARD', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'DEALER_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'EXPORT', 'PRINT'] },
      { module: 'SALES_TARGETS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'ORDER_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'EXPORT', 'PRINT'] },
      { module: 'INVOICING', actions: ['VIEW', 'EXPORT', 'PRINT'] },
      { module: 'PAYMENT_COLLECTION', actions: ['VIEW', 'ADD', 'EDIT', 'EXPORT', 'PRINT'] },
      { module: 'CRM_LEAD_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT', 'EXPORT', 'PRINT'] },
      { module: 'MARKETING_OPERATIONS', actions: ['VIEW', 'ADD', 'EDIT', 'DELETE', 'APPROVE', 'EXPORT', 'PRINT'] },
      { module: 'MIS_REPORTS', actions: ['VIEW', 'EXPORT', 'PRINT'] },
    ],
  },
  {
    role: 'POS_OPERATOR',
    permissions: [
      { module: 'DASHBOARD', actions: ['VIEW'] },
      { module: 'ORDER_MANAGEMENT', actions: ['VIEW', 'ADD', 'EDIT'] },
      { module: 'INVOICING', actions: ['VIEW', 'ADD', 'EDIT', 'PRINT'] },
      { module: 'PAYMENT_COLLECTION', actions: ['VIEW', 'ADD', 'EDIT', 'PRINT'] },
      { module: 'DEALER_MANAGEMENT', actions: ['VIEW'] },
      { module: 'MIS_REPORTS', actions: ['VIEW'] },
    ],
  },
];

export const MODULE_LABELS: Record<ModuleName, { en: string; bn: string }> = {
  DASHBOARD: { en: 'Dashboard', bn: 'ড্যাশবোর্ড' },
  RAW_MATERIALS: { en: 'Raw Materials', bn: 'কাঁচামাল' },
  FINISHED_GOODS: { en: 'Finished Goods', bn: 'তैयার পণ্য' },
  PRODUCTION: { en: 'Production', bn: 'উৎপাদন' },
  WAREHOUSE: { en: 'Warehouse', bn: 'গোদাম' },
  DEALER_MANAGEMENT: { en: 'Dealer Management', bn: 'ডিলার ব্যবস্থাপনা' },
  SALES_TARGETS: { en: 'Sales Targets', bn: 'বিক্রয় লক্ষ্যমাত্রা' },
  ORDER_MANAGEMENT: { en: 'Order Management', bn: 'অর্ডার ব্যবস্থাপনা' },
  INVOICING: { en: 'Invoicing', bn: 'চালান ও ইনভয়েস' },
  STOCK_DISPATCH: { en: 'Stock Dispatch', bn: 'স্টক প্রেরণ' },
  PAYMENT_COLLECTION: { en: 'Payment Collection', bn: 'পেমেন্ট সংগ্রহ' },
  CHART_OF_ACCOUNTS: { en: 'Chart of Accounts', bn: 'হিসাবের চার্ট' },
  ACCOUNTS_PAYABLE: { en: 'Accounts Payable', bn: 'বায্য হিসাব' },
  ACCOUNTS_RECEIVABLE: { en: 'Accounts Receivable', bn: 'আয় হিসাব' },
  FIXED_ASSETS: { en: 'Fixed Assets', bn: 'স্থায়ী সম্পদ' },
  COSTING_PROFITABILITY: { en: 'Costing & Profitability', bn: 'বatosis এবং লাভক্ষমতা' },
  EMPLOYEE_MANAGEMENT: { en: 'Employee Management', bn: 'কর্মচারী ব্যবস্থাপনা' },
  ATTENDANCE_LEAVE: { en: 'Attendance & Leave', bn: 'উপস্থিতি ও ছুটি' },
  PAYROLL: { en: 'Payroll', bn: 'বেতন প্রক্রিয়া' },
  MARKETING_OPERATIONS: { en: 'Marketing Operations', bn: 'মার্কেটিং অপারেশন' },
  CRM_LEAD_MANAGEMENT: { en: 'CRM & Lead Management', bn: 'সিআরএম ও লিড ব্যবস্থাপনা' },
  MIS_REPORTS: { en: 'MIS Reports', bn: 'এমআইএস রিপোর্ট' },
  SYSTEM_ADMIN: { en: 'System Administration', bn: 'সিস্টেম প্রশাসন' },
  INTEGRATION_API: { en: 'Integration & API', bn: 'ইন্টিগ্রেশন ও এপিআই' },
};

export const ROLE_LABELS: Record<UserRole, { en: string; bn: string }> = {
  SUPER_ADMIN: { en: 'Super Admin', bn: 'সুপার অ্যাডমিন' },
  ADMIN: { en: 'Admin', bn: 'অ্যাডমিন' },
  MANAGEMENT: { en: 'Management', bn: 'ব্যবস্থাপনা' },
  ACCOUNTS_MANAGER: { en: 'Accounts Manager', bn: 'হিসাব ব্যবস্থাপক' },
  STORE_MANAGER: { en: 'Store Manager', bn: 'স্টোর ম্যানেজার' },
  SALES_MANAGER: { en: 'Sales Manager', bn: 'বিক্রয় ম্যানেজার' },
  REGIONAL_AREA_MANAGER: { en: 'Regional/Area Manager', bn: 'আঞ্চলিক/এরিয়া ম্যানেজার' },
  MARKETING_OFFICER: { en: 'Marketing Officer', bn: 'মার্কেটিং অফিসার' },
  POS_OPERATOR: { en: 'POS Operator', bn: 'পিওএস অপারেটর' },
};

export const PERMISSION_ACTION_LABELS: Record<PermissionAction, { en: string; bn: string }> = {
  VIEW: { en: 'View', bn: 'দেখুন' },
  ADD: { en: 'Add', bn: 'যোগ করুন' },
  EDIT: { en: 'Edit', bn: 'সম্পাদনা' },
  DELETE: { en: 'Delete', bn: 'মুছুন' },
  APPROVE: { en: 'Approve', bn: 'অনুমোদন' },
  EXPORT: { en: 'Export', bn: 'নির्यात' },
  PRINT: { en: 'Print', bn: 'প্রিন্ট' },
};