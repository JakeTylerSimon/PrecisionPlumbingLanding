import { motion } from "framer-motion";
import { Phone, ChevronDown } from "lucide-react";
import truckImage from "../assets/precisionTruck_1768194066162.png";
import bgPattern from "../assets/patterPrecision_1768198324068.png";

export default function Hero() {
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
    <section 
      id="home" 
      className="relative min-h-screen flex items-center overflow-hidden bg-white"
    >
      {/* Background Pattern with Opacity */}
      <div 
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `url(${bgPattern})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div className="relative z-10 container mx-auto px-4 py-20 md:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
              We are your <span className="text-accent-blue">Southern California</span> restaurant plumbing and tile specialists
            </h1>
            
            <p className="text-base md:text-lg mb-6 text-gray-600 max-w-xl mx-auto lg:mx-0">
              Specializing in after hours restaurant plumbing and tile repairs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href="tel:+18885765557"
                className="btn-primary bg-accent-blue text-white px-5 py-3 rounded-lg text-base font-semibold hover:bg-blue-600 transition-all inline-flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                Call Now: 888-576-5557
              </a>

              <button
                onClick={() => scrollToSection("contact")}
                className="bg-transparent border-2 border-primary-blue text-primary-blue px-5 py-3 rounded-lg text-base font-semibold hover:bg-primary-blue hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <Phone size={18} />
                Emergency 24/7 Service
              </button>
            </div>
          </motion.div>

          {/* Right Side - Truck Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <img
              src={truckImage}
              alt="Precision Plumbing & Tile service truck"
              className="w-full max-w-lg lg:max-w-xl xl:max-w-2xl h-auto object-contain rounded-2xl"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-primary-blue"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="cursor-pointer"
          onClick={() => scrollToSection("services")}
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
}
