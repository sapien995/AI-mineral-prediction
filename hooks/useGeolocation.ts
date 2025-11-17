
import { useState, useEffect } from 'react';

interface GeolocationState {
  loading: boolean;
  error: GeolocationPositionError | null;
  data: GeolocationCoordinates | null;
}

export const useGeolocation = () => {
  const [state, setState] = useState<GeolocationState>({
    loading: true,
    error: null,
    data: null,
  });

  useEffect(() => {
    const handleSuccess = (position: GeolocationPosition) => {
      setState({
        loading: false,
        error: null,
        data: position.coords,
      });
    };

    const handleError = (error: GeolocationPositionError) => {
      setState({
        loading: false,
        error: error,
        data: null,
      });
    };

    if (!navigator.geolocation) {
      setState({
        loading: false,
        error: {
            code: 0,
            message: "Geolocation is not supported by your browser.",
            PERMISSION_DENIED: 1,
            POSITION_UNAVAILABLE: 2,
            TIMEOUT: 3
        },
        data: null,
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError);
  }, []);

  return state;
};
