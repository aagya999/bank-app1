import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../provider/AuthContextProvider';

function HomePage() {
  const navigate = useNavigate();
  const { balance } = useAuth(); // get balance from context
  const recentTransactions = [
    { id: 1, type: 'Deposit', amount: 500 },
    { id: 2, type: 'Withdrawal', amount: 200 },
    { id: 3, type: 'Deposit', amount: 1000 },
  ];

  return (
    <div>
      <h1>Welcome to MyBank</h1>

      <div style={{ backgroundColor: '#3498db', color: '#fff', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
        <h2>Current Balance</h2>
        <p style={{ fontSize: '2rem' }}>${balance}</p>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <button
          onClick={() => navigate('/deposit')}
          style={{ flex: 1, padding: '15px', borderRadius: '10px', backgroundColor: '#2ecc71', color: '#fff', border: 'none' }}
        >
          Deposit
        </button>
        <button
          onClick={() => navigate('/withdraw')}
          style={{ flex: 1, padding: '15px', borderRadius: '10px', backgroundColor: '#e74c3c', color: '#fff', border: 'none' }}
        >
          Withdraw
        </button>
      </div>

      <div>
        <h2>Recent Transactions</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ borderBottom: '1px solid #ccc', padding: '10px' }}>Type</th>
              <th style={{ borderBottom: '1px solid #ccc', padding: '10px' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {recentTransactions.map(tx => (
              <tr key={tx.id}>
                <td style={{ padding: '10px' }}>{tx.type}</td>
                <td style={{ padding: '10px' }}>${tx.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default HomePage;
