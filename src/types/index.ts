export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  origin: string;
  destination: string;
  scheduledTime: string;
  status: 'On Time' | 'Delayed' | 'Cancelled';
  lastUpdated: string;
  type: 'arrival' | 'departure';
}

export interface TestConfiguration {
  // CHANGED: airlineCodes is now an array of strings.
  airlineCodes: string[];
  totalFlights: number;
  arrivalFlights: number;
  departureFlights: number;
  daysToRun: number;
}

export interface TestStatus {
  status: 'idle' | 'running' | 'completed';
  startTime: string | null;
  elapsedTime: string;
  endTime: string | null;
  totalFlightsCreated: number;
  messagesPushed: number;
}

export type TabType = 'config' | 'flights';