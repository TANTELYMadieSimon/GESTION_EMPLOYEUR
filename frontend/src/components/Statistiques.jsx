import React from 'react';

function Statistiques({ stats }) {
  return (
    <div className="statistiques">
      <div className="stat-card">
        <h3>Salaire Total</h3>
        <p>{stats.total.toFixed(2)} €</p>
      </div>
      <div className="stat-card">
        <h3>Salaire Minimal</h3>
        <p>{stats.min.toFixed(2)} €</p>
      </div>
      <div className="stat-card">
        <h3>Salaire Maximal</h3>
        <p>{stats.max.toFixed(2)} €</p>
      </div>
    </div>
  );
}

export default Statistiques;