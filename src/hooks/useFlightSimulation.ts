import { useState, useCallback } from 'react';
import type { Flight, TestStatus, TestConfiguration } from '../types';

const generateRandomFlight = (config: TestConfiguration, index: number): Flight => {
  const airlines = config.airlineCodes.split(',').map(code => code.trim().toUpperCase()).filter(code => code.length === 2);
  const airports = ['JFK', 'LAX', 'ORD', 'DFW', 'DEN', 'ATL', 'SFO', 'SEA', 'LAS', 'MCO'];
  const statuses: Flight['status'][] = ['On Time', 'Delayed', 'Cancelled'];
  
  const randomAirline = airlines[Math.floor(Math.random() * airlines.length)] || 'AA';
  const randomOrigin = airports[Math.floor(Math.random() * airports.length)];
  let randomDestination = airports[Math.floor(Math.random() * airports.length)];
  while (randomDestination === randomOrigin) {
    randomDestination = airports[Math.floor(Math.random() * airports.length)];
  }
  
  const isArrival = index < config.arrivalFlights;
  const flightNumber = `${randomAirline}${1000 + Math.floor(Math.random() * 8999)}`;
  
  const now = new Date();
  const scheduledTime = new Date(now.getTime() + Math.random() * 24 * 60 * 60 * 1000);
  
  return {
    id: `flight-${index}-${Date.now()}`,
    flightNumber,
    airline: randomAirline,
    origin: isArrival ? randomDestination : randomOrigin,
    destination: isArrival ? randomOrigin : randomDestination,
    scheduledTime: scheduledTime.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    }),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    lastUpdated: new Date().toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    }),
    type: isArrival ? 'arrival' : 'departure'
  };
};

export const useFlightSimulation = () => {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [testStatus, setTestStatus] = useState<TestStatus>({
    status: 'idle',
    startTime: null,
    elapsedTime: '00:00',
    endTime: null,
    totalFlightsCreated: 0,
    messagesPushed: 0
  });

  const startTest = useCallback((config: TestConfiguration) => {
    const startTime = new Date();
    
    setTestStatus({
      status: 'running',
      startTime: startTime.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }),
      elapsedTime: '00:00',
      endTime: null,
      totalFlightsCreated: 0,
      messagesPushed: 0
    });

    // Simulate test progress
    const interval = setInterval(() => {
      const now = new Date();
      const elapsed = Math.floor((now.getTime() - startTime.getTime()) / 1000);
      const minutes = Math.floor(elapsed / 60);
      const seconds = elapsed % 60;
      
      setTestStatus(prev => ({
        ...prev,
        elapsedTime: `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      }));
    }, 1000);

    // Simulate flight generation
    setTimeout(() => {
      const totalFlights = config.totalFlights * config.daysToRun;
      const newFlights: Flight[] = [];
      
      for (let i = 0; i < totalFlights; i++) {
        newFlights.push(generateRandomFlight(config, i));
      }
      
      setFlights(newFlights);
      
      const endTime = new Date();
      setTestStatus(prev => ({
        ...prev,
        status: 'completed',
        endTime: endTime.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: true 
        }),
        totalFlightsCreated: totalFlights,
        messagesPushed: totalFlights
      }));
      
      clearInterval(interval);
    }, 3000);
    
  }, []);

  return {
    flights,
    testStatus,
    startTest
  };
};