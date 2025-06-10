import { motion } from "framer-motion";
import { Wrench, Grid3X3, Bath, ChefHat, Building, Clock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  {
    icon: Wrench,
    title: "Plumbing Services",
    description: "Complete plumbing solutions for residential and commercial properties",
    features: ["Emergency Repairs", "Pipe Installation", "Water Heater Service", "Drain Cleaning"],
    image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800"
  },
  {
    icon: Grid3X3,
    title: "Tile Installation",
    description: "Expert tile installation for floors, walls, and backsplashes",
    features: ["Ceramic & Porcelain", "Natural Stone", "Backsplashes", "Floor Tiling"],
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800"
  },
  {
    icon: Bath,
    title: "Bathroom Renovation",
    description: "Complete bathroom remodeling from design to completion",
    features: ["Complete Remodels", "Fixture Installation", "Custom Showers", "Vanity Installation"],
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800"
  },
  {
    icon: ChefHat,
    title: "Kitchen Remodeling",
    description: "Transform your kitchen with professional remodeling services",
    features: ["Cabinet Installation", "Countertop Installation", "Backsplash Design", "Plumbing Updates"],
    image: "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800"
  },
  {
    icon: Building,
    title: "Commercial Services",
    description: "Professional commercial plumbing and renovation services",
    features: ["Office Renovations", "Restaurant Plumbing", "Retail Spaces", "Maintenance Contracts"],
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800"
  },
  {
    icon: Clock,
    title: "Emergency Services",
    description: "24/7 emergency plumbing services when you need them most",
    features: ["24/7 Availability", "Burst Pipe Repair", "Water Damage Prevention", "Same-Day Service"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    buttonText: "Call Emergency Line",
    buttonStyle: "bg-red-600 hover:bg-red-700"
  }
];

export default function Services() {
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
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          ref={ref}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-darker-grey mb-4">Our Expert Services</h2>
          <p className="text-xl text-secondary-blue max-w-3xl mx-auto">
            From complex plumbing installations to beautiful tile work, we deliver precision craftsmanship for every project
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={controls}
              transition={{ delay: index * 0.1 }}
              className="service-card bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover rounded-lg mb-6"
                loading="lazy"
              />
              
              <div className="text-center mb-4">
                <div className="bg-primary-blue rounded-full p-3 w-fit mx-auto mb-4">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-darker-grey mb-3">{service.title}</h3>
              </div>
              
              <ul className="text-secondary-blue space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <div className="w-2 h-2 bg-accent-blue rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button
                onClick={() => service.title === "Emergency Services" ? window.open("tel:+13235550123") : scrollToSection("contact")}
                className={`block w-full text-center text-white py-3 rounded-lg transition-colors font-semibold ${service.buttonStyle}`}
              >
                {service.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
