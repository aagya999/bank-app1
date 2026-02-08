import React, { useState } from "react";

function Withdraw({ balance, setBalance, transactions, setTransactions }) {
  const [amount, setAmount] = useState("");

  const handleWithdraw = () => {
    if (!amount || amount <= 0) return;
    if (Number(amount) > balance) return;

    setBalance(prev => prev - Number(amount));

    setTransactions(prev => [
      ...prev,
      {
        type: "withdraw",
        amount: Number(amount),
        date: new Date().toLocaleString(),
      },
    ]);

    setAmount("");
  };

  const withdrawHistory = (transactions || []).filter(
    t => t.type === "withdraw"
  );

  return (
    <div>
      <h2>Withdraw</h2>
      <p>Current Balance: Rs. {balance}</p>

      <input
        type="number"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />
      <button onClick={handleWithdraw}>Withdraw</button>

      <h3>Withdraw History</h3>
      {withdrawHistory.length === 0 ? (
        <p>No withdrawals yet</p>
      ) : (
        <ul>
          {withdrawHistory.map((t, i) => (
            <li key={i}>
              {t.date} — Rs. {t.amount}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Withdraw;
