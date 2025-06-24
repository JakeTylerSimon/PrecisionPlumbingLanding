import { motion } from "framer-motion";
import { IdCard, Clock, Star, Shield } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const features = [
  {
    icon: IdCard,
    title: "Commercial Licensed",
    description: "State-certified for large-scale commercial and industrial projects"
  },
  {
    icon: Clock,
    title: "37+ Years Commercial",
    description: "Extensive experience with businesses, restaurants, industrial facilities"
  },
  {
    icon: Star,
    title: "Industry Leader",
    description: "Trusted by major corporations and institutions across Southern California"
  },
  {
    icon: Shield,
    title: "Bonded & Insured",
    description: "Fully bonded and commercial insured"
  }
];

export default function About() {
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
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={controls}
            ref={ref}
          >
            <img
              src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Beautiful bathroom with tile flooring and plumbing work"
              className="rounded-xl shadow-lg w-full"
              loading="lazy"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={controls}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold text-darker-grey mb-6">
              Why Choose <span className="text-primary-blue">Precision</span> Plumbing & Tile?
            </h2>
            <p className="text-lg text-secondary-blue mb-8">
              With over 37 years of experience in services in Southern California. We specialize in all commercial restaurant plumbing and tile. Our expert technicians have decades of experience installing restaurant equipment, plumbing, gas, and quarry tile.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={controls}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <div className="bg-primary-blue rounded-full p-2 flex-shrink-0">
                    <feature.icon className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-darker-grey">{feature.title}</h4>
                    <p className="text-secondary-blue text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>


          </motion.div>
        </div>
      </div>
    </section>
  );
}
