import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { getSalesByYear, getTopCustomers } from '../services/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const [salesByYear, setSalesByYear] = useState([]);
  const [topCustomers, setTopCustomers] = useState([]);

  useEffect(() => {
    getSalesByYear().then(setSalesByYear).catch(console.error);
    getTopCustomers().then(setTopCustomers).catch(console.error);
  }, []);

  const chartData = {
    labels: salesByYear.map(item => item.year),
    datasets: [
      {
        label: 'Sales by Year',
        data: salesByYear.map(item => Number(item.totalSales)),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="page dashboard-page">
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Overview of sales, top customers, and order performance.</p>
      </div>

      <div className="grid grid-2">
        <section className="card">
          <h3>Sales by Year</h3>
          <Bar data={chartData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
        </section>

        <section className="card">
          <h3>Top 5 Customers</h3>
          <ul className="summary-list">
            {topCustomers.slice(0, 5).map(customer => (
              <li key={customer.customerName}>
                <strong>{customer.customerName}</strong>
                <span>{Number(customer.totalSpent).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
