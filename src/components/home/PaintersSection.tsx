import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PainterCard } from "@/components/painter/PainterCard";

export const PaintersSection = () => {
  const [painters, setPainters] = useState<any[]>([]);

  useEffect(() => {
    const storedPainters = JSON.parse(localStorage.getItem("painters") || "[]");
    setPainters(storedPainters);
  }, []);

  return (
    <section className="section-padding bg-primary">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="heading-lg mb-4">Our Verified Painters</h2>
          <p className="body-text max-w-2xl mx-auto">
            Work with experienced, background-checked painters in your area.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {painters.length > 0 ? (
            painters.map((painter, index) => (
              <PainterCard key={painter.id} painter={painter} index={index} />
            ))
          ) : (
            // Fallback content when no painters are registered
            [1, 2, 3].map((_, index) => (
              <PainterCard
                key={index}
                painter={{
                  id: index,
                  fullName: "John Doe",
                  location: "San Francisco, CA",
                  specialties: "Specializing in interior and exterior painting with 10+ years of experience.",
                  profilePhoto: `https://source.unsplash.com/random/400x300/?painter&${index}`,
                }}
                index={index}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
};