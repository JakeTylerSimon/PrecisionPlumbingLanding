import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const testimonials = [
  {
    name: "Michael Chen",
    location: "Facility Manager, Downtown Medical Center",
    initials: "MC",
    review: "Precision Commercial handled our hospital's emergency plumbing crisis with remarkable efficiency. Their medical-grade systems expertise and 24-hour response saved us from operational shutdown."
  },
  {
    name: "Jennifer Walsh",
    location: "Operations Director, Industrial Manufacturing",
    initials: "JW",
    review: "Outstanding work on our factory's steam system upgrade. The team understood our production requirements and completed the installation during our scheduled downtime. Professional and reliable."
  },
  {
    name: "Robert Martinez",
    location: "Restaurant Chain Owner",
    initials: "RM",
    review: "They've handled plumbing for all five of our restaurant locations. Their expertise with commercial kitchens, grease traps, and health code compliance is unmatched in Los Angeles."
  }
];

export default function Testimonials() {
  const { ref, controls } = useScrollAnimation();

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
    ));
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          ref={ref}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-darker-grey mb-4">What Our Customers Say</h2>
          <p className="text-xl text-secondary-blue">
            Don't just take our word for it - hear from satisfied customers across Los Angeles
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={controls}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="flex">
                  {renderStars()}
                </div>
              </div>
              
              <p className="text-secondary-blue mb-6 italic">
                "{testimonial.review}"
              </p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-primary-blue rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-semibold">{testimonial.initials}</span>
                </div>
                <div>
                  <h5 className="font-semibold text-darker-grey">{testimonial.name}</h5>
                  <p className="text-secondary-blue text-sm">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
