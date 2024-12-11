import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Video, Calendar, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { PainterCard } from "@/components/painter/PainterCard";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Index = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [painters, setPainters] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedPainters = JSON.parse(localStorage.getItem("painters") || "[]");
    setPainters(storedPainters);
  }, []);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      navigate("/login");
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error("Error logging out");
    }
  };

  return (
    <div className="min-h-screen bg-primary">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-end">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-gray-600 hover:text-primary-accent transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </nav>

      {/* Hero Section */}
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

      {/* Services Section */}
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

      {/* Painter Profile Section */}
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

      {/* CTA Section */}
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
    </div>
  );
};

export default Index;