import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Logo positioned in top corner */}
        <div className="absolute top-4 left-6">
          <img 
            src="/image.png"
            alt="Source Integreta Logo" 
            className="h-16 object-contain"
          />
        </div>
        
        {/* Centered title */}
        <div className="text-center pt-2">
          <h1 className="text-2xl font-bold tracking-wide">
            <span className="gradient-text">FLIGHT SIMULATION </span>
            <span className="test-generator-text">TEST GENERATOR</span>
          </h1>
          <p className="text-gray-600 mt-1 text-sm">
            Configure and run flight data simulation tests for your application
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;