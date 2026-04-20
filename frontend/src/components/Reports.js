import { useEffect, useState } from 'react';
import PivotTableUI from 'react-pivottable/PivotTableUI';
import 'react-pivottable/pivottable.css';
import { getOrderSummary, getPivotOrders } from '../services/api';

export default function Reports() {
  const [summary, setSummary] = useState([]);
  const [pivotData, setPivotData] = useState([]);
  const [pivotState, setPivotState] = useState({});

  useEffect(() => {
    getOrderSummary().then(setSummary).catch(console.error);
    getPivotOrders().then(setPivotData).catch(console.error);
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h2>Reports</h2>
        <p>Interactive summaries and data reports for orders.</p>
      </div>

      <section className="card">
        <h3>Order Status Summary</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Count</th>
            </tr>
          </thead>
          <tbody>
            {summary.map(row => (
              <tr key={row.status}>
                <td>{row.status}</td>
                <td>{row.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h3>Pivot Table</h3>
        <PivotTableUI
          data={pivotData}
          onChange={(s) => setPivotState(s)}
          {...pivotState}
        />
      </section>
    </div>
  );
}
