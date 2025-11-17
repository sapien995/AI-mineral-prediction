
import { GoogleGenAI } from "@google/genai";
import { Prediction, Coordinates, GroundingSource } from '../types';

function parsePredictionText(text: string): { locations: Coordinates[], cleanedText: string } {
    const locations: Coordinates[] = [];
    const locationRegex = /Region:\s*(.*?)\s*Coordinates:\s*\[\s*(-?\d+\.?\d*)\s*,\s*(-?\d+\.?\d*)\s*\]/gi;
    
    let match;
    const cleanedText = text.replace(locationRegex, (fullMatch, region, lat, lng) => {
        const parsedLat = parseFloat(lat);
        const parsedLng = parseFloat(lng);
        if (!isNaN(parsedLat) && !isNaN(parsedLng)) {
            locations.push({ region: region.trim(), lat: parsedLat, lng: parsedLng });
        }
        return ''; // Remove the coordinate line from the text
    }).trim();

    return { locations, cleanedText };
}

export const predictMineralLocations = async (mineralName: string, userLocation: GeolocationCoordinates | null): Promise<Prediction> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const prompt = `
        Analyze the geological landscape of Kenya to predict likely locations for finding ${mineralName}.
        For each potential location, provide the following specific format on a new line:
        Region: [Name of the County or specific area], Coordinates: [latitude, longitude]

        After listing the locations, provide a detailed geological justification for your predictions,
        explaining why those areas are promising for ${mineralName} deposits.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                tools: [{ googleMaps: {} }],
                toolConfig: userLocation ? {
                    retrievalConfig: {
                        latLng: {
                            latitude: userLocation.latitude,
                            longitude: userLocation.longitude,
                        }
                    }
                } : undefined,
            },
        });

        const rawText = response.text;
        const { locations, cleanedText } = parsePredictionText(rawText);

        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        const sources: GroundingSource[] = groundingChunks
            .map((chunk: any) => chunk.maps ? ({ uri: chunk.maps.uri, title: chunk.maps.title }) : null)
            .filter((source: GroundingSource | null): source is GroundingSource => source !== null && !!source.uri);

        return {
            text: cleanedText,
            locations: locations,
            sources: sources,
        };
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get prediction from AI. Please check your connection or API key.");
    }
};
