import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const serviceAreas = [
  {
    title: "Los Angeles County",
    description: "Downtown LA, Hollywood, Beverly Hills, Pasadena, Long Beach"
  },
  {
    title: "Orange County",
    description: "Anaheim, Irvine, Santa Ana, Huntington Beach, Newport Beach"
  },
  {
    title: "San Diego County",
    description: "San Diego, Oceanside, Escondido, Carlsbad, Chula Vista"
  },
  {
    title: "Inland Empire",
    description: "Riverside, San Bernardino, Moreno Valley, Rancho Cucamonga"
  }
];

export default function ServiceArea() {
  const { ref, controls } = useScrollAnimation();

  return (
    <section className="py-20 bg-primary-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          ref={ref}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Serving Southern California</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Commercial plumbing and tile services from Los Angeles to Orange County to San Diego. We serve businesses and industrial facilities throughout Southern California.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              animate={controls}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <MapPin className="h-8 w-8 text-accent-blue mb-3 mx-auto" />
              <h4 className="font-semibold text-lg mb-2">{area.title}</h4>
              <p className="text-blue-100 text-sm">{area.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-blue-100 mb-6">Don't see your city listed? We serve the entire Southern California region!</p>
          <a
            href="tel:+18885765557"
            className="btn-primary bg-white text-primary-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all inline-flex items-center gap-2"
          >
            <Phone size={20} />
            Call to Confirm Service Area
          </a>
        </motion.div>
      </div>
    </section>
  );
}
