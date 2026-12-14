import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import {
  Plus,
  Search,
  Filter,
  Download,
  Print,
  Edit,
  Trash2,
  Eye,
  Package,
  Truck,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { mockApi } from '../../../services/mockApi';
import { formatNumber, formatCurrency } from '../../../utils/formatters';

export const RawMaterialsPage = () => {
  const { t } = useTranslation();
  const { user } = useSelector((state: RootState) => state.auth);
  const userRole = user?.toLowerCase() || '';
  const [materials, setMaterials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    unit: 'kg',
    reorderLevel: '',
    maxStock: '',
    unitCost: '',
    supplier: '',
    specifications: '',
    expiryDays: '',
  });

  const categories = ['Grains', 'Additives', 'Vitamins', 'Minerals', 'Binders', 'Preservatives', 'Flavors', 'Others'];
  const units = ['kg', 'g', 'ton', 'lb', 'bag', 'drum', 'pallet'];

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    try {
      const data = await mockApi.getRawMaterials();
      setMaterials(data);
    } catch (error) {
      console.error('Failed to fetch materials:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMaterials = materials.filter((material) => {
    const matchesSearch = material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || material.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || material.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const paginatedMaterials = filteredMaterials.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalPages = Math.ceil(filteredMaterials.length / pageSize);

  const canAdd = userRole === 'super_admin' || userRole === 'admin' || userRole === 'store_manager';
  const canEdit = userRole === 'super_admin' || userRole === 'admin' || userRole === 'store_manager';
  const canDelete = userRole === 'super_admin' || userRole === 'admin';
  const canApprove = userRole === 'super_admin' || userRole === 'admin' || userRole === 'store_manager';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingMaterial) {
        await mockApi.updateRawMaterial(editingMaterial.id, formData);
      } else {
        await mockApi.createRawMaterial(formData);
      }
      setShowModal(false);
      fetchMaterials();
    } catch (error) {
      console.error('Failed to save material:', error);
    }
  };

  const handleEdit = (material: any) => {
    setEditingMaterial(material);
    setFormData({
      name: material.name,
      category: material.category,
      unit: material.unit,
      reorderLevel: material.reorderLevel.toString(),
      maxStock: material.maxStock.toString(),
      unitCost: material.unitCost.toString(),
      supplier: material.supplier,
      specifications: material.specifications,
      expiryDays: material.expiryDays.toString(),
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm(t('common.confirmDelete'))) {
      try {
        await mockApi.deleteRawMaterial(id);
        fetchMaterials();
      } catch (error) {
        console.error('Failed to delete material:', error);
      }
    }
  };

  const handleApprove = async (id: string, status: 'Approved' | 'Rejected') => {
    try {
      await mockApi.approveRawMaterial(id, status);
      fetchMaterials();
    } catch (error) {
      console.error('Failed to approve material:', error);
    }
  };

  const openModal = () => {
    setEditingMaterial(null);
    setFormData({
      name: '',
      category: '',
      unit: 'kg',
      reorderLevel: '',
      maxStock: '',
      unitCost: '',
      supplier: '',
      specifications: '',
      expiryDays: '',
    });
    setShowModal(true);
  };

  const getStockStatus = (material: any) => {
    if (material.currentStock <= material.reorderLevel) return { label: 'Low Stock', class: 'bg-red-100 text-red-700', icon: AlertTriangle };
    if (material.currentStock >= material.maxStock * 0.9) return { label: 'Overstock', class: 'bg-yellow-100 text-yellow-700', icon: AlertTriangle };
    return { label: 'Normal', class: 'bg-green-100 text-green-700', icon: CheckCircle };
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('modules.rawMaterials')}</h1>
          <p className="text-gray-500 mt-1">{t('modules.rawMaterialsDesc')}</p>
        </div>
        <div className="flex items-center space-x-3">
          {canAdd && (
            <button
              onClick={openModal}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>{t('common.add')}</span>
            </button>
          )}
          <button className="btn-outline flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>{t('common.export')}</span>
          </button>
          <button className="btn-outline flex items-center space-x-2">
            <Print className="w-4 h-4" />
            <span>{t('common.print')}</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-500">{t('inventory.totalMaterials')}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{materials.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-500">{t('inventory.lowStockItems')}</p>
          <p className="text-2xl font-bold text-red-600 mt-1">
            {materials.filter(m => m.currentStock <= m.reorderLevel).length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-500">{t('inventory.pendingApproval')}</p>
          <p className="text-2xl font-bold text-yellow-600 mt-1">
            {materials.filter(m => m.status === 'Pending').length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-500">{t('inventory.totalValue')}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {formatCurrency(materials.reduce((sum, m) => sum + m.currentStock * m.unitCost, 0))}
          </p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={t('common.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="input-field w-full sm:w-48"
          >
            <option value="all">{t('common.allCategories')}</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field w-full sm:w-40"
          >
            <option value="all">{t('common.allStatus')}</option>
            <option value="Active">{t('common.active')}</option>
            <option value="Inactive">{t('common.inactive')}</option>
            <option value="Pending">{t('common.pending')}</option>
          </select>
        </div>
      </div>

      {/* Materials Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-cargill-green border-t-transparent mx-auto"></div>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.code')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.name')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.category')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.unit')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('inventory.currentStock')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('inventory.reorderLevel')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.unitCost')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.supplier')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.status')}
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.actions')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {paginatedMaterials.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="px-4 py-8 text-center text-gray-500">
                        {t('common.noData')}
                      </td>
                    </tr>
                  ) : (
                    paginatedMaterials.map((material) => {
                      const stockStatus = getStockStatus(material);
                      return (
                        <tr key={material.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm font-mono text-gray-900">{material.code}</td>
                          <td className="px-4 py-4">
                            <div className="flex items-center space-x-3">
                              <Package className="w-5 h-5 text-gray-400" />
                              <span className="text-sm font-medium text-gray-900">{material.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-700">{material.category}</td>
                          <td className="px-4 py-4 text-sm text-gray-700">{material.unit}</td>
                          <td className="px-4 py-4 text-sm font-medium text-gray-900">
                            {formatNumber(material.currentStock)} {material.unit}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-700">
                            {formatNumber(material.reorderLevel)} {material.unit}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-700">
                            {formatCurrency(material.unitCost)}/{material.unit}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-500">{material.supplier}</td>
                          <td className="px-4 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${stockStatus.class}`}>
                              {stockStatus.label}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              <button
                                onClick={() => handleEdit(material)}
                                className="p-2 text-gray-400 hover:text-cargill-green hover:bg-cargill-green/10 rounded-lg transition-colors"
                                title={t('common.edit')}
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              {canDelete && (
                                <button
                                  onClick={() => handleDelete(material.id)}
                                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                  title={t('common.delete')}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                              {material.status === 'Pending' && canApprove && (
                                <>
                                  <button
                                    onClick={() => handleApprove(material.id, 'Approved')}
                                    className="p-2 text-gray-400 hover:text-green-500 hover:bg-green-50 rounded-lg transition-colors"
                                    title={t('common.approve')}
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleApprove(material.id, 'Rejected')}
                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                    title={t('common.reject')}
                                  >
                                    <XCircle className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  {t('common.showing')} {(currentPage - 1) * pageSize + 1}{' '}
                  {t('common.to')} {Math.min(currentPage * pageSize, filteredMaterials.length)} {' '}
                  {t('common.of')} {filteredMaterials.length} {t('common.results')}
                </p>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) pageNum = i + 1;
                    else if (currentPage <= 3) pageNum = i + 1;
                    else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                    else pageNum = currentPage - 2 + i;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-8 h-8 rounded-lg text-sm font-medium ${
                          currentPage === pageNum
                            ? 'bg-cargill-green text-white'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingMaterial ? t('common.edit') : t('common.add')} {t('modules.rawMaterial')}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('common.name')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('common.category')} <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="input-field"
                    required
                  >
                    <option value="">{t('common.selectCategory')}</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('common.unit')} <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="input-field"
                    required
                  >
                    {units.map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('common.supplier')}
                  </label>
                  <input
                    type="text"
                    value={formData.supplier}
                    onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('inventory.reorderLevel')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.reorderLevel}
                    onChange={(e) => setFormData({ ...formData, reorderLevel: e.target.value })}
                    className="input-field"
                    required
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('inventory.maxStock')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.maxStock}
                    onChange={(e) => setFormData({ ...formData, maxStock: e.target.value })}
                    className="input-field"
                    required
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('common.unitCost')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.unitCost}
                    onChange={(e) => setFormData({ ...formData, unitCost: e.target.value })}
                    className="input-field"
                    required
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('inventory.expiryDays')}
                  </label>
                  <input
                    type="number"
                    value={formData.expiryDays}
                    onChange={(e) => setFormData({ ...formData, expiryDays: e.target.value })}
                    className="input-field"
                    min="0"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('common.specifications')}
                </label>
                <textarea
                  value={formData.specifications}
                  onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                  className="input-field"
                  rows={3}
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn-secondary"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  {t('common.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};