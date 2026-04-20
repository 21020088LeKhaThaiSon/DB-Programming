import { useEffect, useState } from 'react';
import { getOrders, searchOrders } from '../services/api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    getOrders().then(setOrders).catch(console.error);
  }, []);

  const handleSearch = () => {
    searchOrders({ q: query, status }).then(setOrders).catch(console.error);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Orders</h2>
        <p>View recent orders and shipping statuses.</p>
      </div>

      <section className="card">
        <div className="form-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by order number or status"
          />
          <input
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            placeholder="Status"
          />
          <button onClick={handleSearch}>Search</button>
        </div>
      </section>

      <section className="card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order #</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Order Date</th>
              <th>Shipped Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.orderNumber}>
                <td>{order.orderNumber}</td>
                <td>{order.customerNumber}</td>
                <td>{order.status}</td>
                <td>{order.orderDate}</td>
                <td>{order.shippedDate || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
