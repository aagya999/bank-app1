import React, { useState } from 'react';

function Deposit() {
  const [amount, setAmount] = useState('');
  const [balance, setBalance] = useState(1000); // initial balance

  const handleDeposit = () => {
    const num = parseFloat(amount);
    if (!isNaN(num) && num > 0) {
      setBalance(prev => prev + num);
      setAmount('');
      alert(`Deposited $${num}. New balance: $${balance + num}`);
    } else {
      alert('Enter a valid amount');
    }
  };

  return (
    <div>
      <h1>Deposit</h1>
      <p>Current Balance: ${balance}</p>
      <input
        type="number"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        placeholder="Enter amount"
      />
      <button onClick={handleDeposit} style={{ marginLeft: '10px' }}>Deposit</button>
    </div>
  );
}

export default Deposit;
