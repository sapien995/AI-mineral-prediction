import React from 'react';
import { Coordinates } from '../types';
import { KENYA_GEO_BOUNDS } from '../constants';

interface MapProps {
  locations: Coordinates[];
  onMarkerClick: (location: Coordinates) => void;
  selectedRegion: string | null;
}

const KenyaMapSVG: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 904.56">
        <path d="M401.76,0,230.16,10.56,211.2,56.64l-23.76,3.84L148.8,92.64,132,152.16l-32.64,12v-12L87.84,141.6,48,168.48,12,216.48l1.92,44.16L0,300v44.16L19.2,382.56l-9.6,26.88,13.44,19.2-1.92,30.72,19.2,26.88-12,40.32L48,591.84l46.08,42.24,19.2,26.88,19.2,65.28,15.36,36.48-15.36,19.2v46.08l17.28,23.04,55.68-1.92,15.36,19.2,26.88,57.6,13.44,32.64,48,13.44,23.04,13.44,63.36-1.92,23.04,15.36,17.28-17.28,53.76,1.92,24.96-51.84,17.28-26.88,38.4,17.28,21.12-21.12,19.2-46.08,13.44-55.68-1.92-19.2L684,711.84l53.76-130.56L780,517.92l20-40.32-21.12-32.64-15.36-50.064-42.24-21.12-19.2-61.44-23.04-36.48-69.12-42.24-34.56-42.24-17.28-34.56-55.68-15.36L444,60l-42.24-60Z" 
        className="fill-gray-900 stroke-cyan-500/30 stroke-2"/>
    </svg>
);


const Map: React.FC<MapProps> = ({ locations, onMarkerClick, selectedRegion }) => {
    const VIEW_BOX = { width: 800, height: 904.56 };

    const convertGeoToSvg = (lat: number, lng: number) => {
        const x = ((lng - KENYA_GEO_BOUNDS.minLng) / (KENYA_GEO_BOUNDS.maxLng - KENYA_GEO_BOUNDS.minLng)) * VIEW_BOX.width;
        const y = ((KENYA_GEO_BOUNDS.maxLat - lat) / (KENYA_GEO_BOUNDS.maxLat - KENYA_GEO_BOUNDS.minLat)) * VIEW_BOX.height;
        return { x, y };
    };

    return (
        <div className="relative w-full h-full aspect-[800/904.56]">
            <KenyaMapSVG />
            <svg className="absolute top-0 left-0 w-full h-full" viewBox={`0 0 ${VIEW_BOX.width} ${VIEW_BOX.height}`}>
                {locations.map((loc, index) => {
                    const { x, y } = convertGeoToSvg(loc.lat, loc.lng);
                    const isSelected = loc.region === selectedRegion;
                    return (
                        <g 
                            key={index} 
                            transform={`translate(${x}, ${y})`} 
                            className="cursor-pointer group animate-fade-in-scale" 
                            style={{ animationDelay: `${index * 100}ms` }}
                            onClick={() => onMarkerClick(loc)}
                        >
                            {isSelected && (
                                <circle
                                    r="20"
                                    className="fill-cyan-400/50 stroke-cyan-400/70"
                                >
                                    <animate attributeName="r" values="10;25;10" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
                                </circle>
                            )}
                            <circle
                                r={isSelected ? "12" : "8"}
                                className={`fill-cyan-400 stroke-gray-900 stroke-2 transition-all duration-300 group-hover:r-[12px] drop-shadow-[0_0_5px_rgba(56,189,248,0.8)]`}
                            />
                            <text
                                x="15"
                                y="5"
                                className={`text-sm fill-white font-bold transition-opacity duration-300 group-hover:opacity-100 ${isSelected ? 'opacity-100' : 'opacity-0'}`}
                                style={{ pointerEvents: 'none', textShadow: '0 0 5px black' }}
                            >
                                {loc.region}
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
};

export default Map;