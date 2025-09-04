import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Flight } from '../types';

interface FlightListProps {
  flights: Flight[];
}

const FLIGHTS_PER_PAGE = 50;

const FlightList: React.FC<FlightListProps> = ({ flights }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredFlights = useMemo(() => {
    return flights.filter(flight =>
      flight.flightNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flight.airline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flight.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flight.destination.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [flights, searchTerm]);

  const totalPages = Math.ceil(filteredFlights.length / FLIGHTS_PER_PAGE);
  const startIndex = (currentPage - 1) * FLIGHTS_PER_PAGE;
  const endIndex = startIndex + FLIGHTS_PER_PAGE;
  const currentFlights = filteredFlights.slice(startIndex, endIndex);

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Generated Flights</h2>
        <p className="text-gray-600 text-sm">View and search through all generated flight data</p>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by Flight Number, Origin, or Destination..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="mb-4">
        <span className="text-sm text-gray-600">
          Showing {Math.min(startIndex + 1, filteredFlights.length)} of {filteredFlights.length} flights
        </span>
      </div>

      {currentFlights.length > 0 ? (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Flight Number</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Airline</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Origin</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Destination</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Scheduled Time</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Last Updated</th>
                </tr>
              </thead>
              <tbody>
                {currentFlights.map((flight) => (
                  <tr key={flight.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{flight.flightNumber}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{flight.airline}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{flight.origin}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{flight.destination}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{flight.scheduledTime}</td>
                    <td className="py-3 px-4">
                      <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                        flight.status === 'On Time' ? 'bg-green-100 text-green-800' :
                        flight.status === 'Delayed' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {flight.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900">{flight.lastUpdated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center space-x-4 mt-6">
              <button
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ color: currentPage === 1 ? '#94a3b8' : 'var(--brand-primary)' }}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </button>
              
              <span className="text-sm text-gray-700">
                Page {currentPage} of {totalPages}
              </span>
              
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ color: currentPage === totalPages ? '#94a3b8' : 'var(--brand-primary)' }}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">No flights generated yet.</p>
        </div>
      )}
    </div>
  );
};

export default FlightList;