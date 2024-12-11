import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface PainterSearchProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const PainterSearch = ({ searchQuery, setSearchQuery }: PainterSearchProps) => {
  return (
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
  );
};