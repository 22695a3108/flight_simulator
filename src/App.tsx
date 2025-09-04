import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import ConfigurationForm from './components/ConfigurationForm';
import TestStatus from './components/TestStatus';
import FlightList from './components/FlightList';
import Footer from './components/Footer';
import { useFlightSimulation } from './hooks/useFlightSimulation';
import type { TabType } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('config');
  const { flights, testStatus, startTest } = useFlightSimulation();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <Navigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
      />
      
      <main className="max-w-7xl mx-auto px-6 py-6">
        {activeTab === 'config' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ConfigurationForm 
              onStartTest={startTest}
              isTestRunning={testStatus.status === 'running'}
            />
            <TestStatus status={testStatus} />
          </div>
        ) : (
          <FlightList flights={flights} />
        )}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;