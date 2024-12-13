import { useState } from "react";
import { motion } from "framer-motion";
import { Share2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const ShareProjectSection = () => {
  const [projectDescription, setProjectDescription] = useState("");
  const [projectImages, setProjectImages] = useState<FileList | null>(null);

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
  );
};