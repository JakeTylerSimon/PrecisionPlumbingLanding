import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  "Hydro jetting & drain cleaning",
  "Sewer scope & video camera inspections",
  "Excavation of main sewer & water lines",
  "Restaurant water & gas fixtures repair",
  "Sewer gas leak detection specialist",
  "24/7 Emergency leak repair",
  "Commercial quarry tile installation & repair",
  "Custom kitchen floor regrouting",
  "Expert water proofing and water leak detection"
];

const serviceAreas = [
  "Financial District",
  "Industrial Corridor", 
  "Medical District",
  "Restaurant Districts",
  "Office Complexes",
  "Manufacturing Zones"
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" }
];

export default function Footer() {
  const { ref, controls } = useScrollAnimation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-darker-grey text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          ref={ref}
          className="grid md:grid-cols-3 gap-8"
        >
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Precision Plumbing & Tile <span className="text-sm">inc</span></h3>
            <p className="text-gray-300 mb-4">
              With over 37 years of experience in services in Southern California. We specialize in all commercial restaurant plumbing and tile. Our expert technicians have decades of experience installing restaurant equipment, plumbing, gas, and quarry tile.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-gray-300 hover:text-accent-blue transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="hover:text-accent-blue transition-colors text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>



          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-accent-blue" />
                <a
                  href="tel:+19513184468"
                  className="hover:text-accent-blue transition-colors"
                >
                  (951) 318-4468
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-accent-blue" />
                <a
                  href="mailto:Tileman4you@aol.com"
                  className="hover:text-accent-blue transition-colors break-all"
                >
                  Tileman4you@aol.com
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-accent-blue mt-1 flex-shrink-0" />
                <span>
                  Los Angeles to Orange County<br />
                  to San Diego
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={controls}
          transition={{ delay: 0.3 }}
          className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-300"
        >
          <p>&copy; 2024 Precision Plumbing and Tile inc. All rights reserved. | Licensed Contractor #123456 | Fully Bonded & Insured</p>
          <p className="mt-2 text-sm">
            Commercial plumbing and tile services throughout Southern California and surrounding areas.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
