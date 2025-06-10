import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    subtitle: "24/7 Emergency Service Available",
    contact: "(323) 555-0123",
    href: "tel:+13235550123",
    color: "text-accent-blue"
  },
  {
    icon: Mail,
    title: "Email Us",
    subtitle: "Get a detailed quote via email",
    contact: "info@precisionplumbingandtile.com",
    href: "mailto:info@precisionplumbingandtile.com",
    color: "text-accent-blue"
  },
  {
    icon: MapPin,
    title: "Service Area",
    subtitle: "Greater Los Angeles Region",
    contact: "Beverly Hills, Santa Monica, West LA, Hollywood & More",
    href: null,
    color: "text-accent-blue"
  },
  {
    icon: Clock,
    title: "Business Hours",
    subtitle: "Monday - Friday: 7:00 AM - 6:00 PM",
    contact: "Saturday: 8:00 AM - 4:00 PM • Emergency Service: Available 24/7",
    href: null,
    color: "text-accent-blue"
  }
];

export default function Contact() {
  const { ref, controls } = useScrollAnimation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (value: string) => {
    setFormData(prev => ({ ...prev, service: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Request Submitted!",
        description: "Thank you for your request! We will contact you within 24 hours to schedule your free estimate.",
      });
      
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        service: "",
        message: ""
      });
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-primary-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          ref={ref}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Get your free estimate today. We're here to bring precision and quality to your next plumbing or tile project.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={controls}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-8">Get In Touch</h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={controls}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className="bg-accent-blue rounded-full p-3 flex-shrink-0">
                    <info.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{info.title}</h4>
                    <p className="text-blue-100 mb-1">{info.subtitle}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className={`${info.color} font-semibold hover:underline`}
                      >
                        {info.contact}
                      </a>
                    ) : (
                      <p className={`${info.color} font-semibold`}>{info.contact}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={controls}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-white rounded-xl p-8 text-darker-grey">
              <h3 className="text-2xl font-bold mb-6">Request Free Estimate</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-secondary-blue mb-2">
                      First Name *
                    </label>
                    <Input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-secondary-blue mb-2">
                      Last Name *
                    </label>
                    <Input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-blue mb-2">
                    Email Address *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-blue mb-2">
                    Phone Number *
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-blue mb-2">
                    Service Needed
                  </label>
                  <Select value={formData.service} onValueChange={handleServiceChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a service..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="plumbing">Plumbing Services</SelectItem>
                      <SelectItem value="tile">Tile Installation</SelectItem>
                      <SelectItem value="bathroom">Bathroom Renovation</SelectItem>
                      <SelectItem value="kitchen">Kitchen Remodeling</SelectItem>
                      <SelectItem value="emergency">Emergency Repair</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-secondary-blue mb-2">
                    Project Details
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary-blue hover:bg-blue-800 text-white py-4 text-lg font-semibold"
                >
                  {isSubmitting ? "Submitting..." : "Get Free Estimate"}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
