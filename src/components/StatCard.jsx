import React from 'react';

const StatCard = ({ title, value, color }) => {
  const formattedValue = value ? value.toLocaleString() : '0';

  return (
    <div className="card">
      <h3>{title}</h3>
      <h2 className={color || ''}>
        {formattedValue}
      </h2>
    </div>
  );
};

export default StatCard;
