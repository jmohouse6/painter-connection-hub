import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Video, Calendar, LogOut, Share2, Upload } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { PainterCard } from "@/components/painter/PainterCard";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Index = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [painters, setPainters] = useState<any[]>([]);
  const [projectDescription, setProjectDescription] = useState("");
  const [projectImages, setProjectImages] = useState<FileList | null>(null);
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

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectDescription.trim()) {
      toast.error("Please provide a project description");
      return;
    }

    try {
      toast.success("Project shared successfully!");
      setProjectDescription("");
      setProjectImages(null);
    } catch (error) {
      toast.error("Failed to share project");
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

      {/* Share Project Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto"
          >
            <div className="text-center mb-8">
              <h2 className="heading-lg mb-4">Share Your Project</h2>
              <p className="body-text">
                Describe your painting project and upload photos to get quotes from professional painters.
              </p>
            </div>

            <form onSubmit={handleProjectSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="description">Project Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your project (e.g., room dimensions, current paint condition, desired colors)"
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  className="min-h-[120px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="images">Project Images</Label>
                <div className="flex items-center justify-center w-full">
                  <label
                    htmlFor="images"
                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
                  >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 mb-2 text-gray-500" />
                      <p className="mb-2 text-sm text-gray-500">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </div>
                    <Input
                      id="images"
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => setProjectImages(e.target.files)}
                    />
                  </label>
                </div>
                {projectImages && (
                  <p className="text-sm text-gray-500">
                    {projectImages.length} file(s) selected
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full">
                <Share2 className="w-4 h-4 mr-2" />
                Share Project
              </Button>
            </form>
          </motion.div>
        </div>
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
