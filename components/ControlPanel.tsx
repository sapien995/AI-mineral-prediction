import React from 'react';
import { Mineral } from '../types';
import { MINERALS_IN_KENYA } from '../constants';
import Spinner from './Spinner';

interface ControlPanelProps {
  selectedMineral: string;
  setSelectedMineral: (mineralId: string) => void;
  onPredict: () => void;
  isLoading: boolean;
  geolocationStatus: string;
}

const GeolocationIcon = ({ status }: { status: string }) => {
    let colorClass = 'text-gray-500';
    if (status.includes('Error')) colorClass = 'text-red-500';
    if (status.includes('acquired')) colorClass = 'text-green-500';
    if (status.includes('Fetching')) colorClass = 'text-yellow-500 animate-pulse';

    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${colorClass}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h1a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.704 4.045a9 9 0 0110.592 0M7.704 19.955a9 9 0 0010.592 0" />
        </svg>
    )
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  selectedMineral,
  setSelectedMineral,
  onPredict,
  isLoading,
  geolocationStatus
}) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 flex flex-col space-y-6 h-full border border-gray-700/50">
      <div>
        <h2 className="text-lg font-semibold text-cyan-400 mb-1">1. Select a Mineral</h2>
         <p className="text-xs text-gray-400 mb-4">Choose a mineral to begin the AI prediction process.</p>
        <div className="relative">
          <select
            value={selectedMineral}
            onChange={(e) => setSelectedMineral(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
            disabled={isLoading}
          >
            {MINERALS_IN_KENYA.map((mineral) => (
              <option key={mineral.id} value={mineral.id}>
                {mineral.name}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>
      </div>
      
      <div className="flex-grow"></div>
      
      <div className="text-center text-xs text-gray-400 flex items-center justify-center space-x-2">
        <GeolocationIcon status={geolocationStatus} />
        <p>{geolocationStatus}</p>
      </div>

      <button
        onClick={onPredict}
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-md transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-cyan-900/30 transform hover:scale-105 active:scale-100"
      >
        {isLoading ? (
          <>
            <Spinner size="5"/>
            <span>Analyzing...</span>
          </>
        ) : (
          <span>2. Predict Locations</span>
        )}
      </button>
    </div>
  );
};

export default ControlPanel;