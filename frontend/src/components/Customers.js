import { useEffect, useState } from 'react';
import { getCustomers, searchCustomers } from '../services/api';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState('');

  useEffect(() => {
    getCustomers().then(setCustomers).catch(console.error);
  }, []);

  const handleSearch = () => {
    searchCustomers({ q: query, country }).then(setCustomers).catch(console.error);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2>Customers</h2>
        <p>Browse customer records and contact information.</p>
      </div>

      <section className="card">
        <div className="form-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or contact"
          />
          <input
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Country"
          />
          <button onClick={handleSearch}>Search</button>
        </div>
      </section>

      <section className="card">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Contact</th>
              <th>City</th>
              <th>Country</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.customerNumber}>
                <td>{customer.customerNumber}</td>
                <td>{customer.customerName}</td>
                <td>{customer.contactFirstName} {customer.contactLastName}</td>
                <td>{customer.city}</td>
                <td>{customer.country}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
