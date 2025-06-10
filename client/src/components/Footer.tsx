import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  "Plumbing Services",
  "Tile Installation", 
  "Bathroom Renovation",
  "Kitchen Remodeling",
  "Emergency Services"
];

const serviceAreas = [
  "Los Angeles",
  "Beverly Hills", 
  "Santa Monica",
  "West Hollywood",
  "Culver City",
  "Burbank & Glendale"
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
          className="grid md:grid-cols-4 gap-8"
        >
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Precision Plumbing & Tile</h3>
            <p className="text-gray-300 mb-4">
              Professional plumbing, tile installation, and renovation services in Greater Los Angeles. Licensed, insured, and trusted by Southern California homeowners.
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

          {/* Service Areas */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Service Areas</h4>
            <ul className="space-y-2 text-gray-300">
              {serviceAreas.map((area) => (
                <li key={area}>{area}</li>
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
                  href="tel:+13235550123"
                  className="hover:text-accent-blue transition-colors"
                >
                  (323) 555-0123
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-accent-blue" />
                <a
                  href="mailto:info@precisionplumbingandtile.com"
                  className="hover:text-accent-blue transition-colors break-all"
                >
                  info@precisionplumbingandtile.com
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-accent-blue mt-1 flex-shrink-0" />
                <span>
                  Greater Los Angeles Region<br />
                  Southern California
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
          <p>&copy; 2024 Precision Plumbing and Tile. All rights reserved. | Licensed Contractor #123456 | Fully Insured</p>
          <p className="mt-2 text-sm">
            Professional plumbing and tile services in Los Angeles, Beverly Hills, Santa Monica, West Hollywood, and surrounding areas.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
