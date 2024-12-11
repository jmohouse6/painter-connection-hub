import { useState, useEffect } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { PainterMap } from "@/components/painter/PainterMap";
import { PainterSearch } from "@/components/painter/PainterSearch";

const center = {
  lat: 37.7749,
  lng: -122.4194
};

const FindPainter = () => {
  const [painters, setPainters] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [apiKey, setApiKey] = useState<string>("");

  useEffect(() => {
    const storedPainters = JSON.parse(localStorage.getItem("painters") || "[]");
    setPainters(storedPainters);

    const fetchApiKey = async () => {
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
            <PainterSearch 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <PainterMap 
              apiKey={apiKey}
              painters={painters}
              center={center}
            />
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