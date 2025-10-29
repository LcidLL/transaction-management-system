import React, { useState, useEffect } from 'react';
import './App.css';
import TransactionTable from './components/TransactionTable';
import AddTransactionModal from './components/AddTransactionModal';
import ThemeToggle from './components/ThemeToggle';
import { getTransactions, createTransaction } from './api/transactions';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('All');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.body.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTransactions();
      setTransactions(data);
    } catch (err) {
      setError('Failed to fetch transactions. Make sure your Rails server is running.');
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTransaction = async (formData) => {
    try {
      const newTransaction = await createTransaction(formData);
      setTransactions([...transactions, newTransaction]);
      setIsModalOpen(false);
    } catch (err) {
      alert('Failed to add transaction. Please try again.');
      console.error('Error adding transaction:', err);
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const getFilteredTransactions = () => {
    if (activeTab === 'All') {
      return transactions;
    }
    return transactions.filter(t => t['Status'] === activeTab);
  };

  const getTabCount = (status) => {
    if (status === 'All') return transactions.length;
    return transactions.filter(t => t['Status'] === status).length;
  };

  const filteredTransactions = getFilteredTransactions();

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <h1>Transaction Management</h1>
          <div className="header-actions">
            <ThemeToggle isDark={isDarkMode} onToggle={toggleTheme} />
            <button className="add-button" onClick={() => setIsModalOpen(true)}>
              Add Transaction
            </button>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="tabs-container">
          <div className="tabs">
            {['All', 'Pending', 'Settled', 'Failed'].map((tab) => (
              <button
                key={tab}
                className={`tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab} Transactions
                <span className="tab-count">{getTabCount(tab)}</span>
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading transactions...</div>
        ) : (
          <TransactionTable transactions={filteredTransactions} />
        )}

        <AddTransactionModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddTransaction}
        />
      </div>
    </div>
  );
}

export default App;