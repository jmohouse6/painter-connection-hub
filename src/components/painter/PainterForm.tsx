import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import { PaintBucket } from "lucide-react";
import { motion } from "framer-motion";

import { Form } from "@/components/ui/form";
import { PainterFormFields } from "./PainterFormFields";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  location: z.string().min(2, "Please enter your service area"),
  experience: z.string().min(10, "Please provide more details about your experience"),
  specialties: z.string().min(10, "Please describe your painting specialties"),
  profilePhoto: z.string().min(1, "Please upload a profile photo"),
});

export const PainterForm = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      experience: "",
      specialties: "",
      profilePhoto: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      const existingPainters = JSON.parse(localStorage.getItem("painters") || "[]");
      const newPainter = {
        ...values,
        id: Date.now(),
      };
      localStorage.setItem("painters", JSON.stringify([...existingPainters, newPainter]));
      
      toast.success("Registration successful! We'll be in touch soon.");
      navigate("/");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8"
      >
        <div className="flex items-center gap-2 mb-6">
          <PaintBucket className="w-8 h-8 text-primary-accent" />
          <h1 className="text-3xl font-bold text-primary-dark">Join Our Network</h1>
        </div>
        
        <p className="text-gray-600 mb-8">
          Connect with customers in your area and grow your painting business.
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <PainterFormFields form={form} />
          </form>
        </Form>
      </motion.div>
    </div>
  );
};