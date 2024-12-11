import { useState, useEffect } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { createClient } from '@supabase/supabase-js';

const containerStyle = {
  width: '100%',
  height: '75vh'
};

const center = {
  lat: 37.7749,
  lng: -122.4194
};

const FindPainter = () => {
  const [painters, setPainters] = useState<any[]>([]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [apiKey, setApiKey] = useState<string>("");

  useEffect(() => {
    const storedPainters = JSON.parse(localStorage.getItem("painters") || "[]");
    setPainters(storedPainters);

    // Fetch API key from Supabase
    const fetchApiKey = async () => {
      const supabase = createClient(
        import.meta.env.VITE_SUPABASE_URL,
        import.meta.env.VITE_SUPABASE_ANON_KEY
      );
      
      const { data, error } = await supabase
        .from('secrets')
        .select('value')
        .eq('name', 'GOOGLE_MAPS_API_KEY')
        .single();

      if (error) {
        toast.error("Failed to load Google Maps API key");
        return;
      }

      if (data?.value) {
        setApiKey(data.value);
      }
    };

    fetchApiKey();
  }, []);

  const generateRandomCoordinate = (base: number, range: number) => {
    return base + (Math.random() - 0.5) * range;
  };

  if (!apiKey) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Loading Google Maps...</h2>
          <p className="mb-4">Please wait while we fetch the API key</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary">
      <div className="container mx-auto py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <h1 className="text-3xl font-bold text-primary-dark">Find Painters Near You</h1>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search by location..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <LoadScript 
              googleMapsApiKey={apiKey}
              onLoad={() => setMapLoaded(true)}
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

          <div className="mt-6 text-center text-gray-600">
            {painters.length === 0 ? (
              <p>No painters available in this area yet. Check back soon!</p>
            ) : (
              <p>{painters.length} painter{painters.length !== 1 ? 's' : ''} found in your area</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindPainter;