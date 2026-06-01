import React from 'react';
import { useNavigate } from 'react-router-dom';

const DataTable = ({ data }) => {
  const navigate = useNavigate();

  if (!data || data.length === 0) {
    return <p>Tidak ada data wilayah yang ditemukan.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Kode Negara Bagian</th>
          <th>Terkonfirmasi</th>
          <th>Meninggal Dunia</th>
          <th>Banyak Dirawat</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.state}>
            <td><strong>{item.state}</strong></td>
            <td className="text-warning">{item.positive ? item.positive.toLocaleString() : '-'}</td>
            <td className="text-danger">{item.death ? item.death.toLocaleString() : '-'}</td>
            <td>{item.hospitalizedCurrently ? item.hospitalizedCurrently.toLocaleString() : '-'}</td>
            <td>
              <button onClick={() => navigate(`/state/${item.state.toLowerCase()}`)}>
                Detail
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DataTable;
