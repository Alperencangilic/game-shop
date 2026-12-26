import React, { useState, useEffect } from 'react';

import client from '../../api';
import Card from '../UI/Card';

const Reports = (props) => {
  const [report, setReport] = useState(null);
  const [error, setError] = useState(null);
  const [refresh, setRefresh] = useState(0);

  //get report from database
  useEffect(() => {
    client
      .get('/getReports/' + props.user.id)
      .then((response) => {
        if (response.data.error) {
          setError(response.data.error);
        } else {
          setReport(response.data.data);
          setError(null);
        }
      })
      .catch(() => {
        setError('Server is not running. Please start the back-end.');
      });
  }, [props.user.id, refresh]);

  if (error) return <p className="error-text">{error}</p>;
  if (!report) return <p>Loading report...</p>;

  //longest bar
  let maxSold = 1;
  report.bestSellers.forEach((item) => {
    if (item.sold > maxSold) maxSold = item.sold;
  });

  return (
    <Card className="admin-section">
      <h3>Best-selling games</h3>
      <button className="secondary" onClick={() => setRefresh(refresh + 1)}>
        Refresh
      </button>

      {/* totals */}
      <div className="summary">
        <div className="summary__box">
          <p>Total orders</p>
          <h3>{report.totalOrders}</h3>
        </div>
        <div className="summary__box">
          <p>Total revenue</p>
          <h3>${report.totalRevenue.toFixed(2)}</h3>
        </div>
        <div className="summary__box">
          <p>Customers</p>
          <h3>{report.totalCustomers}</h3>
        </div>
      </div>

      {report.bestSellers.length === 0 ? (
        <p>No sales yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Game</th>
              <th>Genre</th>
              <th>Sold</th>
              <th>Revenue</th>
              <th>Chart</th>
            </tr>
          </thead>
          <tbody>
            {report.bestSellers.map((item, index) => (
              <tr key={item.name}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.genre}</td>
                <td>{item.sold}</td>
                <td>${item.revenue.toFixed(2)}</td>
                <td className="bar-cell">
                  <div className="bar" style={{ width: (item.sold / maxSold) * 100 + '%' }}></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Card>
  );
};

export default Reports;
