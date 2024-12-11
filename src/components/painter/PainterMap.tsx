import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

interface PainterMapProps {
  apiKey: string;
  painters: any[];
  center: { lat: number; lng: number };
}

const containerStyle = {
  width: '100%',
  height: '75vh'
};

export const PainterMap = ({ apiKey, painters, center }: PainterMapProps) => {
  const generateRandomCoordinate = (base: number, range: number) => {
    return base + (Math.random() - 0.5) * range;
  };

  return (
    <LoadScript 
      googleMapsApiKey={apiKey}
    >
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={11}
        options={{
          styles: [
            {
              featureType: "poi",
              elementType: "labels",
              stylers: [{ visibility: "off" }]
            }
          ],
          streetViewControl: false,
          mapTypeControl: false,
        }}
      >
        {painters.map((painter) => (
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
  );
};