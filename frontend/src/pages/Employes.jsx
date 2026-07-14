import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, CheckCircle, AlertTriangle, X, UserPlus, Users, DollarSign, ArrowDown, ArrowUp, FileText } from 'lucide-react';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

function Employes() {
  const settings = useSettings();
  const [employes, setEmployes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  
  const [editingEmploye, setEditingEmploye] = useState(null);
  const [deletingEmploye, setDeletingEmploye] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [successType, setSuccessType] = useState('success');
  const [formData, setFormData] = useState({ nom: '', nbJours: '', tauxJournalier: '' });

  useEffect(() => {
    loadEmployes();
  }, []);

  const loadEmployes = async () => {
    try {
      setLoading(true);
      const res = await api.getAllEmployes();
      let employesData = res.data;
      if (Array.isArray(employesData)) {
        setEmployes(employesData);
      } else if (res.data && Array.isArray(res.data.data)) {
        setEmployes(res.data.data);
      } else {
        setEmployes([]);
      }
    } catch (error) {
      console.error('Erreur chargement:', error);
      setEmployes([]);
    } finally {
      setLoading(false);
    }
  };

  // Formatage avec espace simple
  const formatMGA = (value) => {
    return `${Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} Ar`;
  };

  const calculerSalaireMGA = (nbJours, tauxJournalier) => {
    return (nbJours || 0) * (tauxJournalier || 0);
  };

  const stats = {
    totalMGA: employes.reduce((sum, e) => sum + calculerSalaireMGA(e.nbJours, e.tauxJournalier), 0),
    minMGA: employes.length > 0 ? Math.min(...employes.map(e => calculerSalaireMGA(e.nbJours, e.tauxJournalier))) : 0,
    maxMGA: employes.length > 0 ? Math.max(...employes.map(e => calculerSalaireMGA(e.nbJours, e.tauxJournalier))) : 0
  };

  // ============ FONCTION EXPORT PDF ============
  const exportPDF = () => {
    const doc = new jsPDF();
    
    const formatNumberForPDF = (value) => {
      return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    };
    
    doc.setFontSize(20);
    doc.setTextColor(37, 99, 235);
    doc.text(settings.t('employeePDF'), 14, 20);
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    const date = new Date().toLocaleDateString('fr-FR', {
      year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
    doc.text(`${settings.t('generatedOn')} : ${date}`, 14, 28);
    
    doc.setDrawColor(37, 99, 235);
    doc.setLineWidth(0.5);
    doc.line(14, 32, 196, 32);
    
    const tableData = employes.map((emp, index) => [
      index + 1,
      emp.nom,
      `${emp.nbJours} ${settings.t('days_worked')}`,
      `${formatNumberForPDF(emp.tauxJournalier)} Ar`,
      `${formatNumberForPDF(emp.nbJours * emp.tauxJournalier)} Ar`
    ]);
    
    autoTable(doc, {
      startY: 36,
      head: [[
        'N°', 
        settings.t('name'), 
        settings.t('days'), 
        settings.t('rate'), 
        settings.t('salary')
      ]],
      body: tableData,
      headStyles: {
        fillColor: [37, 99, 235],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 11
      },
      bodyStyles: { fontSize: 10, textColor: [50, 50, 50] },
      alternateRowStyles: { fillColor: [240, 245, 255] },
      margin: { left: 14, right: 14 }
    });
    
    const finalY = doc.lastAutoTable.finalY + 10;
    
    doc.setDrawColor(37, 99, 235);
    doc.setFillColor(240, 245, 255);
    doc.roundedRect(14, finalY, 182, 42, 3, 3, 'FD');
    
    doc.setFontSize(12);
    doc.setTextColor(37, 99, 235);
    doc.setFont('helvetica', 'bold');
    doc.text(settings.t('salaryRecap'), 18, finalY + 8);
    
    doc.setFontSize(11);
    
    doc.setTextColor(234, 179, 8);
    doc.text(`${settings.t('totalSalaryRecap')}: ${formatNumberForPDF(stats.totalMGA)} Ar`, 18, finalY + 20);
    
    doc.setTextColor(34, 197, 94);
    doc.text(`${settings.t('minSalaryRecap')}: ${formatNumberForPDF(stats.minMGA)} Ar`, 18, finalY + 30);
    
    doc.setTextColor(239, 68, 68);
    doc.text(`${settings.t('maxSalaryRecap')}: ${formatNumberForPDF(stats.maxMGA)} Ar`, 18, finalY + 40);
    
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(`Page ${i} / ${pageCount}`, 196, 290, { align: 'right' });
      doc.text('Gestion RH - Application de gestion des employes', 14, 290);
    }
    
    doc.save(`Liste_Employes_${new Date().toISOString().split('T')[0]}.pdf`);
    showSuccess(settings.t('pdfExport'), 'edit');
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      const dataToSend = {
        nom: formData.nom,
        nbJours: parseInt(formData.nbJours),
        tauxJournalier: parseFloat(formData.tauxJournalier)
      };
      await api.addEmploye(dataToSend);
      closeAllModals();
      showSuccess(settings.t('addedSuccess'), 'success');
      loadEmployes();
    } catch (error) {
      console.error('Erreur:', error);
      showSuccess(settings.t('errorOccurred'), 'error');
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const dataToSend = {
        nom: formData.nom,
        nbJours: parseInt(formData.nbJours),
        tauxJournalier: parseFloat(formData.tauxJournalier)
      };
      await api.updateEmploye(editingEmploye.numEmp, dataToSend);
      closeAllModals();
      showSuccess(settings.t('modifiedSuccess'), 'edit');
      loadEmployes();
    } catch (error) {
      console.error('Erreur:', error);
      showSuccess(settings.t('errorOccurred'), 'error');
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await api.deleteEmploye(deletingEmploye.numEmp);
      closeAllModals();
      showSuccess(settings.t('deletedSuccess'), 'delete');
      loadEmployes();
    } catch (error) {
      console.error('Erreur suppression:', error);
      showSuccess(settings.t('errorOccurred'), 'error');
    }
  };

  const openAddModal = () => {
    setFormData({ nom: '', nbJours: '', tauxJournalier: '' });
    setShowAddModal(true);
  };

  const openEditModal = (emp) => {
    setEditingEmploye(emp);
    setFormData({ nom: emp.nom, nbJours: emp.nbJours, tauxJournalier: emp.tauxJournalier });
    setShowEditModal(true);
  };

  const openDeleteModal = (emp) => {
    setDeletingEmploye(emp);
    setShowDeleteModal(true);
  };

  const closeAllModals = () => {
    setShowAddModal(false);
    setShowEditModal(false);
    setShowDeleteModal(false);
    setEditingEmploye(null);
    setDeletingEmploye(null);
    setFormData({ nom: '', nbJours: '', tauxJournalier: '' });
  };

  const showSuccess = (message, type = 'success') => {
    setSuccessMessage(message);
    setSuccessType(type);
    setShowSuccessModal(true);
    setTimeout(() => { setShowSuccessModal(false); }, 1500);
  };

  const filteredEmployes = employes.filter(emp =>
    emp.nom?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const successConfig = {
    success: { gradient: 'from-green-500 to-green-600', bg: 'bg-green-100 dark:bg-green-900/30', icon: CheckCircle, iconColor: 'text-green-500', border: 'border-green-400', bgModal: 'bg-green-50 dark:bg-green-900/20' },
    edit: { gradient: 'from-blue-500 to-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30', icon: CheckCircle, iconColor: 'text-blue-500', border: 'border-blue-400', bgModal: 'bg-blue-50 dark:bg-blue-900/20' },
    delete: { gradient: 'from-red-500 to-red-600', bg: 'bg-red-100 dark:bg-red-900/30', icon: CheckCircle, iconColor: 'text-red-500', border: 'border-red-400', bgModal: 'bg-red-50 dark:bg-red-900/20' },
    error: { gradient: 'from-red-500 to-red-600', bg: 'bg-red-100 dark:bg-red-900/30', icon: AlertTriangle, iconColor: 'text-red-500', border: 'border-red-400', bgModal: 'bg-red-50 dark:bg-red-900/20' }
  };

  const currentSuccess = successConfig[successType] || successConfig.success;
  const SuccessIcon = currentSuccess.icon;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl text-center font-bold text-gray-800 dark:text-white">
          {settings.t('employeeList')}
        </h1>
      </div>

      {/* Barre de recherche + Boutons PDF et Ajouter */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder={settings.t('searchEmployee')} 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
            className="input-field pl-10" 
          />
        </div>
        <div className="flex gap-3">
          <button onClick={exportPDF} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 shadow-lg shadow-red-500/25">
            <FileText className="w-4 h-4" />
            {settings.t('exportPDF')}
          </button>
          <button onClick={openAddModal} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 shadow-lg shadow-green-500/25">
            <UserPlus className="w-4 h-4" />
            {settings.t('newEmployee')}
          </button>
        </div>
      </div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-500 rounded-2xl p-4 text-white shadow-lg">
          <div className="bg-white/20 p-2 rounded-lg w-fit mb-3"><DollarSign className="w-4 h-4 text-white" /></div>
          <p className="text-white/80 text-sm font-medium">{settings.t('totalSalary')}</p>
          <p className="text-xl font-bold text-white mt-1">{formatMGA(stats.totalMGA)}</p>
        </div>
        <div className="bg-green-500 rounded-2xl p-4 text-white shadow-lg">
          <div className="bg-white/20 p-2 rounded-lg w-fit mb-3"><ArrowDown className="w-4 h-4 text-white" /></div>
          <p className="text-white/80 text-sm font-medium">{settings.t('minSalary')}</p>
          <p className="text-xl font-bold text-white mt-1">{formatMGA(stats.minMGA)}</p>
        </div>
        <div className="bg-red-500 rounded-2xl p-4 text-white shadow-lg">
          <div className="bg-white/20 p-2 rounded-lg w-fit mb-3"><ArrowUp className="w-4 h-4 text-white" /></div>
          <p className="text-white/80 text-sm font-medium">{settings.t('maxSalary')}</p>
          <p className="text-xl font-bold text-white mt-1">{formatMGA(stats.maxMGA)}</p>
        </div>
      </div>

      {/* Tableau */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-700 dark:to-blue-800">
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">{settings.t('name')}</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">{settings.t('days')}</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">{settings.t('rate')}</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">{settings.t('salary')}</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">{settings.t('actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredEmployes.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-400 dark:text-gray-500">
                    <Users className="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-gray-600" />
                    <p className="text-lg font-medium">{settings.t('noEmployees')}</p>
                    <p className="text-sm mt-1">{settings.t('addFirstEmployee')}</p>
                  </td>
                </tr>
              ) : (
                filteredEmployes.map((emp) => (
                  <tr key={emp.numEmp} className="hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors duration-200">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center">
                          <span className="text-sm font-bold text-blue-600 dark:text-blue-300">{emp.nom?.charAt(0)?.toUpperCase()}</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-800 dark:text-white">{emp.nom}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {emp.nbJours} {settings.t('days_worked')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300 font-medium">
                      {formatMGA(emp.tauxJournalier)}{settings.t('perDay')}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-green-600 dark:text-green-400">
                        {formatMGA(calculerSalaireMGA(emp.nbJours, emp.tauxJournalier))}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => openEditModal(emp)} className="p-2 rounded-lg text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all duration-200 hover:scale-110" title={settings.t('edit')}>
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => openDeleteModal(emp)} className="p-2 rounded-lg text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all duration-200 hover:scale-110" title={settings.t('delete')}>
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {filteredEmployes.length > 0 && (
              <tfoot>
                <tr className="bg-gray-800 dark:bg-gray-900 border-t-2 border-gray-600">
                  <td className="px-6 py-4 text-sm font-bold text-white">
                    {settings.t('totalSalary')}: {filteredEmployes.length} {settings.t('totalEmployees_footer')}
                  </td>
                  <td className="px-6 py-4"></td>
                  <td className="px-6 py-4"></td>
                  <td className="px-6 py-4" colSpan={2}>
                    <div className="flex gap-12 text-sm font-bold">
                      <span className="text-yellow-400">{settings.t('totalSalary')}: {formatMGA(stats.totalMGA)}</span>
                      <span className="text-green-400">{settings.t('minSalary')}: {formatMGA(stats.minMGA)}</span>
                      <span className="text-red-400">{settings.t('maxSalary')}: {formatMGA(stats.maxMGA)}</span>
                    </div>
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {/* Modal Ajouter */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl">
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-t-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <UserPlus className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-white">{settings.t('addEmployee')}</h2>
                </div>
                <button onClick={closeAllModals} className="text-white/80 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
            </div>
            <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{settings.t('fullName')}</label>
                <input type="text" placeholder={settings.t('fullName')} value={formData.nom} onChange={(e) => setFormData({...formData, nom: e.target.value})} className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{settings.t('numberOfDays')}</label>
                <input type="number" placeholder={settings.t('numberOfDays')} value={formData.nbJours} onChange={(e) => setFormData({...formData, nbJours: e.target.value})} className="input-field" required min="1" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{settings.t('dailyRate')}</label>
                <input type="number" step="1" placeholder={settings.t('dailyRate')} value={formData.tauxJournalier} onChange={(e) => setFormData({...formData, tauxJournalier: e.target.value})} className="input-field" required min="0" />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-xl font-medium shadow-lg shadow-green-500/25">{settings.t('add')}</button>
                <button type="button" onClick={closeAllModals} className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2.5 rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600">{settings.t('cancel')}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Modifier */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-t-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Edit2 className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-white">{settings.t('editEmployee')}</h2>
                </div>
                <button onClick={closeAllModals} className="text-white/80 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
            </div>
            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{settings.t('fullName')}</label>
                <input type="text" value={formData.nom} onChange={(e) => setFormData({...formData, nom: e.target.value})} className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{settings.t('numberOfDays')}</label>
                <input type="number" value={formData.nbJours} onChange={(e) => setFormData({...formData, nbJours: e.target.value})} className="input-field" required min="1" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{settings.t('dailyRate')}</label>
                <input type="number" step="1" value={formData.tauxJournalier} onChange={(e) => setFormData({...formData, tauxJournalier: e.target.value})} className="input-field" required min="0" />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2.5 rounded-xl font-medium shadow-lg shadow-blue-500/25">{settings.t('edit')}</button>
                <button type="button" onClick={closeAllModals} className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2.5 rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600">{settings.t('cancel')}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Supprimer */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl">
            <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-t-2xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-white">{settings.t('deleteEmployee')}</h2>
                </div>
                <button onClick={closeAllModals} className="text-white/80 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                  <Trash2 className="w-8 h-8 text-red-500" />
                </div>
              </div>
              <p className="text-center text-gray-700 dark:text-gray-300 mb-2">{settings.t('confirmDelete')}</p>
              {deletingEmploye && (
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 mb-6">
                  <p className="text-center font-semibold text-gray-800 dark:text-white text-lg">{deletingEmploye.nom}</p>
                  <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {deletingEmploye.nbJours} {settings.t('days_worked')} - {formatMGA(deletingEmploye.tauxJournalier)}{settings.t('perDay')}
                  </p>
                  <p className="text-center font-bold text-red-600 dark:text-red-400 mt-2">
                    {settings.t('salary')}: {formatMGA(calculerSalaireMGA(deletingEmploye.nbJours, deletingEmploye.tauxJournalier))}
                  </p>
                </div>
              )}
              <p className="text-center text-sm text-red-500 dark:text-red-400 mb-6">{settings.t('irreversible')}</p>
              <div className="flex gap-3">
                <button onClick={handleDeleteConfirm} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl font-medium shadow-lg shadow-red-500/25">{settings.t('delete')}</button>
                <button onClick={closeAllModals} className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2.5 rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600">{settings.t('cancel')}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Succès */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className={`${currentSuccess.bgModal} rounded-2xl shadow-2xl p-6 max-w-xs w-full border-2 ${currentSuccess.border} animate-bounceIn`}>
            <div className="flex flex-col items-center text-center">
              <div className={`w-16 h-16 ${currentSuccess.bg} rounded-full flex items-center justify-center mb-3`}>
                <SuccessIcon className={`w-8 h-8 ${currentSuccess.iconColor}`} />
              </div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-white">{successMessage}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Employes;