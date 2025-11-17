
export interface Mineral {
  id: string;
  name: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
  region: string;
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface Prediction {
  text: string;
  locations: Coordinates[];
  sources: GroundingSource[];
}
