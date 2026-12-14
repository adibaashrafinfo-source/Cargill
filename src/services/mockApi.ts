import type { User, UserRole, Permission, OfficerHierarchyLevel } from '../types';
import { ROLE_PERMISSIONS, OFFICER_HIERARCHY, ROLE_LABELS, MODULE_LABELS } from '../types';

// Mock raw materials database
const mockRawMaterials: any[] = [
  {
    id: 'RM001',
    code: 'RM-MAIZE',
    name: 'Maize (Corn)',
    category: 'Grains',
    unit: 'MT',
    specification: 'Moisture max 14%, Protein min 8%',
    reorderLevel: 500,
    currentStock: 1250,
    unitCost: 28000,
    supplier: 'SUP001',
    status: 'Active',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-11-20T00:00:00Z',
  },
  {
    id: 'RM002',
    code: 'RM-SOYBEAN',
    name: 'Soybean Meal',
    category: 'Protein Sources',
    unit: 'MT',
    specification: 'Protein min 46%, Fiber max 7%',
    reorderLevel: 300,
    currentStock: 850,
    unitCost: 45000,
    supplier: 'SUP002',
    status: 'Active',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-11-18T00:00:00Z',
  },
  {
    id: 'RM003',
    code: 'RM-WHEAT',
    name: 'Wheat Bran',
    category: 'By-Products',
    unit: 'MT',
    specification: 'Fiber max 12%, Moisture max 13%',
    reorderLevel: 200,
    currentStock: 450,
    unitCost: 18000,
    supplier: 'SUP001',
    status: 'Active',
    createdAt: '2024-02-10T00:00:00Z',
    updatedAt: '2024-11-22T00:00:00Z',
  },
  {
    id: 'RM004',
    code: 'RM-DCP',
    name: 'Dicalcium Phosphate',
    category: 'Minerals',
    unit: 'MT',
    specification: 'P min 18%, Ca min 22%',
    reorderLevel: 50,
    currentStock: 120,
    unitCost: 65000,
    supplier: 'SUP003',
    status: 'Active',
    createdAt: '2024-02-10T00:00:00Z',
    updatedAt: '2024-11-15T00:00:00Z',
  },
  {
    id: 'RM005',
    code: 'RM-LYSINE',
    name: 'L-Lysine HCl',
    category: 'Additives',
    unit: 'KG',
    specification: 'Purity min 98.5%',
    reorderLevel: 1000,
    currentStock: 2500,
    unitCost: 180,
    supplier: 'SUP004',
    status: 'Active',
    createdAt: '2024-03-01T00:00:00Z',
    updatedAt: '2024-11-25T00:00:00Z',
  },
];

// Mock suppliers database
const mockSuppliers: any[] = [
  {
    id: 'SUP001',
    name: 'National Grains Ltd.',
    email: 'orders@nationalgrains.com',
    phone: '+8801712345600',
    address: 'Tejgaon, Dhaka',
    contactPerson: 'Mr. Alam',
    paymentTerms: 'Net 30',
    rating: 4.5,
    status: 'Active',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-11-01T00:00:00Z',
  },
  {
    id: 'SUP002',
    name: 'Protein Products Bangladesh',
    email: 'sales@proteinbd.com',
    phone: '+8801712345601',
    address: 'Gazipur, Dhaka',
    contactPerson: 'Ms. Sultana',
    paymentTerms: 'Net 45',
    rating: 4.2,
    status: 'Active',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-11-01T00:00:00Z',
  },
  {
    id: 'SUP003',
    name: 'Mineral Solutions Ltd.',
    email: 'info@mineralsol.com',
    phone: '+8801712345602',
    address: 'Narayanganj',
    contactPerson: 'Mr. Hasan',
    paymentTerms: 'Net 30',
    rating: 4.7,
    status: 'Active',
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-11-01T00:00:00Z',
  },
  {
    id: 'SUP004',
    name: 'Feed Additives International',
    email: 'orders@fai-bd.com',
    phone: '+8801712345603',
    address: 'Chittagong',
    contactPerson: 'Mr. Karim',
    paymentTerms: 'Net 60',
    rating: 4.0,
    status: 'Active',
    createdAt: '2024-03-01T00:00:00Z',
    updatedAt: '2024-11-01T00:00:00Z',
  },
];

// Mock Purchase Requisitions
const mockPurchaseRequisitions: any[] = [
  {
    id: 'PR-2024-001',
    prNumber: 'PR-2024-001',
    date: '2024-11-15',
    requestedBy: 'EMP005',
    department: 'Warehouse',
    warehouseId: 'WH001',
    items: [
      { id: '1', materialId: 'RM001', materialCode: 'RM-MAIZE', materialName: 'Maize (Corn)', qty: 500, unit: 'MT', estimatedRate: 28000, estimatedAmount: 14000000 },
      { id: '2', materialId: 'RM002', materialCode: 'RM-SOYBEAN', materialName: 'Soybean Meal', qty: 300, unit: 'MT', estimatedRate: 45000, estimatedAmount: 13500000 },
    ],
    totalEstimatedAmount: 27500000,
    priority: 'High',
    status: 'Approved',
    approvedBy: 'EMP004',
    approvedAt: '2024-11-16T10:30:00Z',
    notes: 'Urgent requirement for Q4 production',
    createdAt: '2024-11-15T09:00:00Z',
    updatedAt: '2024-11-16T10:30:00Z',
  },
  {
    id: 'PR-2024-002',
    prNumber: 'PR-2024-002',
    date: '2024-11-18',
    requestedBy: 'EMP005',
    department: 'Warehouse',
    warehouseId: 'WH001',
    items: [
      { id: '1', materialId: 'RM003', materialCode: 'RM-WHEAT', materialName: 'Wheat Bran', qty: 200, unit: 'MT', estimatedRate: 18000, estimatedAmount: 3600000 },
      { id: '2', materialId: 'RM004', materialCode: 'RM-DCP', materialName: 'Dicalcium Phosphate', qty: 50, unit: 'MT', estimatedRate: 65000, estimatedAmount: 3250000 },
    ],
    totalEstimatedAmount: 6850000,
    priority: 'Medium',
    status: 'Pending',
    notes: 'Regular replenishment',
    createdAt: '2024-11-18T11:00:00Z',
    updatedAt: '2024-11-18T11:00:00Z',
  },
  {
    id: 'PR-2024-003',
    prNumber: 'PR-2024-003',
    date: '2024-11-20',
    requestedBy: 'EMP005',
    department: 'Warehouse',
    warehouseId: 'WH001',
    items: [
      { id: '1', materialId: 'RM005', materialCode: 'RM-LYSINE', materialName: 'L-Lysine HCl', qty: 1000, unit: 'KG', estimatedRate: 180, estimatedAmount: 180000 },
    ],
    totalEstimatedAmount: 180000,
    priority: 'Low',
    status: 'Draft',
    notes: 'Additive restocking',
    createdAt: '2024-11-20T14:00:00Z',
    updatedAt: '2024-11-20T14:00:00Z',
  },
];

// Mock Purchase Orders
const mockPurchaseOrders: any[] = [
  {
    id: 'PO-2024-001',
    poNumber: 'PO-2024-001',
    prId: 'PR-2024-001',
    date: '2024-11-17',
    supplierId: 'SUP001',
    supplierName: 'National Grains Ltd.',
    warehouseId: 'WH001',
    items: [
      { id: '1', materialId: 'RM001', materialCode: 'RM-MAIZE', materialName: 'Maize (Corn)', qty: 500, unit: 'MT', rate: 27500, amount: 13750000 },
      { id: '2', materialId: 'RM002', materialCode: 'RM-SOYBEAN', materialName: 'Soybean Meal', qty: 300, unit: 'MT', rate: 44500, amount: 13350000 },
    ],
    totalAmount: 27100000,
    taxAmount: 4065000,
    grandTotal: 31165000,
    paymentTerms: 'Net 30',
    deliveryDate: '2024-11-25',
    status: 'Sent',
    sentAt: '2024-11-17T15:00:00Z',
    acknowledgedAt: null,
    createdAt: '2024-11-17T14:30:00Z',
    updatedAt: '2024-11-17T15:00:00Z',
  },
  {
    id: 'PO-2024-002',
    poNumber: 'PO-2024-002',
    prId: 'PR-2024-002',
    date: '2024-11-19',
    supplierId: 'SUP001',
    supplierName: 'National Grains Ltd.',
    warehouseId: 'WH001',
    items: [
      { id: '1', materialId: 'RM003', materialCode: 'RM-WHEAT', materialName: 'Wheat Bran', qty: 200, unit: 'MT', rate: 17800, amount: 3560000 },
    ],
    totalAmount: 3560000,
    taxAmount: 534000,
    grandTotal: 4094000,
    paymentTerms: 'Net 30',
    deliveryDate: '2024-11-28',
    status: 'Acknowledged',
    sentAt: '2024-11-19T10:00:00Z',
    acknowledgedAt: '2024-11-19T16:30:00Z',
    createdAt: '2024-11-19T09:30:00Z',
    updatedAt: '2024-11-19T16:30:00Z',
  },
];

// Mock GRNs (Goods Receipt Notes)
const mockGRNs: any[] = [
  {
    id: 'GRN-2024-001',
    grnNumber: 'GRN-2024-001',
    poId: 'PO-2024-001',
    date: '2024-11-24',
    supplierId: 'SUP001',
    supplierName: 'National Grains Ltd.',
    warehouseId: 'WH001',
    receivedBy: 'EMP005',
    items: [
      { id: '1', materialId: 'RM001', materialCode: 'RM-MAIZE', materialName: 'Maize (Corn)', orderedQty: 500, receivedQty: 495, unit: 'MT', rate: 27500, amount: 13612500, batchNo: 'BTH-MAIZE-20241124', mfgDate: '2024-11-01', expDate: '2025-05-01', qualityStatus: 'Passed' },
      { id: '2', materialId: 'RM002', materialCode: 'RM-SOYBEAN', materialName: 'Soybean Meal', orderedQty: 300, receivedQty: 300, unit: 'MT', rate: 44500, amount: 13350000, batchNo: 'BTH-SOYA-20241124', mfgDate: '2024-11-10', expDate: '2025-05-10', qualityStatus: 'Passed' },
    ],
    totalReceivedQty: 795,
    totalAmount: 26962500,
    taxAmount: 4044375,
    grandTotal: 31006875,
    vehicleNo: 'DM-TRUCK-001',
    driverName: 'Rahim Mia',
    challanNo: 'CHL-2024-00123',
    status: 'Completed',
    qualityCheckedBy: 'EMP005',
    qualityCheckedAt: '2024-11-24T14:30:00Z',
    createdAt: '2024-11-24T10:00:00Z',
    updatedAt: '2024-11-24T14:30:00Z',
  },
  {
    id: 'GRN-2024-002',
    grnNumber: 'GRN-2024-002',
    poId: 'PO-2024-002',
    date: '2024-11-27',
    supplierId: 'SUP001',
    supplierName: 'National Grains Ltd.',
    warehouseId: 'WH001',
    receivedBy: 'EMP005',
    items: [
      { id: '1', materialId: 'RM003', materialCode: 'RM-WHEAT', materialName: 'Wheat Bran', orderedQty: 200, receivedQty: 200, unit: 'MT', rate: 17800, amount: 3560000, batchNo: 'BTH-WHEAT-20241127', mfgDate: '2024-11-20', expDate: '2025-05-20', qualityStatus: 'Passed' },
    ],
    totalReceivedQty: 200,
    totalAmount: 3560000,
    taxAmount: 534000,
    grandTotal: 4094000,
    vehicleNo: 'DM-TRUCK-002',
    driverName: 'Karim Ali',
    challanNo: 'CHL-2024-00124',
    status: 'Quality Check',
    qualityCheckedBy: null,
    qualityCheckedAt: null,
    createdAt: '2024-11-27T09:30:00Z',
    updatedAt: '2024-11-27T09:30:00Z',
  },
];

// Mock dealers database
const mockDealers: any[] = [
  {
    id: 'DL001',
    employeeId: 'DEA001',
    name: 'Rahim Trading Co.',
    email: 'rahim@trading.com',
    phone: '+8801712345670',
    address: 'Dhaka, Bangladesh',
    territory: 'Dhaka Division',
    creditLimit: 500000,
    status: 'Active',
    createdAt: '2024-03-15T00:00:00Z',
    updatedAt: '2024-06-20T00:00:00Z',
  },
  {
    id: 'DL002',
    employeeId: 'DEA002',
    name: 'Bay Agro Industries',
    email: 'bayagro@bd.com',
    phone: '+8801712345671',
    address: 'Chittagong, Bangladesh',
    territory: 'Chittagong Division',
    creditLimit: 350000,
    status: 'Active',
    createdAt: '2024-04-10T00:00:00Z',
    updatedAt: '2024-07-12T00:00:00Z',
  },
  {
    id: 'DL003',
    employeeId: 'DEA003',
    name: 'Sonar Bangla Feed',
    email: 'sonar@feed.com',
    phone: '+8801712345672',
    address: 'Khulna, Bangladesh',
    territory: 'Khulna Division',
    creditLimit: 200000,
    status: 'Inactive',
    createdAt: '2024-05-20T00:00:00Z',
    updatedAt: '2024-08-05T00:00:00Z',
  },
  {
    id: 'DL004',
    employeeId: 'DEA004',
    name: 'Green Valley Agro',
    email: 'greenvalley@bd.com',
    phone: '+8801712345673',
    address: 'Rajshahi, Bangladesh',
    territory: 'Rajshahi Division',
    creditLimit: 450000,
    status: 'Suspended',
    createdAt: '2024-06-05T00:00:00Z',
    updatedAt: '2024-09-18T00:00:00Z',
  },
  {
    id: 'DL005',
    employeeId: 'DEA005',
    name: 'City Traders',
    email: 'city@traders.com',
    phone: '+8801712345674',
    address: 'Sylhet, Bangladesh',
    territory: 'Sylhet Division',
    creditLimit: 150000,
    status: 'Active',
    createdAt: '2024-07-15T00:00:00Z',
    updatedAt: '2024-10-22T00:00:00Z',
  },
];

// Mock users database
const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    employeeId: 'EMP001',
    name: 'Md. Rahim Uddin',
    email: 'superadmin@cargill.com',
    password: 'admin123',
    phone: '+8801712345678',
    role: 'SUPER_ADMIN',
    department: 'IT',
    designation: 'System Administrator',
    branchId: 'HO',
    warehouseId: 'WH001',
    isActive: true,
    lastLogin: new Date().toISOString(),
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    employeeId: 'EMP002',
    name: 'Fatema Begum',
    email: 'admin@cargill.com',
    password: 'admin123',
    phone: '+8801712345679',
    role: 'ADMIN',
    department: 'Administration',
    designation: 'Admin Manager',
    branchId: 'HO',
    warehouseId: 'WH001',
    isActive: true,
    lastLogin: new Date().toISOString(),
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    employeeId: 'EMP003',
    name: 'Karim Hossain',
    email: 'management@cargill.com',
    password: 'admin123',
    phone: '+8801712345680',
    role: 'MANAGEMENT',
    department: 'Management',
    designation: 'Director Operations',
    branchId: 'HO',
    isActive: true,
    lastLogin: new Date().toISOString(),
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    employeeId: 'EMP004',
    name: 'Ayesha Rahman',
    email: 'accounts@cargill.com',
    password: 'admin123',
    phone: '+8801712345681',
    role: 'ACCOUNTS_MANAGER',
    department: 'Finance',
    designation: 'Accounts Manager',
    branchId: 'HO',
    isActive: true,
    lastLogin: new Date().toISOString(),
    createdAt: '2024-01-04T00:00:00Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '5',
    employeeId: 'EMP005',
    name: 'Rashid Ahmed',
    email: 'store@cargill.com',
    password: 'admin123',
    phone: '+8801712345682',
    role: 'STORE_MANAGER',
    department: 'Warehouse',
    designation: 'Store Manager',
    branchId: 'BR001',
    warehouseId: 'WH001',
    isActive: true,
    lastLogin: new Date().toISOString(),
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '6',
    employeeId: 'EMP006',
    name: 'Nasir Uddin',
    email: 'sales@cargill.com',
    password: 'admin123',
    phone: '+8801712345683',
    role: 'SALES_MANAGER',
    department: 'Sales',
    designation: 'Sales Manager',
    branchId: 'BR001',
    isActive: true,
    lastLogin: new Date().toISOString(),
    createdAt: '2024-01-06T00:00:00Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '7',
    employeeId: 'EMP007',
    name: 'Sultana Parvin',
    email: 'regional@cargill.com',
    password: 'admin123',
    phone: '+8801712345684',
    role: 'REGIONAL_AREA_MANAGER',
    department: 'Sales',
    designation: 'Regional Manager - Dhaka',
    branchId: 'BR001',
    isActive: true,
    lastLogin: new Date().toISOString(),
    createdAt: '2024-01-07T00:00:00Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '8',
    employeeId: 'EMP008',
    name: 'Mohammad Ali',
    email: 'marketing@cargill.com',
    password: 'admin123',
    phone: '+8801712345685',
    role: 'MARKETING_OFFICER',
    department: 'Marketing',
    designation: 'Marketing Officer',
    branchId: 'BR001',
    reportingTo: 'EMP007',
    isActive: true,
    lastLogin: new Date().toISOString(),
    createdAt: '2024-01-08T00:00:00Z',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '9',
    employeeId: 'EMP009',
    name: 'Shamima Akter',
    email: 'pos@cargill.com',
    password: 'admin123',
    phone: '+8801712345686',
    role: 'POS_OPERATOR',
    department: 'Sales',
    designation: 'POS Operator',
    branchId: 'BR001',
    isActive: true,
    lastLogin: new Date().toISOString(),
    createdAt: '2024-01-09T00:00:00Z',
    updatedAt: new Date().toISOString(),
  },
];

// Generate unique IDs
const generateId = () => `DL${String(mockDealers.length + 1).padStart(3, '0')}`;

// Generate JWT-like tokens
const generateToken = (payload: object, expiresIn: string = '1h'): string => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = btoa(JSON.stringify({ ...payload, exp: Date.now() + (expiresIn === '1h' ? 3600000 : 86400000) }));
  const signature = btoa('mock-signature');
  return `${header}.${body}.${signature}`;
};

const generateRefreshToken = (): string => {
  return `refresh_${Date.now()}_${Math.random().toString(36).substr(2, 16)}`;
};

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApi = {
  async login(email: string, password: string, rememberMe: boolean = false) {
    await delay(800);

    const userRecord = mockUsers.find((u) => u.email === email && u.password === password);
    if (!userRecord) {
      throw new Error('Invalid email or password');
    }

    if (!userRecord.isActive) {
      throw new Error('Account is deactivated. Contact administrator.');
    }

    const { password: _, ...user } = userRecord;
    const rolePerms = ROLE_PERMISSIONS.find((r) => r.role === user.role);
    const permissions = rolePerms?.permissions || [];

    const accessToken = generateToken({ userId: user.id, role: user.role }, rememberMe ? '7d' : '1h');
    const refreshToken = generateRefreshToken();

    // Store in localStorage for persistence
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('user', JSON.stringify(user));

    return { user, accessToken, refreshToken, permissions };
  },

  async logout() {
    await delay(300);
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    return { success: true };
  },

  async getProfile() {
    await delay(300);
    const userStr = localStorage.getItem('user');
    if (!userStr) throw new Error('Not authenticated');
    return JSON.parse(userStr);
  },

  async refreshAccessToken(refreshToken: string) {
    await delay(300);
    const userStr = localStorage.getItem('user');
    if (!userStr) throw new Error('Session expired');
    const user = JSON.parse(userStr);
    const newAccessToken = generateToken({ userId: user.id, role: user.role });
    localStorage.setItem('accessToken', newAccessToken);
    return { accessToken: newAccessToken, refreshToken };
  },

  async getUsers() {
    await delay(500);
    return mockUsers.map(({ password, ...user }) => user);
  },

  async getUserById(id: string) {
    await delay(300);
    const user = mockUsers.find((u) => u.id === id);
    if (!user) throw new Error('User not found');
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },

  async getRoles() {
    await delay(200);
    return Object.entries(ROLE_LABELS).map(([key, value]) => ({
      id: key,
      ...value,
    }));
  },

  async getPermissions() {
    await delay(200);
    return ROLE_PERMISSIONS;
  },

  async getOfficerHierarchy() {
    await delay(200);
    return OFFICER_HIERARCHY;
  },

  async getModules() {
    await delay(200);
    return Object.entries(MODULE_LABELS).map(([key, value]) => ({
      id: key,
      ...value,
    }));
  },

  // Dashboard mock data
  async getDashboardKPIs() {
    await delay(400);
    return {
      totalStockValue: 125000000,
      todaysProduction: 1250,
      todaysSales: 980,
      outstandingReceivables: 45000000,
      lowStockAlerts: 12,
    };
  },

  async getSalesTrend(days: number = 30) {
    await delay(400);
    const data = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      data.push({
        date: date.toISOString().split('T')[0],
        sales: Math.floor(Math.random() * 500) + 500,
        target: Math.floor(Math.random() * 300) + 700,
      });
    }
    return data;
  },

  async getProductionVsTarget() {
    await delay(400);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map((month) => ({
      month,
      production: Math.floor(Math.random() * 10000) + 8000,
      target: Math.floor(Math.random() * 8000) + 10000,
    }));
  },

  async getStockMovement() {
    await delay(400);
    const types = ['Receipt', 'Issue', 'Transfer', 'Adjustment'];
    return Array.from({ length: 20 }, (_, i) => ({
      id: `SM${String(i + 1).padStart(4, '0')}`,
      date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      type: types[Math.floor(Math.random() * types.length)],
      product: `Product ${String(Math.floor(Math.random() * 50) + 1).padStart(3, '0')}`,
      quantity: Math.floor(Math.random() * 500) + 50,
      warehouse: `WH${String(Math.floor(Math.random() * 5) + 1).padStart(3, '0')}`,
    }));
  },

  async getTopProducts() {
    await delay(400);
    return [
      { name: 'Broiler Starter Feed', sales: 12500, revenue: 4500000 },
      { name: 'Layer Feed - Premium', sales: 9800, revenue: 3800000 },
      { name: 'Cattle Feed - Dairy', sales: 8750, revenue: 3200000 },
      { name: 'Fish Feed - Floating', sales: 7200, revenue: 2900000 },
      { name: 'Pig Grower Feed', sales: 5600, revenue: 2100000 },
    ];
  },

  async getRecentActivities() {
    await delay(300);
    const activities = [
      { id: '1', user: 'Karim Hossain', action: 'Created Production Order', module: 'Production', time: '2 hours ago', status: 'Pending' },
      { id: '2', user: 'Ayesha Rahman', action: 'Approved Payment Collection', module: 'Finance', time: '3 hours ago', status: 'Approved' },
      { id: '3', user: 'Rashid Ahmed', action: 'Stock Transfer Completed', module: 'Warehouse', time: '4 hours ago', status: 'Completed' },
      { id: '4', user: 'Nasir Uddin', action: 'New Sales Order Created', module: 'Sales', time: '5 hours ago', status: 'Confirmed' },
      { id: '5', user: 'Sultana Parvin', action: 'Dealer Target Updated', module: 'Sales Targets', time: '6 hours ago', status: 'Updated' },
    ];
    return activities;
  },

  async getNotifications() {
    await delay(300);
    return [
      { id: '1', type: 'warning', title: 'Low Stock Alert', message: 'Raw Material RM001 (Maize) below reorder level', time: '30 min ago', read: false },
      { id: '2', type: 'info', title: 'Production Complete', message: 'Batch PRD-2024-001234 completed successfully', time: '1 hour ago', read: false },
      { id: '3', type: 'success', title: 'Payment Received', message: 'BDT 2,500,000 received from Dealer DL001', time: '2 hours ago', read: true },
      { id: '4', type: 'error', title: 'Quality Check Failed', message: 'Batch QC-2024-001235 failed moisture test', time: '3 hours ago', read: false },
      { id: '5', type: 'info', title: 'New Dealer Registered', message: 'Dealer DL045 registered in Chittagong region', time: '4 hours ago', read: true },
    ];
  },

  // Dealer & Customer Management endpoints
  async getDealers() {
    await delay(400);
    return mockDealers;
  },

  async getDealerById(id: string) {
    await delay(300);
    const dealer = mockDealers.find((d) => d.id === id);
    if (!dealer) throw new Error('Dealer not found');
    return dealer;
  },

  async createDealer(dealer: any) {
    await delay(400);
    const newDealer = {
      ...dealer,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockDealers.push(newDealer);
    return newDealer;
  },

  async updateDealer(id: string, dealer: any) {
    await delay(400);
    const index = mockDealers.findIndex((d) => d.id === id);
    if (index === -1) throw new Error('Dealer not found');
    const updatedDealer = { ...mockDealers[index], ...dealer, updatedAt: new Date().toISOString() };
    mockDealers[index] = updatedDealer;
    return updatedDealer;
  },

  async deleteDealer(id: string) {
    await delay(400);
    const index = mockDealers.findIndex((d) => d.id === id);
    if (index === -1) throw new Error('Dealer not found');
    mockDealers.splice(index, 1);
  },

  // Raw Materials endpoints
  async getRawMaterials() {
    await delay(400);
    return mockRawMaterials;
  },

  async getRawMaterialById(id: string) {
    await delay(300);
    const material = mockRawMaterials.find((m) => m.id === id);
    if (!material) throw new Error('Raw material not found');
    return material;
  },

  async createRawMaterial(material: any) {
    await delay(400);
    const newMaterial = {
      ...material,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockRawMaterials.push(newMaterial);
    return newMaterial;
  },

  async updateRawMaterial(id: string, material: any) {
    await delay(400);
    const index = mockRawMaterials.findIndex((m) => m.id === id);
    if (index === -1) throw new Error('Raw material not found');
    const updatedMaterial = { ...mockRawMaterials[index], ...material, updatedAt: new Date().toISOString() };
    mockRawMaterials[index] = updatedMaterial;
    return updatedMaterial;
  },

  async deleteRawMaterial(id: string) {
    await delay(400);
    const index = mockRawMaterials.findIndex((m) => m.id === id);
    if (index === -1) throw new Error('Raw material not found');
    mockRawMaterials.splice(index, 1);
  },

  // Suppliers endpoints
  async getSuppliers() {
    await delay(400);
    return mockSuppliers;
  },

  async getSupplierById(id: string) {
    await delay(300);
    const supplier = mockSuppliers.find((s) => s.id === id);
    if (!supplier) throw new Error('Supplier not found');
    return supplier;
  },

  async createSupplier(supplier: any) {
    await delay(400);
    const newSupplier = {
      ...supplier,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockSuppliers.push(newSupplier);
    return newSupplier;
  },

  async updateSupplier(id: string, supplier: any) {
    await delay(400);
    const index = mockSuppliers.findIndex((s) => s.id === id);
    if (index === -1) throw new Error('Supplier not found');
    const updatedSupplier = { ...mockSuppliers[index], ...supplier, updatedAt: new Date().toISOString() };
    mockSuppliers[index] = updatedSupplier;
    return updatedSupplier;
  },

  async deleteSupplier(id: string) {
    await delay(400);
    const index = mockSuppliers.findIndex((s) => s.id === id);
    if (index === -1) throw new Error('Supplier not found');
    mockSuppliers.splice(index, 1);
  },

  // Purchase Requisition endpoints
  async getPurchaseRequisitions(filters?: { status?: string; dateFrom?: string; dateTo?: string }) {
    await delay(400);
    let result = [...mockPurchaseRequisitions];
    if (filters?.status) {
      result = result.filter((pr) => pr.status === filters.status);
    }
    if (filters?.dateFrom) {
      result = result.filter((pr) => pr.date >= filters.dateFrom!);
    }
    if (filters?.dateTo) {
      result = result.filter((pr) => pr.date <= filters.dateTo!);
    }
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async getPurchaseRequisitionById(id: string) {
    await delay(300);
    const pr = mockPurchaseRequisitions.find((p) => p.id === id);
    if (!pr) throw new Error('Purchase requisition not found');
    return pr;
  },

  async createPurchaseRequisition(pr: any) {
    await delay(500);
    const sequence = mockPurchaseRequisitions.length + 1;
    const newPR = {
      ...pr,
      id: `PR-${new Date().getFullYear()}-${String(sequence).padStart(3, '0')}`,
      prNumber: `PR-${new Date().getFullYear()}-${String(sequence).padStart(3, '0')}`,
      status: 'Draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockPurchaseRequisitions.push(newPR);
    return newPR;
  },

  async updatePurchaseRequisition(id: string, pr: any) {
    await delay(400);
    const index = mockPurchaseRequisitions.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Purchase requisition not found');
    const updatedPR = { ...mockPurchaseRequisitions[index], ...pr, updatedAt: new Date().toISOString() };
    mockPurchaseRequisitions[index] = updatedPR;
    return updatedPR;
  },

  async submitPurchaseRequisition(id: string) {
    await delay(400);
    const index = mockPurchaseRequisitions.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Purchase requisition not found');
    const updatedPR = { ...mockPurchaseRequisitions[index], status: 'Pending', updatedAt: new Date().toISOString() };
    mockPurchaseRequisitions[index] = updatedPR;
    return updatedPR;
  },

  async approvePurchaseRequisition(id: string, approvedBy: string) {
    await delay(400);
    const index = mockPurchaseRequisitions.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Purchase requisition not found');
    const updatedPR = {
      ...mockPurchaseRequisitions[index],
      status: 'Approved',
      approvedBy,
      approvedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockPurchaseRequisitions[index] = updatedPR;
    return updatedPR;
  },

  async rejectPurchaseRequisition(id: string, rejectedBy: string, reason: string) {
    await delay(400);
    const index = mockPurchaseRequisitions.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Purchase requisition not found');
    const updatedPR = {
      ...mockPurchaseRequisitions[index],
      status: 'Rejected',
      rejectedBy,
      rejectedAt: new Date().toISOString(),
      rejectionReason: reason,
      updatedAt: new Date().toISOString(),
    };
    mockPurchaseRequisitions[index] = updatedPR;
    return updatedPR;
  },

  // Purchase Order endpoints
  async getPurchaseOrders(filters?: { status?: string; supplierId?: string; dateFrom?: string; dateTo?: string }) {
    await delay(400);
    let result = [...mockPurchaseOrders];
    if (filters?.status) {
      result = result.filter((po) => po.status === filters.status);
    }
    if (filters?.supplierId) {
      result = result.filter((po) => po.supplierId === filters.supplierId);
    }
    if (filters?.dateFrom) {
      result = result.filter((po) => po.date >= filters.dateFrom!);
    }
    if (filters?.dateTo) {
      result = result.filter((po) => po.date <= filters.dateTo!);
    }
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async getPurchaseOrderById(id: string) {
    await delay(300);
    const po = mockPurchaseOrders.find((p) => p.id === id);
    if (!po) throw new Error('Purchase order not found');
    return po;
  },

  async createPurchaseOrder(po: any) {
    await delay(500);
    const sequence = mockPurchaseOrders.length + 1;
    const newPO = {
      ...po,
      id: `PO-${new Date().getFullYear()}-${String(sequence).padStart(3, '0')}`,
      poNumber: `PO-${new Date().getFullYear()}-${String(sequence).padStart(3, '0')}`,
      status: 'Draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockPurchaseOrders.push(newPO);
    // Update linked PR status
    if (po.prId) {
      const prIndex = mockPurchaseRequisitions.findIndex((p) => p.id === po.prId);
      if (prIndex !== -1) {
        mockPurchaseRequisitions[prIndex] = { ...mockPurchaseRequisitions[prIndex], status: 'PO Created', updatedAt: new Date().toISOString() };
      }
    }
    return newPO;
  },

  async updatePurchaseOrder(id: string, po: any) {
    await delay(400);
    const index = mockPurchaseOrders.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Purchase order not found');
    const updatedPO = { ...mockPurchaseOrders[index], ...po, updatedAt: new Date().toISOString() };
    mockPurchaseOrders[index] = updatedPO;
    return updatedPO;
  },

  async sendPurchaseOrder(id: string) {
    await delay(400);
    const index = mockPurchaseOrders.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Purchase order not found');
    const updatedPO = { ...mockPurchaseOrders[index], status: 'Sent', sentAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    mockPurchaseOrders[index] = updatedPO;
    return updatedPO;
  },

  async acknowledgePurchaseOrder(id: string) {
    await delay(400);
    const index = mockPurchaseOrders.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Purchase order not found');
    const updatedPO = { ...mockPurchaseOrders[index], status: 'Acknowledged', acknowledgedAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    mockPurchaseOrders[index] = updatedPO;
    return updatedPO;
  },

  async cancelPurchaseOrder(id: string, reason: string) {
    await delay(400);
    const index = mockPurchaseOrders.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Purchase order not found');
    const updatedPO = { ...mockPurchaseOrders[index], status: 'Cancelled', cancellationReason: reason, updatedAt: new Date().toISOString() };
    mockPurchaseOrders[index] = updatedPO;
    return updatedPO;
  },

  // GRN (Goods Receipt Note) endpoints
  async getGRNs(filters?: { status?: string; poId?: string; supplierId?: string; dateFrom?: string; dateTo?: string }) {
    await delay(400);
    let result = [...mockGRNs];
    if (filters?.status) {
      result = result.filter((grn) => grn.status === filters.status);
    }
    if (filters?.poId) {
      result = result.filter((grn) => grn.poId === filters.poId);
    }
    if (filters?.supplierId) {
      result = result.filter((grn) => grn.supplierId === filters.supplierId);
    }
    if (filters?.dateFrom) {
      result = result.filter((grn) => grn.date >= filters.dateFrom!);
    }
    if (filters?.dateTo) {
      result = result.filter((grn) => grn.date <= filters.dateTo!);
    }
    return result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async getGRNById(id: string) {
    await delay(300);
    const grn = mockGRNs.find((g) => g.id === id);
    if (!grn) throw new Error('GRN not found');
    return grn;
  },

  async createGRN(grn: any) {
    await delay(500);
    const sequence = mockGRNs.length + 1;
    const newGRN = {
      ...grn,
      id: `GRN-${new Date().getFullYear()}-${String(sequence).padStart(3, '0')}`,
      grnNumber: `GRN-${new Date().getFullYear()}-${String(sequence).padStart(3, '0')}`,
      status: 'Draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockGRNs.push(newGRN);
    // Update linked PO status
    if (grn.poId) {
      const poIndex = mockPurchaseOrders.findIndex((p) => p.id === grn.poId);
      if (poIndex !== -1) {
        mockPurchaseOrders[poIndex] = { ...mockPurchaseOrders[poIndex], status: 'Partially Received', updatedAt: new Date().toISOString() };
      }
    }
    return newGRN;
  },

  async updateGRN(id: string, grn: any) {
    await delay(400);
    const index = mockGRNs.findIndex((g) => g.id === id);
    if (index === -1) throw new Error('GRN not found');
    const updatedGRN = { ...mockGRNs[index], ...grn, updatedAt: new Date().toISOString() };
    mockGRNs[index] = updatedGRN;
    return updatedGRN;
  },

  async completeGRN(id: string, qualityCheckedBy: string) {
    await delay(400);
    const index = mockGRNs.findIndex((g) => g.id === id);
    if (index === -1) throw new Error('GRN not found');
    const updatedGRN = {
      ...mockGRNs[index],
      status: 'Completed',
      qualityCheckedBy,
      qualityCheckedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockGRNs[index] = updatedGRN;
    // Update linked PO to fully received
    if (updatedGRN.poId) {
      const poIndex = mockPurchaseOrders.findIndex((p) => p.id === updatedGRN.poId);
      if (poIndex !== -1) {
        mockPurchaseOrders[poIndex] = { ...mockPurchaseOrders[poIndex], status: 'Completed', updatedAt: new Date().toISOString() };
      }
    }
    return updatedGRN;
  },

  async qualityCheckGRN(id: string, checkedBy: string, items: any[]) {
    await delay(400);
    const index = mockGRNs.findIndex((g) => g.id === id);
    if (index === -1) throw new Error('GRN not found');
    const updatedGRN = {
      ...mockGRNs[index],
      status: 'Quality Check',
      items: items,
      qualityCheckedBy: checkedBy,
      qualityCheckedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockGRNs[index] = updatedGRN;
    return updatedGRN;
  },

  // Helper: Generate next PR/PO/GRN number
  async getNextPurchasingNumber(type: 'PR' | 'PO' | 'GRN') {
    await delay(100);
    const year = new Date().getFullYear();
    const prefix = type === 'PR' ? 'PR' : type === 'PO' ? 'PO' : 'GRN';
    let maxSeq = 0;
    let arr: any[];
    if (type === 'PR') arr = mockPurchaseRequisitions;
    else if (type === 'PO') arr = mockPurchaseOrders;
    else arr = mockGRNs;
    arr.forEach((item) => {
      const match = item.id?.match(new RegExp(`${prefix}-${year}-(\\d+)`));
      if (match) maxSeq = Math.max(maxSeq, parseInt(match[1], 10));
    });
    return `${prefix}-${year}-${String(maxSeq + 1).padStart(3, '0')}`;
  },
};

export default mockApi;