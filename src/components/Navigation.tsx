import React from 'react';
import type { TabType } from '../types';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="flex justify-center space-x-4 py-6 bg-var(--background-light)">
      <button
        onClick={() => onTabChange('config')}
        className={`nav-tab text-sm font-medium ${
          activeTab === 'config' ? 'active' : 'inactive'
        }`}
      >
        Test Configuration & Status
      </button>
      
      <button
        onClick={() => onTabChange('flights')}
        className={`nav-tab text-sm font-medium ${
          activeTab === 'flights' ? 'active' : 'inactive'
        }`}
      >
        Flight List
      </button>
    </nav>
  );
};

export default Navigation;