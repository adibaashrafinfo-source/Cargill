import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { Plus, Search, Filter, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { mockApi } from '../../../services/mockApi';
import { formatCurrency } from '../../../utils/formatters';

export const PurchaseManagementPage = () => {
  const { t } = useTranslation();
  const { user } = useSelector((state: RootState) => state.auth);
  const userRole = user?.toLowerCase() || '';
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [currentView, setCurrentView] = useState<'purchaseRequisitions' | 'purchaseOrders' | 'grn'>('purchaseRequisitions');

  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);

  const canAdd = userRole === 'super_admin' || userRole === 'admin' || userRole === 'store_manager';
  const canEdit = userRole === 'super_admin' || userRole === 'admin' || userRole === 'store_manager';
  const canDelete = userRole === 'super_admin' || userRole === 'admin';
  const canApprove = userRole === 'super_admin' || userRole === 'admin' || userRole === 'store_manager';

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [prData, poData, grnData] = await Promise.all([
        mockApi.getPurchaseRequisitions(),
        mockApi.getPurchaseOrders(),
        mockApi.getGRNs(),
      ]);
      setItems([...prData, ...poData, ...grnData]);
      setTotalItems(prData.length + poData.length + grnData.length);
    } catch (error) {
      console.error('Failed to fetch purchase data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = items.filter((item) => {
    const view = item.__view || 'purchaseRequisitions';
    const searchMatch =
      (view === 'purchaseRequisitions' &&
        (item.requisitionId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.supplier?.toLowerCase().includes(searchTerm.toLowerCase()))) ||
      (view === 'purchaseOrders' &&
        (item.poNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.supplier?.toLowerCase().includes(searchTerm.toLowerCase()))) ||
      (view === 'grn' &&
        (item.grnNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.supplier?.toLowerCase().includes(searchTerm.toLowerCase())));
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return searchMatch && matchesStatus;
  });

  const paginated = filteredItems.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await mockApi.updatePurchaseRequisition(editingItem.id, editingItem);
      } else {
        await mockApi.createPurchaseRequisition(editingItem || {});
      }
      setShowModal(false);
      fetchAll();
    } catch (error) {
      console.error('Failed to save purchase item:', error);
    }
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm(t('common.confirmDelete'))) {
      try {
        await mockApi.deletePurchaseRequisition(id);
        fetchAll();
      } catch (error) {
        console.error('Failed to delete purchase item:', error);
      }
    }
  };

  const openModal = () => {
    setEditingItem(null);
    setShowModal(true);
  };

  const getStatusInfo = (status: string) => {
    if (status === 'Pending') return { label: t('common.pending'), class: 'bg-yellow-100 text-yellow-700', icon: AlertTriangle };
    if (status === 'Approved') return { label: t('common.approved'), class: 'bg-green-100 text-green-700', icon: CheckCircle };
    if (status === 'Rejected') return { label: t('common.rejected'), class: 'bg-red-100 text-red-700', icon: XCircle };
    return { label: status, class: 'bg-gray-100 text-gray-700', icon: Eye };
  };

  return (
    <div className="space-y-6">
      {/* Page Header with View Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('modules.purchaseManagement')}</h1>
          <p className="text-gray-500 mt-1">{t('modules.purchaseManagementDesc')}</p>
        </div>
        <div className="flex items-center space-x-2">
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

      {/* View Tabs */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setCurrentView('purchaseRequisitions')}
            className={`flex-1 py-2 rounded-l-lg transition-colors ${
              currentView === 'purchaseRequisitions'
                ? 'bg-cargill-green text-white border-r border-gray-200'
                : 'text-gray-600 hover:bg-gray-100'}
            }`}
          >
            {t('purchaseRequisition')}
          </button>
          <button
            onClick={() => setCurrentView('purchaseOrders')}
            className={`flex-1 py-2 rounded-l-lg transition-colors ${
              currentView === 'purchaseOrders'
                ? 'bg-cargill-green text-white border-r border-gray-200'
                : 'text-gray-600 hover:bg-gray-100'}
            }`}
          >
            {t('purchaseOrder')}
          </button>
          <button
            onClick={() => setCurrentView('grn')}
            className={`flex-1 py-2 rounded-l-lg transition-colors ${
              currentView === 'grn'
                ? 'bg-cargill-green text-white'
                : 'text-gray-600 hover:bg-gray-100'}
            }`}
          >
            {t('goodsReceiptNote')}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-500">{t('inventory.totalMaterials')}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{items.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-500">{t('common.pending')}</p>
          <p className="text-2xl font-bold text-red-600 mt-1">
            {items.filter((i) => i.status === 'Pending').length}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-500">POs</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{items.filter((i) => i.__view === 'purchaseOrders').length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-sm text-gray-500">GRNs</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{items.filter((i) => i.__view === 'grn').length}</p>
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
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field w-full sm:w-48"
          >
            <option value="all">{t('common.allStatus')}</option>
            <option value="Pending">{t('common.pending')}</option>
            <option value="Approved">{t('common.approved')}</option>
            <option value="Rejected">{t('common.rejected')}</option>
            <option value="Completed">{t('common.completed')}</option>
          </select>
        </div>
      </div>

      {/* Table */}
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
                      {t('common.id')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.supplier')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.status')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.items')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.totalAmount')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.dateCreated')}
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('common.actions')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {paginated.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                        {t('common.noData')}
                      </td>
                    </tr>
                  ) : (
                    paginated.map((item) => {
                      const statusInfo = getStatusInfo(item.status);
                      const view = item.__view || 'purchaseRequisitions';
                      const idField = view === 'purchaseRequisitions'
                        ? 'requisitionId'
                        : view === 'purchaseOrders'
                          ? 'poNumber'
                          : 'grnNumber';
                      return (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm font-mono text-gray-900">
                            {item[idField]}
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center space-x-3">
                              <package className="w-5 h-5 text-gray-400" />
                              <span className="text-sm font-medium text-gray-900">{item.supplier}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-700">
                            <span className={`inline-block px-2 py-1 rounded ${statusInfo.class}`}>
                              {statusInfo.label}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-700">
                            {item.items?.length || 0} items
                          </td>
                          <td className="px-4 py-4 text-sm font-medium text-gray-900">
                            {formatCurrency(item.totalAmount || 0)}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-500">
                            {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ''}
                          </td>
                          <td className="px-4 py-4 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              {canEdit && (
                                <button
                                  onClick={() => handleEdit(item)}
                                  className="p-2 text-gray-400 hover:text-cargill-green hover:bg-cargill-green/10 rounded-lg transition-colors"
                                  title={t('common.edit')}
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                              )}
                              {canDelete && (
                                <button
                                  onClick={() => handleDelete(item.id)}
                                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                  title={t('common.delete')}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                              {canApprove && item.status === 'Pending' && (
                                <>
                                  <button
                                    onClick={() => mockApi.approvePurchaseRequisition(item.id, 'Approved')}
                                    className="p-2 text-gray-400 hover:text-green-500 hover:bg-green-50 rounded-lg transition-colors"
                                    title={t('common.approve')}
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => mockApi.approvePurchaseRequisition(item.id, 'Rejected')}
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
            {totalItems > pageSize && (
              <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  {t('common.showing')} {(currentPage - 1) * pageSize + 1}{' '}
                  {t('common.to')} {Math.min(currentPage * pageSize, totalItems)} {' '}
                  {t('common.of')} {totalItems} {t('common.results')}
                </p>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentPage(1)}
                    className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                  >
                    {t('common.first')}
                  </button>
                  <button
                    onClick={() => setCurrentPage(p => Math.min(Math.ceil(totalItems / pageSize), p + 1))}
                    className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100"
                  >
                    {t('common.last')}
                  </button>
                  <button
                    onClick={() => setCurrentPage(p => Math.min(Math.ceil(totalItems / pageSize), p + 1))}
                    disabled={currentPage >= Math.ceil(totalItems / pageSize)}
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
                {editingItem ? t('common.edit') : t('common.add')} {t('modules.purchaseManagement')}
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
                    {t('common.requisitionId')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editingItem?.requisitionId || editingItem?.poNumber || editingItem?.grnNumber || ''}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        requisitionId:
                          editingItem.__view !== 'purchaseRequisitions' ? e.target.value : editingItem?.requisitionId,
                        poNumber:
                          editingItem.__view !== 'purchaseOrders' ? e.target.value : editingItem?.poNumber,
                        grnNumber:
                          editingItem.__view !== 'grn' ? e.target.value : editingItem?.grnNumber,
                      })
                    }
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('common.supplier')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editingItem?.supplier || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, supplier: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('common.status')} <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={editingItem?.status || 'Pending'}
                    onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value })}
                    className="input-field"
                    required
                  >
                    <option value="Pending">{t('common.pending')}</option>
                    <option value="Approved">{t('common.approved')}</option>
                    <option value="Rejected">{t('common.rejected')}</option>
                    <option value="Completed">{t('common.completed')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t('common.notes')}
                  </label>
                  <textarea
                    value={editingItem?.notes || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, notes: e.target.value })}
                    className="input-field"
                    rows={3}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t('common.items')}
                </label>
                <textarea
                  value={editingItem?.items ? JSON.stringify(editingItem.items) : ''}
                  onChange={(e) => {
                    try {
                      const items = JSON.parse(e.target.value);
                      setEditingItem({ ...editingItem, items });
                    } catch {
                      // ignore invalid JSON
                    }
                  }}
                  className="input-field h-32 resize-y"
                  rows={4}
                />
                <p className="text-xs text-gray-500 mt-2">
                  Enter items as JSON array: {'[{"name": "Item", "quantity": 1, "unit": "kg", "rate": 100}]'}
                </p>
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