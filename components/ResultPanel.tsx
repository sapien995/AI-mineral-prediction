import React, { useState, useEffect } from 'react';
import { Prediction, Coordinates } from '../types';
import Spinner from './Spinner';

interface ResultPanelProps {
    isInitial: boolean;
    isLoading: boolean;
    error: string | null;
    prediction: Prediction | null;
    onLocationClick: (location: Coordinates) => void;
}

const LoadingText = () => {
    const texts = [
        "Analyzing geological data...",
        "Cross-referencing satellite imagery...",
        "Consulting seismic charts...",
        "Processing historical mining records...",
        "Running predictive AI models...",
    ];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex(prev => (prev + 1) % texts.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return <p className="text-gray-400 text-sm mt-1 transition-opacity duration-500 ease-in-out">{texts[index]}</p>;
}

const ResultPanel: React.FC<ResultPanelProps> = ({ isInitial, isLoading, error, prediction, onLocationClick }) => {
    const renderContent = () => {
        if (isInitial) {
             return (
                <div className="flex flex-col items-center justify-center h-full text-center p-4">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-cyan-500/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                        <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
                        <path d="M12 22L2 9" />
                        <path d="M12 22l10-13" />
                        <path d="M2 9h20" />
                     </svg>
                    <h2 className="mt-4 text-xl font-bold text-white">Welcome to the Mineral Predictor AI</h2>
                    <p className="mt-2 text-gray-400 max-w-sm">
                        Leveraging advanced AI and geological data to uncover Kenya's hidden mineral wealth.
                        Select a mineral and begin your exploration.
                    </p>
                </div>
            );
        }

        if (isLoading) {
            return (
                <div className="flex flex-col items-center justify-center h-full text-center p-4">
                    <Spinner size="12" />
                    <p className="mt-4 text-lg font-semibold text-cyan-400">AI is thinking...</p>
                    <LoadingText />
                </div>
            );
        }

        if (error) {
            return (
                <div className="flex items-center justify-center h-full text-center p-4">
                    <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-md">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                </div>
            );
        }

        if (!prediction) {
            // This case should ideally not be reached after the first prediction, but serves as a fallback.
            return (
                <div className="flex flex-col items-center justify-center h-full text-center p-4">
                    <p className="text-lg text-gray-400">No prediction data available.</p>
                </div>
            );
        }

        return (
            <div className="space-y-6 p-1">
                <div>
                    <h3 className="text-lg font-semibold text-cyan-400 mb-2 border-b border-gray-700 pb-2">Geological Analysis</h3>
                    <p className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{prediction.text}</p>
                </div>

                {prediction.locations.length > 0 && (
                    <div>
                        <h3 className="text-lg font-semibold text-cyan-400 mb-2 border-b border-gray-700 pb-2">Predicted Hotspots</h3>
                        <ul className="space-y-2">
                            {prediction.locations.map((loc, index) => (
                                <li key={index}
                                    onClick={() => onLocationClick(loc)}
                                    className="bg-gray-800/50 p-3 rounded-md hover:bg-gray-700/80 cursor-pointer transition-colors duration-200 border border-gray-700 hover:border-cyan-600">
                                    <p className="font-semibold text-cyan-300">{loc.region}</p>
                                    <p className="text-xs text-gray-400">Lat: {loc.lat.toFixed(4)}, Lng: {loc.lng.toFixed(4)}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {prediction.sources.length > 0 && (
                    <div>
                        <h3 className="text-lg font-semibold text-cyan-400 mb-2 border-b border-gray-700 pb-2">Data Sources</h3>
                        <ul className="space-y-1">
                            {prediction.sources.map((source, index) => (
                                <li key={index}>
                                    <a
                                        href={source.uri}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-blue-400 hover:text-blue-300 hover:underline truncate block"
                                    >
                                        {source.title || source.uri}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl h-full overflow-y-auto p-4 border border-gray-700/50">
            {renderContent()}
        </div>
    );
};

export default ResultPanel;