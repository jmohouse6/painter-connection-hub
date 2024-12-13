import { motion } from "framer-motion";
import { MessageSquare, Video, Calendar } from "lucide-react";

export const ServicesSection = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="heading-lg mb-4">How It Works</h2>
          <p className="body-text max-w-2xl mx-auto">
            Simple, efficient, and professional. Connect with painters in three easy steps.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <MessageSquare className="w-8 h-8 text-primary-accent" />,
              title: "Share Your Project",
              description: "Send photos and details through our secure messaging system",
            },
            {
              icon: <Video className="w-8 h-8 text-primary-accent" />,
              title: "Virtual Consultation",
              description: "Schedule a FaceTime consultation with verified painters",
            },
            {
              icon: <Calendar className="w-8 h-8 text-primary-accent" />,
              title: "Get Started",
              description: "Receive instant quotes and book your painting service",
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};