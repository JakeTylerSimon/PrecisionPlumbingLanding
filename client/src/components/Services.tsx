import { motion } from "framer-motion";
import {
  Factory,
  Building2,
  Grid3X3,
  Hospital,
  ChefHat,
  Clock,
  Wrench,
  Building,
  Droplets,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import drainCleaningImg from "../assets/drain-cleaning.png";
import sewerScopeImg from "../assets/sewer-scope-video.png";
import mainSewerImg from "../assets/main-sewer.png";
import gasFixturesImg from "../assets/gas-fixtures.png";
import sewerGasImg from "../assets/sewer-gas.png";
import emergencyLeakImg from "../assets/emergency-leak.png";
import tileRepairImg from "../assets/tile-repair.png";
import groutImg from "../assets/grout.png";
import waterproofImg from "../assets/waterproof.png";

const services = [
  {
    icon: Factory,
    title: "Hydro jetting & drain cleaning",
    description: "Professional drain cleaning and hydro jetting services",
    features: [],
    image: drainCleaningImg,
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800",
  },
  {
    icon: Building2,
    title: "Sewer scope & video camera inspections",
    description: "Advanced camera inspections for sewer and drain lines",
    features: [],
    image: sewerScopeImg,
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800",
  },
  {
    icon: ChefHat,
    title: "Excavation of main sewer & water lines",
    description: "Professional excavation and replacement of main lines",
    features: [],
    image: mainSewerImg,
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800",
  },
  {
    icon: Hospital,
    title: "Restaurant water & gas fixtures repair",
    description:
      "Specialized commercial kitchen plumbing and gas installations",
    features: [],
    image: gasFixturesImg,
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800",
  },
  {
    icon: Grid3X3,
    title: "Sewer gas leak detection specialist",
    description: "Professional leak detection using advanced technology",
    features: [],
    image: sewerGasImg,
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800",
  },
  {
    icon: Clock,
    title: "24/7 Emergency leak repair",
    description: "Round-the-clock emergency leak repair services",
    features: [],
    image: emergencyLeakImg,
    buttonText: "Emergency Line",
    buttonStyle: "bg-red-600 hover:bg-red-700",
  },
  {
    icon: Wrench,
    title: "Commercial quarry tile installation & repair",
    description:
      "Professional quarry tile installation and repair for commercial kitchens",
    features: [],
    image: tileRepairImg,
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800",
  },
  {
    icon: Building,
    title: "Custom kitchen floor regrouting",
    description: "Expert regrouting services for commercial kitchen floors",
    features: [],
    image: groutImg,
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800",
  },
  {
    icon: Droplets,
    title: "Expert water proofing and water leak detection",
    description: "Advanced waterproofing solutions and leak detection services",
    features: [],
    image: waterproofImg,
    buttonText: "Learn More",
    buttonStyle: "bg-primary-blue hover:bg-blue-800",
  },
];

export default function Services() {
  const { ref, controls } = useScrollAnimation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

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
          <h2 className="text-4xl font-bold text-darker-grey mb-4">
            Plumbing and tile solutions for Southern California
          </h2>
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
                <h3 className="text-2xl font-bold text-darker-grey mb-3">
                  {service.title}
                </h3>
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
                onClick={() =>
                  service.title === "Emergency Services"
                    ? window.open("tel:+13235550123")
                    : scrollToSection("contact")
                }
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
