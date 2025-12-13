import React, { useState, useEffect } from 'react';
import DashboardQuickActions from '../../components/ui/DashboardQuickActions';
import Icon from '../../components/AppIcon';

import CashFlowChart from './components/CashFlowChart';
import RecentTransactions from './components/RecentTransactions';
import AccountBalances from './components/AccountBalances';
import NotificationPanel from './components/NotificationPanel';
import TimePeriodSelector from './components/TimePeriodSelector';
import RoleDashboardWidgets from './components/RoleDashboardWidgets';
import PortfolioManagement from './components/PortfolioManagement';
import { getUserRole, hasFeatureAccess, ROLES, getRoleDashboardWidgets } from '../../utils/roleFilter';

const FinancialDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [notifications, setNotifications] = useState([]);
  const [aiRebalanceToast, setAiRebalanceToast] = useState(null);

  // Listen for AI rebalance completion from portfolio page
  useEffect(() => {
    const handleAiRebalance = (event) => {
      setAiRebalanceToast(event.detail);
      setTimeout(() => setAiRebalanceToast(null), 10000);
    };

    window.addEventListener('aiRebalanceComplete', handleAiRebalance);

    // Check localStorage for recent AI notification on page load
    const stored = localStorage.getItem('aiRebalanceNotification');
    if (stored) {
      const notification = JSON.parse(stored);
      if (notification.isNew) {
        setAiRebalanceToast(notification);
        localStorage.removeItem('aiRebalanceNotification');
        setTimeout(() => setAiRebalanceToast(null), 10000);
      }
    }

    return () => window.removeEventListener('aiRebalanceComplete', handleAiRebalance);
  }, []);

  // Mock data for cash flow chart
  const cashFlowData = [
    { period: 'Jan', income: 8200, expenses: 5100 },
    { period: 'Feb', income: 8500, expenses: 5300 },
    { period: 'Mar', income: 8300, expenses: 4900 },
    { period: 'Apr', income: 8700, expenses: 5400 },
    { period: 'May', income: 8400, expenses: 5200 },
    { period: 'Jun', income: 8600, expenses: 5100 },
    { period: 'Jul', income: 8500, expenses: 5240 }
  ];

  // Mock data for recent transactions
  const recentTransactions = [
    {
      id: 1,
      description: 'Salary Deposit - Tech Corp',
      amount: 8500,
      category: 'Income',
      date: '2025-11-15T10:00:00Z'
    },
    {
      id: 2,
      description: 'Grocery Store - Whole Foods',
      amount: -127.45,
      category: 'Food & Dining',
      date: '2025-11-14T18:30:00Z'
    },
    {
      id: 3,
      description: 'Gas Station - Shell',
      amount: -45.20,
      category: 'Transportation',
      date: '2025-11-14T08:15:00Z'
    },
    {
      id: 4,
      description: 'Netflix Subscription',
      amount: -15.99,
      category: 'Entertainment',
      date: '2025-11-13T12:00:00Z'
    },
    {
      id: 5,
      description: 'Investment Transfer - Vanguard',
      amount: -1000,
      category: 'Investment',
      date: '2025-11-12T14:20:00Z'
    }
  ];

  // Mock data for account balances
  const accountBalances = [
    {
      id: 1,
      name: 'Chase Checking',
      type: 'checking',
      balance: 12450.75,
      accountNumber: '1234567890',
      lastSync: '2025-11-17T16:15:00Z'
    },
    {
      id: 2,
      name: 'Chase Savings',
      type: 'savings',
      balance: 25800.00,
      accountNumber: '0987654321',
      lastSync: '2025-11-17T16:10:00Z'
    },
    {
      id: 3,
      name: 'Vanguard 401k',
      type: 'investment',
      balance: 89200.50,
      accountNumber: '5555666677',
      lastSync: '2025-11-17T15:45:00Z'
    },
    {
      id: 4,
      name: 'Chase Freedom Card',
      type: 'credit',
      balance: -1240.30,
      accountNumber: '4444333322',
      lastSync: '2025-11-17T16:12:00Z'
    }
  ];

  // Initialize notifications
  useEffect(() => {
    const mockNotifications = [
      {
        id: 1,
        type: 'bill_reminder',
        priority: 'high',
        title: 'Credit Card Payment Due',
        message: `Your Chase Freedom card payment of $1,240.30 is due in 3 days. Set up autopay to avoid late fees and maintain your credit score.`,
        timestamp: '2025-11-17T14:30:00Z',
        actionRequired: true,
        actionButton: {
          text: 'Pay Now',
          onClick: () => window.location.href = '/transaction-management?action=pay-bill'
        }
      },
      {
        id: 2,
        type: 'goal_milestone',
        priority: 'medium',
        title: 'Emergency Fund Goal Achieved!',
        message: `Congratulations! You've reached your emergency fund goal of $25,000. Consider increasing your investment contributions or setting a new savings target.`,
        timestamp: '2025-11-17T12:15:00Z',
        actionRequired: false,
        actionButton: {
          text: 'View Goals',
          onClick: () => window.location.href = '/budget-planning?tab=goals'
        }
      },
      {
        id: 3,
        type: 'budget_overage',
        priority: 'medium',
        title: 'Dining Budget Alert',
        message: `You've spent $420 on dining this month, which is 105% of your $400 budget. Consider cooking more meals at home to stay on track.`,
        timestamp: '2025-11-17T10:45:00Z',
        actionRequired: false
      },
      {
        id: 4,
        type: 'investment_alert',
        priority: 'low',
        title: 'Portfolio Rebalancing Suggested',
        message: `Your portfolio allocation has drifted from your target. Consider rebalancing to maintain your desired risk level and investment strategy.`,
        timestamp: '2025-11-16T16:20:00Z',
        actionRequired: false,
        actionButton: {
          text: 'View Portfolio',
          onClick: () => window.location.href = '/investment-portfolio'
        }
      }
    ];
    setNotifications(mockNotifications);
  }, []);

  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
    // In a real app, this would trigger data refetch
  };

  const handleViewAllTransactions = () => {
    window.location.href = '/transaction-management';
  };

  const handleViewAllNotifications = () => {
    // In a real app, this would navigate to a notifications page
    console.log('View all notifications');
  };

  const handleDismissNotification = (notificationId) => {
    setNotifications(prev => prev?.filter(n => n?.id !== notificationId));
  };

  const userRole = getUserRole();
  const widgets = getRoleDashboardWidgets();

  // Calculate totals for key overview
  const totalBalance = accountBalances.reduce((acc, account) => acc + account.balance, 0);
  const monthlyIncome = 8500;
  const monthlyExpenses = 5240;
  const monthlySurplus = monthlyIncome - monthlyExpenses;

  // Get role info for styling
  const getRoleInfo = (role) => {
    const roleMap = {
      [ROLES?.STUDENT]: { icon: 'GraduationCap', color: 'text-blue-600', bg: 'bg-blue-50', label: 'Student' },
      [ROLES?.GIG_WORKER]: { icon: 'Car', color: 'text-green-600', bg: 'bg-green-50', label: 'Gig Worker' },
      [ROLES?.PROFESSIONAL]: { icon: 'Briefcase', color: 'text-purple-600', bg: 'bg-purple-50', label: 'Professional' },
      [ROLES?.ENTREPRENEUR]: { icon: 'Building', color: 'text-orange-600', bg: 'bg-orange-50', label: 'Entrepreneur' }
    };
    return roleMap?.[role] || { icon: 'User', color: 'text-gray-600', bg: 'bg-gray-50', label: 'User' };
  };

  const roleInfo = getRoleInfo(userRole);

  return (
    <>
      {/* ===== DASHBOARD SECTION ===== */}
      <PortfolioManagement />
    </>
  );
};

export default FinancialDashboard;