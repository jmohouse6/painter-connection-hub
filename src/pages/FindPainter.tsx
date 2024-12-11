import { useState, useEffect } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: '100%',
  height: '80vh'
};

const center = {
  lat: 37.7749, // San Francisco coordinates as default
  lng: -122.4194
};

const FindPainter = () => {
  const [painters, setPainters] = useState<any[]>([]);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    const storedPainters = JSON.parse(localStorage.getItem("painters") || "[]");
    setPainters(storedPainters);
  }, []);

  // Since we don't have actual coordinates yet, we'll generate some random ones around SF
  const generateRandomCoordinate = (base: number, range: number) => {
    return base + (Math.random() - 0.5) * range;
  };

  return (
    <div className="min-h-screen bg-primary">
      <div className="container mx-auto py-8">
        <h1 className="heading-xl mb-6 text-primary-dark">Find Painters Near You</h1>
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <LoadScript 
            googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ""}
            onLoad={() => setMapLoaded(true)}
          >
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={center}
              zoom={11}
            >
              {mapLoaded && painters.map((painter, index) => (
                <Marker
                  key={painter.id}
                  position={{
                    lat: generateRandomCoordinate(center.lat, 0.1),
                    lng: generateRandomCoordinate(center.lng, 0.1)
                  }}
                  title={painter.fullName}
                />
              ))}
            </GoogleMap>
          </LoadScript>
        </div>
      </div>
    </div>
  );
};

export default FindPainter;