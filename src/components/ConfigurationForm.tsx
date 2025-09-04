import React, { useState, useEffect } from 'react';
import { Play } from 'lucide-react';
import type { TestConfiguration } from '../types';

const MAX_FLIGHTS = 500;
const MAX_DAYS = 18;

interface ConfigurationFormProps {
  onStartTest: (config: TestConfiguration) => void;
  isTestRunning: boolean;
}

const ConfigurationForm: React.FC<ConfigurationFormProps> = ({ onStartTest, isTestRunning }) => {
  const [config, setConfig] = useState<TestConfiguration>({
    airlineCodes: '',
    totalFlights: 100,
    arrivalFlights: 50,
    departureFlights: 50,
    daysToRun: 1
  });

  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const hasValidAirlineCodes = config.airlineCodes.trim().length > 0;
    const hasValidFlights = config.totalFlights > 0;
    const hasValidDays = config.daysToRun > 0 && config.daysToRun <= MAX_DAYS;
    
    const isValid = 
      hasValidAirlineCodes && 
      hasValidFlights && 
      hasValidDays;
    setIsFormValid(isValid);
  }, [config]);

  const handleTotalFlightsChange = (value: number) => {
    const newTotal = Math.max(1, Math.min(MAX_FLIGHTS, value));
    setConfig(prev => ({
      ...prev,
      totalFlights: newTotal,
      arrivalFlights: Math.floor(newTotal / 2),
      departureFlights: newTotal - Math.floor(newTotal / 2)
    }));
  };

  const handleArrivalChange = (value: number) => {
    const newArrival = Math.max(0, Math.min(config.totalFlights, value));
    setConfig(prev => ({
      ...prev,
      arrivalFlights: newArrival,
      departureFlights: prev.totalFlights - newArrival
    }));
  };

  const handleDepartureChange = (value: number) => {
    const newDeparture = Math.max(0, Math.min(config.totalFlights, value));
    setConfig(prev => ({
      ...prev,
      departureFlights: newDeparture,
      arrivalFlights: prev.totalFlights - newDeparture
    }));
  };

  const handleSubmit = () => {
    if (isFormValid && !isTestRunning) {
      onStartTest(config);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Configuration</h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Airline Codes
          </label>
          <input
            type="text"
            required
            value={config.airlineCodes}
            onChange={(e) => setConfig(prev => ({ ...prev, airlineCodes: e.target.value }))}
            placeholder="Enter 2-letter IATA codes separated by commas (e.g., AI, BA, EK)"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">Use commas to separate multiple airline codes</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Total Flights Per Day (Max: {MAX_FLIGHTS})
          </label>
          <div className="space-y-3">
            <input
              type="range"
              min="1"
              max={MAX_FLIGHTS}
              value={config.totalFlights}
              onChange={(e) => handleTotalFlightsChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-track"
              style={{
                background: `linear-gradient(to right, var(--brand-primary) 0%, var(--brand-primary) ${(config.totalFlights / MAX_FLIGHTS) * 100}%, #e2e8f0 ${(config.totalFlights / MAX_FLIGHTS) * 100}%, #e2e8f0 100%)`
              }}
            />
            <div className="text-center">
              <span className="text-lg font-semibold" style={{ color: 'var(--brand-primary)' }}>{config.totalFlights}</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">Arrival/Departure Split</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                No. of Arrival Flights
              </label>
              <input
                type="number"
                min="0"
                max={config.totalFlights}
                value={config.arrivalFlights}
                onChange={(e) => handleArrivalChange(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center font-medium"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">
                No. of Departure Flights
              </label>
              <input
                type="number"
                min="0"
                max={config.totalFlights}
                value={config.departureFlights}
                onChange={(e) => handleDepartureChange(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center font-medium"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Days to Run Simulation (Max: {MAX_DAYS})
          </label>
          <input
            type="number"
            required
            min="1"
            max={MAX_DAYS}
            placeholder=""
            value={config.daysToRun}
            onChange={(e) => setConfig(prev => ({ ...prev, daysToRun: Number(e.target.value) }))}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              config.daysToRun > MAX_DAYS ? 'border-red-300 bg-red-50' : 'border-gray-300'
            }`}
          />
          <p className={`text-xs mt-1 ${
            config.daysToRun > MAX_DAYS ? 'text-red-500' : 'text-gray-500'
          }`}>
            {config.daysToRun > MAX_DAYS ? `Value cannot exceed ${MAX_DAYS} days` : `Maximum: ${MAX_DAYS} days`}
          </p>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!isFormValid || isTestRunning}
          className="w-full btn-primary py-3 rounded-md font-medium flex items-center justify-center space-x-2"
        >
          <Play className="w-4 h-4" />
          <span>Start Test</span>
        </button>
      </div>
    </div>
  );
};

export default ConfigurationForm;