import React, { useState, useEffect } from 'react';
import { fetchStatesData, fetchUSData } from '../services/api';
import StatCard from '../components/StatCard';
import DataTable from '../components/DataTable';
import Filters from '../components/Filters';

const Dashboard = () => {
  const [statesData, setStatesData] = useState([]);
  const [usData, setUsData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    Promise.all([fetchStatesData(), fetchUSData()])
      .then(([statesRes, usRes]) => {
        setStatesData(statesRes);
        setUsData(usRes);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Gagal mengambil data:", error);
        setLoading(false);
      });
  }, []);

  const filteredData = statesData
    .filter(item => item.state.toLowerCase().includes(searchQuery.toLowerCase()));

  if (loading) {
    return <p>Memuat data COVID-19...</p>;
  }

  return (
    <div>
      <div className="header">
        <h1>Dashboard COVID-19</h1>
        <p>Data pemantauan skala nasional dan wilayah</p>
      </div>
      
      <div className="container">
        <h2>Ringkasan Nasional (Amerika Serikat)</h2>
        <div className="grid">
          <StatCard title="Terkonfirmasi Kasus" value={usData?.positive} color="text-warning" />
          <StatCard title="Sedang Dirawat" value={usData?.hospitalizedCurrently} />
          <StatCard title="Total Meninggal" value={usData?.death} color="text-danger"/>
        </div>
      </div>

      <div className="container">
        <h2>Data per Negara Bagian</h2>
        <Filters 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
        />
        <DataTable data={filteredData} />
      </div>
    </div>
  );
};

export default Dashboard;
