import React, { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import { getUserRole } from '../../utils/roleFilter';

const MobileNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const userRole = getUserRole();

  const mainNavItems = [
    { label: 'Home', path: '/financial-dashboard', icon: 'Home' },
    { label: 'Budget', path: '/budget-planning', icon: 'Wallet' },
    { label: 'Invest', path: '/investment-portfolio', icon: 'TrendingUp' },
    { label: 'Activity', path: '/transaction-management', icon: 'Receipt' },
    { label: 'More', path: '/more-menu', icon: 'Menu' },
  ];

  const moreMenuPaths = useMemo(() => {
    const basePaths = ['/reports', '/money-tracker', '/savings', '/advisor', '/paper-trading', '/investment-quiz', '/profile', '/more-menu'];
    if (userRole === 'advisor') {
      basePaths.push('/advisor-dashboard');
    }
    return basePaths;
  }, [userRole]);

  const isActive = (path) => {
    if (path === '/more-menu') {
      return moreMenuPaths.includes(location.pathname);
    }
    return location.pathname === path;
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900 border-t border-slate-700 safe-area-bottom">
      <div className="flex items-stretch justify-around h-16">
        {mainNavItems.map((item) => (
          <button
            key={item.path}
            onClick={() => handleNavigation(item.path)}
            className={`flex flex-col items-center justify-center flex-1 py-2 transition-all duration-200 ${
              isActive(item.path)
                ? 'text-blue-400'
                : 'text-slate-400 active:text-slate-300'
            }`}
          >
            <div className={`p-1.5 rounded-xl transition-all duration-200 ${
              isActive(item.path) ? 'bg-blue-500/20' : ''
            }`}>
              <Icon name={item.icon} size={22} strokeWidth={isActive(item.path) ? 2.5 : 2} />
            </div>
            <span className={`text-[10px] font-medium mt-0.5 ${
              isActive(item.path) ? 'text-blue-400' : 'text-slate-500'
            }`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default MobileNavigation;
