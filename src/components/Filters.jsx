import React from 'react';

const Filters = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="filters">
      <input 
        type="text" 
        placeholder="Cari nama wilayah..." 
        value={searchQuery} 
        onChange={(e) => setSearchQuery(e.target.value)} 
      />
    </div>
  );
};

export default Filters;
