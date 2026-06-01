import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchStateDetail } from '../services/api';
import StatCard from '../components/StatCard';

const StateDetail = () => {
  const { id } = useParams();
  const [detailData, setDetailData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStateDetail(id)
      .then((data) => {
        setDetailData(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Gagal memuat detail:", error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p>Memuat data wilayah {id.toUpperCase()}...</p>;
  }

  if (!detailData) {
    return <p>Data untuk wilayah tersebut tidak ditemukan.</p>;
  }

  return (
    <div className="container">
      <Link to="/" style={{ display: 'inline-block', marginBottom: '20px' }}>
        ← Kembali ke Dashboard
      </Link>
      
      <h2>Statistik Wilayah: {id.toUpperCase()}</h2>
      <p style={{ color: '#666', fontSize: '14px' }}>
        Pembaruan terakhir: {detailData.lastUpdateEt || '-'}
      </p>

      <div className="grid" style={{ marginTop: '20px', marginBottom: '30px' }}>
        <StatCard title="Kasus Positif" value={detailData.positive} color="text-warning" />
        <StatCard title="Meninggal Dunia" value={detailData.death} color="text-danger" />
        <StatCard title="Sedang Dirawat" value={detailData.hospitalizedCurrently}/>
      </div>
    </div>
  );
};

export default StateDetail;
