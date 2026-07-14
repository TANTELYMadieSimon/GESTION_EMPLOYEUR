import React, { useState, useEffect } from 'react';

function EmployeForm({ onSubmit, initialData, onCancel }) {
  const [formData, setFormData] = useState({
    nom: '',
    nbJours: '',
    tauxJournalier: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        nom: initialData.nom,
        nbJours: initialData.nbJours,
        tauxJournalier: initialData.tauxJournalier
      });
    } else {
      setFormData({ nom: '', nbJours: '', tauxJournalier: '' });
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.nom && formData.nbJours && formData.tauxJournalier) {
      onSubmit({
        nom: formData.nom,
        nbJours: parseInt(formData.nbJours),
        tauxJournalier: parseFloat(formData.tauxJournalier)
      });
      if (!initialData) {
        setFormData({ nom: '', nbJours: '', tauxJournalier: '' });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="employe-form">
      <input
        type="text"
        placeholder="Nom"
        value={formData.nom}
        onChange={(e) => setFormData({...formData, nom: e.target.value})}
        required
      />
      <input
        type="number"
        placeholder="Nombre de jours"
        value={formData.nbJours}
        onChange={(e) => setFormData({...formData, nbJours: e.target.value})}
        required
      />
      <input
        type="number"
        step="0.01"
        placeholder="Taux journalier"
        value={formData.tauxJournalier}
        onChange={(e) => setFormData({...formData, tauxJournalier: e.target.value})}
        required
      />
      <button type="submit">{initialData ? 'Modifier' : 'Ajouter'}</button>
      {initialData && <button type="button" onClick={onCancel}>Annuler</button>}
    </form>
  );
}

export default EmployeForm;