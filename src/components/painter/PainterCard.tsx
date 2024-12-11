import { MapPin } from "lucide-react";
import { motion } from "framer-motion";

interface PainterCardProps {
  painter: {
    id: number;
    fullName: string;
    location: string;
    specialties: string;
    profilePhoto: string;
  };
  index: number;
}

export const PainterCard = ({ painter, index }: PainterCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card overflow-hidden"
    >
      <img
        src={painter.profilePhoto || `https://source.unsplash.com/random/400x300/?painter&${index}`}
        alt={`${painter.fullName}'s Profile`}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex items-center mb-4">
          <MapPin className="w-5 h-5 text-primary-accent mr-2" />
          <span className="text-sm text-gray-600">{painter.location}</span>
        </div>
        <h3 className="text-xl font-semibold mb-2">{painter.fullName}</h3>
        <p className="text-gray-600 mb-4">
          {painter.specialties}
        </p>
        <button className="w-full px-4 py-2 bg-primary-accent text-white rounded-lg transform transition-all duration-300 hover:scale-105">
          Schedule Consultation
        </button>
      </div>
    </motion.div>
  );
};