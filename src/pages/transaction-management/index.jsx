import React, { useState, useEffect } from 'react';
import DashboardQuickActions from '../../components/ui/DashboardQuickActions';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import TransactionFilters from './components/TransactionFilters';
import TransactionTable from './components/TransactionTable';
import BulkActions from './components/BulkActions';
import AddTransactionModal from './components/AddTransactionModal';
import ReceiptUpload from './components/ReceiptUpload';
import TransactionSplit from './components/TransactionSplit';
import ReceiptScanner from '../../components/ui/ReceiptScanner';

const TransactionManagement = () => {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [selectedTransactions, setSelectedTransactions] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isReceiptUploadOpen, setIsReceiptUploadOpen] = useState(false);
  const [isReceiptScannerOpen, setIsReceiptScannerOpen] = useState(false);
  const [splitTransaction, setSplitTransaction] = useState(null);

  // Check URL params to auto-open scanner
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('openScanner') === 'true') {
      setIsReceiptScannerOpen(true);
      // Clean up URL
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  // Mock transaction data
  const mockTransactions = [
    {
      id: "1",
      date: "2025-11-15",
      description: "Whole Foods Market",
      merchant: "Whole Foods Market #1234",
      category: "food",
      account: "Checking Account",
      amount: 127.45,
      type: "expense",
      status: "completed"
    },
    {
      id: "2",
      date: "2025-11-14",
      description: "Salary Deposit",
      merchant: "ABC Corporation",
      category: "income",
      account: "Checking Account",
      amount: 5000.00,
      type: "income",
      status: "completed"
    },
    {
      id: "3",
      date: "2025-11-13",
      description: "Uber Ride",
      merchant: "Uber Technologies",
      category: "transportation",
      account: "Credit Card",
      amount: 24.80,
      type: "expense",
      status: "completed"
    },
    {
      id: "4",
      date: "2025-11-12",
      description: "Amazon Purchase",
      merchant: "Amazon.com",
      category: "shopping",
      account: "Credit Card",
      amount: 89.99,
      type: "expense",
      status: "pending"
    },
    {
      id: "5",
      date: "2025-11-11",
      description: "Netflix Subscription",
      merchant: "Netflix Inc",
      category: "entertainment",
      account: "Credit Card",
      amount: 15.99,
      type: "expense",
      status: "completed"
    },
    {
      id: "6",
      date: "2025-11-10",
      description: "Electric Bill",
      merchant: "City Electric Company",
      category: "utilities",
      account: "Checking Account",
      amount: 156.78,
      type: "expense",
      status: "completed"
    },
    {
      id: "7",
      date: "2025-11-09",
      description: "Doctor Visit",
      merchant: "Medical Center",
      category: "healthcare",
      account: "Checking Account",
      amount: 250.00,
      type: "expense",
      status: "completed"
    },
    {
      id: "8",
      date: "2025-11-08",
      description: "Stock Dividend",
      merchant: "Investment Broker",
      category: "investment",
      account: "Investment Account",
      amount: 125.50,
      type: "income",
      status: "completed"
    }
  ];

  useEffect(() => {
    setTransactions(mockTransactions);
    setFilteredTransactions(mockTransactions);
  }, []);

  const handleFiltersChange = (filters) => {
    let filtered = [...transactions];

    // Apply search filter
    if (filters?.search) {
      const searchTerm = filters?.search?.toLowerCase();
      filtered = filtered?.filter(transaction =>
        transaction?.description?.toLowerCase()?.includes(searchTerm) ||
        transaction?.merchant?.toLowerCase()?.includes(searchTerm) ||
        transaction?.category?.toLowerCase()?.includes(searchTerm) ||
        transaction?.amount?.toString()?.includes(searchTerm)
      );
    }

    // Apply date filters
    if (filters?.dateFrom) {
      filtered = filtered?.filter(transaction => transaction?.date >= filters?.dateFrom);
    }
    if (filters?.dateTo) {
      filtered = filtered?.filter(transaction => transaction?.date <= filters?.dateTo);
    }

    // Apply category filter
    if (filters?.category) {
      filtered = filtered?.filter(transaction => transaction?.category === filters?.category);
    }

    // Apply account filter
    if (filters?.account) {
      filtered = filtered?.filter(transaction => transaction?.account?.toLowerCase()?.includes(filters?.account));
    }

    // Apply status filter
    if (filters?.status) {
      filtered = filtered?.filter(transaction => transaction?.status === filters?.status);
    }

    // Apply amount filters
    if (filters?.amountMin) {
      filtered = filtered?.filter(transaction => transaction?.amount >= parseFloat(filters?.amountMin));
    }
    if (filters?.amountMax) {
      filtered = filtered?.filter(transaction => transaction?.amount <= parseFloat(filters?.amountMax));
    }

    setFilteredTransactions(filtered);
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }

    const sorted = [...filteredTransactions]?.sort((a, b) => {
      if (key === 'amount') {
        return direction === 'asc' ? a?.[key] - b?.[key] : b?.[key] - a?.[key];
      }
      if (key === 'date') {
        return direction === 'asc' 
          ? new Date(a[key]) - new Date(b[key])
          : new Date(b[key]) - new Date(a[key]);
      }
      const aValue = a?.[key]?.toString()?.toLowerCase() || '';
      const bValue = b?.[key]?.toString()?.toLowerCase() || '';
      return direction === 'asc' 
        ? aValue?.localeCompare(bValue)
        : bValue?.localeCompare(aValue);
    });

    setFilteredTransactions(sorted);
    setSortConfig({ key, direction });
  };

  const handleAddTransaction = (transactionData) => {
    const newTransaction = {
      ...transactionData,
      id: Date.now()?.toString()
    };
    
    setTransactions(prev => [newTransaction, ...prev]);
    setFilteredTransactions(prev => [newTransaction, ...prev]);
  };

  const handleEditTransaction = (transaction) => {
    // Open edit modal with transaction data
    console.log('Edit transaction:', transaction);
  };

  const handleDeleteTransaction = (transactionId) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      setTransactions(prev => prev?.filter(t => t?.id !== transactionId));
      setFilteredTransactions(prev => prev?.filter(t => t?.id !== transactionId));
      setSelectedTransactions(prev => prev?.filter(id => id !== transactionId));
    }
  };

  const handleSplitTransaction = (transaction) => {
    setSplitTransaction(transaction);
  };

  const handleSaveSplit = (splitData) => {
    console.log('Save split:', splitData);
    // Process split transaction logic here
  };

  const handleBulkAction = (action, data = {}) => {
    switch (action) {
      case 'categorize':
        setTransactions(prev => prev?.map(t => 
          selectedTransactions?.includes(t?.id) 
            ? { ...t, category: data?.category }
            : t
        ));
        setFilteredTransactions(prev => prev?.map(t => 
          selectedTransactions?.includes(t?.id) 
            ? { ...t, category: data?.category }
            : t
        ));
        break;
      case 'delete':
        setTransactions(prev => prev?.filter(t => !selectedTransactions?.includes(t?.id)));
        setFilteredTransactions(prev => prev?.filter(t => !selectedTransactions?.includes(t?.id)));
        break;
      case 'export':
        // Export selected transactions
        console.log('Export transactions:', selectedTransactions);
        break;
      case 'markCompleted':
        setTransactions(prev => prev?.map(t => 
          selectedTransactions?.includes(t?.id) 
            ? { ...t, status: 'completed' }
            : t
        ));
        setFilteredTransactions(prev => prev?.map(t => 
          selectedTransactions?.includes(t?.id) 
            ? { ...t, status: 'completed' }
            : t
        ));
        break;
      case 'markPending':
        setTransactions(prev => prev?.map(t => 
          selectedTransactions?.includes(t?.id) 
            ? { ...t, status: 'pending' }
            : t
        ));
        setFilteredTransactions(prev => prev?.map(t => 
          selectedTransactions?.includes(t?.id) 
            ? { ...t, status: 'pending' }
            : t
        ));
        break;
      default:
        console.log('Bulk action:', action, data);
    }
    setSelectedTransactions([]);
  };

  const handleReceiptProcessed = (receiptData) => {
    console.log('Receipt processed:', receiptData);
    // Auto-populate add transaction form with OCR data
  };

  // Handle transaction from AI Receipt Scanner
  const handleScannedTransaction = (transactionData) => {
    const newTransaction = {
      id: Date.now()?.toString(),
      date: transactionData.date,
      description: transactionData.description,
      merchant: transactionData.merchant,
      category: transactionData.category.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-'),
      account: 'Checking Account',
      amount: transactionData.amount,
      type: transactionData.type,
      status: 'completed',
      source: 'receipt_scan'
    };
    
    setTransactions(prev => [newTransaction, ...prev]);
    setFilteredTransactions(prev => [newTransaction, ...prev]);
    
    // Show success notification
    alert(`Transaction added: ${transactionData.merchant} - ₹${transactionData.amount}`);
  };

  // Calculate stats
  const totalIncome = transactions?.filter(t => t?.type === 'income')?.reduce((sum, t) => sum + t?.amount, 0) || 0;
  const totalExpenses = transactions?.filter(t => t?.type === 'expense')?.reduce((sum, t) => sum + t?.amount, 0) || 0;
  const pendingCount = transactions?.filter(t => t?.status === 'pending')?.length || 0;

  return (
    <>
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end mb-5">
        <div className="flex items-center gap-2">
          {/* Action Buttons */}
          <button
            onClick={() => setIsReceiptScannerOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-gradient-to-r from-violet-600 to-purple-700 rounded-lg hover:from-violet-700 hover:to-purple-800 transition-colors"
          >
            <Icon name="ScanLine" size={14} />
            <span className="hidden sm:inline">AI Scan</span>
          </button>
          
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <Icon name="Plus" size={14} />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* Quick Stats - Tight 4-card row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {/* Total Transactions */}
        <div className="bg-white rounded-xl border border-gray-100 p-3 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
            <Icon name="Receipt" size={14} className="text-indigo-600" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Transactions</p>
            <p className="text-sm font-bold text-gray-900">{transactions?.length}</p>
          </div>
        </div>

        {/* Total Income */}
        <div className="bg-white rounded-xl border border-gray-100 p-3 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0">
            <Icon name="TrendingUp" size={14} className="text-emerald-600" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Income</p>
            <p className="text-sm font-bold text-emerald-600">${totalIncome.toLocaleString()}</p>
          </div>
        </div>

        {/* Total Expenses */}
        <div className="bg-white rounded-xl border border-gray-100 p-3 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
            <Icon name="TrendingDown" size={14} className="text-red-500" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Expenses</p>
            <p className="text-sm font-bold text-red-500">${totalExpenses.toLocaleString()}</p>
          </div>
        </div>

        {/* Pending */}
        <div className="bg-white rounded-xl border border-gray-100 p-3 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
            <Icon name="Clock" size={14} className="text-amber-500" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Pending</p>
            <p className="text-sm font-bold text-amber-500">{pendingCount}</p>
          </div>
        </div>
      </div>

      {/* AI Insights Strip */}
      <div className="bg-gradient-to-r from-violet-50 to-indigo-50 rounded-xl border border-violet-100 p-3 mb-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-violet-100 flex items-center justify-center">
              <Icon name="Sparkles" size={14} className="text-violet-600" />
            </div>
            <span className="text-xs font-medium text-violet-900">AI Insights for this period</span>
          </div>
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5 text-xs">
              <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                <Icon name="Tag" size={10} className="text-emerald-600" />
              </div>
              <span className="text-gray-600"><span className="font-semibold text-emerald-600">4</span> transactions auto-categorized</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs">
              <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center">
                <Icon name="Copy" size={10} className="text-amber-600" />
              </div>
              <span className="text-gray-600"><span className="font-semibold text-amber-600">2</span> potential duplicates</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs">
              <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                <Icon name="AlertTriangle" size={10} className="text-red-500" />
              </div>
              <span className="text-gray-600"><span className="font-semibold text-red-500">1</span> unusual amount flagged</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <TransactionFilters
        onFiltersChange={handleFiltersChange}
        totalTransactions={transactions?.length}
        filteredCount={filteredTransactions?.length}
      />

      {/* Bulk Actions */}
      <BulkActions
        selectedCount={selectedTransactions?.length}
        onBulkAction={handleBulkAction}
        onClearSelection={() => setSelectedTransactions([])}
      />

      {/* Transaction Table */}
      <TransactionTable
        transactions={filteredTransactions}
        selectedTransactions={selectedTransactions}
        onSelectionChange={setSelectedTransactions}
        onSort={handleSort}
        sortConfig={sortConfig}
        onEdit={handleEditTransaction}
        onDelete={handleDeleteTransaction}
        onSplit={handleSplitTransaction}
      />

      {/* Receipt Upload Modal */}
      {isReceiptUploadOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg shadow-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-semibold text-foreground">Upload Receipt</h2>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                onClick={() => setIsReceiptUploadOpen(false)}
              />
            </div>
            <div className="p-6">
              <ReceiptUpload onReceiptProcessed={handleReceiptProcessed} />
            </div>
          </div>
        </div>
      )}
      {/* Modals */}
      <AddTransactionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleAddTransaction}
      />
      <TransactionSplit
        transaction={splitTransaction}
        isOpen={!!splitTransaction}
        onClose={() => setSplitTransaction(null)}
        onSave={handleSaveSplit}
      />

      {/* AI Receipt Scanner */}
      <ReceiptScanner
        isOpen={isReceiptScannerOpen}
        onClose={() => setIsReceiptScannerOpen(false)}
        onTransactionExtracted={handleScannedTransaction}
      />
    </>
  );
};

export default TransactionManagement;