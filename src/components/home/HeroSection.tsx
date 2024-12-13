import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="section-padding min-h-[90vh] flex items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/5 to-primary-dark/0" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto"
      >
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-2 rounded-full bg-primary-accent/10 text-primary-accent mb-6">
            Connect with Professional Painters
          </span>
          <h1 className="heading-xl mb-6 text-primary-dark">
            Transform Your Space with Expert Painters
          </h1>
          <p className="body-text mb-8">
            Connect instantly with verified professional painters in your area. Get quotes, schedule consultations, and bring your vision to life.
          </p>
          <Link to="/find-painter">
            <button
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="px-8 py-4 bg-primary-accent text-white rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Find a Painter
            </button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
};