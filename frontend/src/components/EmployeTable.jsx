import React from 'react';

function EmployeTable({ employes, onEdit, onDelete }) {
  const calculateSalary = (nbJours, taux) => nbJours * taux;

  return (
    <table className="employe-table">
      <thead>
        <tr>
          <th>Nom</th>
          <th>Nombre de jours</th>
          <th>Taux journalier</th>
          <th>Salaire</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employes.map(emp => (
          <tr key={emp.numEmp}>
            <td>{emp.nom}</td>
            <td>{emp.nbJours}</td>
            <td>{emp.tauxJournalier} €</td>
            <td>{calculateSalary(emp.nbJours, emp.tauxJournalier)} €</td>
            <td>
              <button onClick={() => onEdit(emp)}>✏️ Modifier</button>
              <button onClick={() => onDelete(emp.numEmp)}>🗑️ Supprimer</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EmployeTable;