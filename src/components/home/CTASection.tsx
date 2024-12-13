import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const CTASection = () => {
  return (
    <section className="section-padding bg-primary-dark text-white">
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="heading-lg mb-6">Are You a Professional Painter?</h2>
          <p className="body-text text-gray-300 mb-8">
            Join our network of verified painters and connect with customers in your area.
          </p>
          <Link to="/join-as-painter">
            <button className="px-8 py-4 bg-primary-accent text-white rounded-lg transform transition-all duration-300 hover:scale-105">
              Join as a Painter
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};