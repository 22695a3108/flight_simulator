import React from 'react';
import type { TestStatus as TestStatusType } from '../types';

interface TestStatusProps {
  status: TestStatusType;
}

const TestStatus: React.FC<TestStatusProps> = ({ status }) => {
  const getStatusClass = () => {
    switch (status.status) {
      case 'completed':
        return 'status-complete';
      case 'running':
        return 'status-pending';
      default:
        return 'status-idle';
    }
  };

  const getStatusText = () => {
    switch (status.status) {
      case 'completed':
        return 'Completed';
      case 'running':
        return 'In Progress';
      default:
        return 'Idle';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Test Status</h2>
      
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${getStatusClass()}`} style={{
            backgroundColor: status.status === 'completed' ? 'var(--status-complete)' :
                            status.status === 'running' ? 'var(--status-pending)' : '#94a3b8'
          }}></div>
          <span className="text-sm font-medium">Status: {getStatusText()}</span>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Test Start Time:</span>
            <span className="text-sm font-medium">{status.startTime || '-'}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Elapsed Time:</span>
            <span className="text-sm font-medium">{status.elapsedTime}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">End Time:</span>
            <span className="text-sm font-medium">{status.endTime || '-'}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Total Flights Created:</span>
            <span className="text-sm font-medium brand-primary-text">{status.totalFlightsCreated}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Messages Pushed to Queue:</span>
            <span className="text-sm font-medium">{status.messagesPushed}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestStatus;