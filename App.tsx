import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import Map from './components/Map';
import ResultPanel from './components/ResultPanel';
import { Prediction, Coordinates } from './types';
import { MINERALS_IN_KENYA } from './constants';
import { useGeolocation } from './hooks/useGeolocation';
import { predictMineralLocations } from './services/geminiService';

const App: React.FC = () => {
    const [selectedMineral, setSelectedMineral] = useState<string>(MINERALS_IN_KENYA[0].id);
    const [prediction, setPrediction] = useState<Prediction | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
    const [isInitialState, setIsInitialState] = useState<boolean>(true);

    const geolocation = useGeolocation();
    const [geolocationStatus, setGeolocationStatus] = useState<string>('Fetching location...');

    useEffect(() => {
        if (geolocation.loading) {
            setGeolocationStatus('Fetching your location...');
        } else if (geolocation.error) {
            setGeolocationStatus(`Location Error: ${geolocation.error.message}`);
        } else if (geolocation.data) {
            setGeolocationStatus('Location acquired. Ready for prediction.');
        }
    }, [geolocation]);

    const handlePredict = useCallback(async () => {
        if (isInitialState) {
            setIsInitialState(false);
        }
        setIsLoading(true);
        setError(null);
        setPrediction(null);
        setSelectedRegion(null);

        try {
            const mineral = MINERALS_IN_KENYA.find(m => m.id === selectedMineral);
            if (!mineral) {
                throw new Error("Selected mineral not found.");
            }
            const result = await predictMineralLocations(mineral.name, geolocation.data);
            setPrediction(result);
        } catch (err: any) {
            setError(err.message || "An unknown error occurred.");
        } finally {
            setIsLoading(false);
        }
    }, [selectedMineral, geolocation.data, isInitialState]);

    const handleMarkerClick = (location: Coordinates) => {
        setSelectedRegion(location.region === selectedRegion ? null : location.region);
    };
    
    const handleLocationClick = (location: Coordinates) => {
        setSelectedRegion(location.region);
        // Maybe scroll map into view on mobile
    };

    return (
        <div className="min-h-screen bg-transparent text-gray-100 font-sans flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
                {/* Left Panel: Controls */}
                <div className="lg:col-span-3 h-full">
                    <ControlPanel 
                        selectedMineral={selectedMineral}
                        setSelectedMineral={setSelectedMineral}
                        onPredict={handlePredict}
                        isLoading={isLoading}
                        geolocationStatus={geolocationStatus}
                    />
                </div>

                {/* Middle Panel: Map */}
                <div className="lg:col-span-6 flex items-center justify-center bg-black/20 rounded-xl p-2 min-h-[400px] lg:min-h-0 border border-gray-700/50 shadow-2xl shadow-cyan-900/10">
                    <Map 
                        locations={prediction?.locations || []} 
                        onMarkerClick={handleMarkerClick}
                        selectedRegion={selectedRegion}
                    />
                </div>

                {/* Right Panel: Results */}
                <div className="lg:col-span-3 h-full max-h-[85vh] lg:max-h-full">
                   <ResultPanel 
                        isInitial={isInitialState}
                        isLoading={isLoading}
                        error={error}
                        prediction={prediction}
                        onLocationClick={handleLocationClick}
                   />
                </div>
            </main>
        </div>
    );
};

export default App;