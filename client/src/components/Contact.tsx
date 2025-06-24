import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us Now",
    subtitle: "888-576-5557",
    contact: "Available 24/7 for emergency services",
    href: "tel:+18885765557",
    color: "text-accent-blue"
  },
  {
    icon: Mail,
    title: "Email Us",
    subtitle: "Commercial project estimates",
    contact: "Tileman4you@aol.com",
    href: "mailto:Tileman4you@aol.com",
    color: "text-accent-blue"
  },
  {
    icon: MapPin,
    title: "Commercial Service Area", 
    subtitle: "Industrial & Business Districts",
    contact: "Southern California",
    href: null,
    color: "text-accent-blue"
  },
  {
    icon: Clock,
    title: "Business Hours",
    subtitle: "Monday - Friday: 8:00 AM - 5:00 PM • 24/7 Emergency Services",
    contact: "",
    href: null,
    color: "text-accent-blue"
  }
];

export default function Contact() {
  const { ref, controls } = useScrollAnimation();

  return (
    <section id="contact" className="py-20 bg-primary-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          ref={ref}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Commercial Project?</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Call us today for commercial plumbing and tile services. We're here to bring precision and quality to your business facility.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={controls}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <h3 className="text-3xl font-bold mb-12">Contact Us Today</h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={controls}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-accent-blue rounded-full p-4 w-fit mx-auto mb-4">
                    <info.icon className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-xl mb-2">{info.title}</h4>
                  <p className="text-blue-100 mb-3">{info.subtitle}</p>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-accent-blue font-semibold hover:underline text-lg"
                    >
                      {info.contact}
                    </a>
                  ) : (
                    <p className="text-accent-blue font-semibold text-lg">{info.contact}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
