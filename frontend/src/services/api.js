import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
});

export const api = {
  // Récupérer tous les employés
  getAllEmployes: async () => {
    try {
      const response = await apiClient.get('/employes');
      return { data: response.data.data || [] };
    } catch (error) {
      console.error('Erreur getAllEmployes:', error);
      return { data: [] };
    }
  },

  // Obtenir les statistiques
  getStats: async () => {
    try {
      const response = await apiClient.get('/employes/stats');
      console.log('Stats reçues:', response.data);
      
      if (response.data && response.data.success && response.data.data) {
        return { data: response.data.data };
      }
      
      // Fallback: calculer depuis la liste
      const employesRes = await apiClient.get('/employes');
      const employes = employesRes.data.data || [];
      const salaries = employes.map(emp => emp.nbJours * emp.tauxJournalier);
      const total = salaries.reduce((sum, s) => sum + s, 0);
      
      return {
        data: {
          totalEmployes: employes.length,
          totalSalairesMGA: total,
          minSalaireMGA: employes.length > 0 ? Math.min(...salaries) : 0,
          maxSalaireMGA: employes.length > 0 ? Math.max(...salaries) : 0,
          moyenneSalairesMGA: employes.length > 0 ? total / employes.length : 0
        }
      };
    } catch (error) {
      console.error('Erreur getStats:', error);
      return {
        data: {
          totalEmployes: 0,
          totalSalairesMGA: 0,
          minSalaireMGA: 0,
          maxSalaireMGA: 0,
          moyenneSalairesMGA: 0
        }
      };
    }
  },

  // Ajouter un employé
  addEmploye: async (data) => {
    const response = await apiClient.post('/employes', data);
    return response.data;
  },

  // Modifier un employé
  updateEmploye: async (id, data) => {
    const response = await apiClient.put(`/employes/${id}`, data);
    return response.data;
  },

  // Supprimer un employé
  deleteEmploye: async (id) => {
    const response = await apiClient.delete(`/employes/${id}`);
    return response.data;
  },

  // Rechercher des employés
  searchEmployes: async (query) => {
    try {
      const response = await apiClient.get(`/employes/search?q=${query}`);
      return { data: response.data.data || [] };
    } catch (error) {
      console.error('Erreur searchEmployes:', error);
      return { data: [] };
    }
  }
};

export default api;