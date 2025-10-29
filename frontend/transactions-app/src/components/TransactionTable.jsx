import React from 'react';
import './TransactionTable.css';

const TransactionTable = ({ transactions }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return '#FFC107';
      case 'Settled':
        return '#4CAF50';
      case 'Failed':
        return '#F44336';
      default:
        return '#999';
    }
  };

  return (
    <div className="table-container">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Transaction Date</th>
            <th>Account Number</th>
            <th>Account Holder Name</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center' }}>
                No transactions found
              </td>
            </tr>
          ) : (
            transactions.map((transaction, index) => (
              <tr key={index}>
                <td>{transaction['Transaction Date']}</td>
                <td>{transaction['Account Number']}</td>
                <td>{transaction['Account Holder Name']}</td>
                <td>${parseFloat(transaction['Amount']).toFixed(2)}</td>
                <td>
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(transaction['Status']) }}
                  >
                    {transaction['Status']}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;