import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const testimonials = [
  {
    name: "Sarah Martinez",
    location: "Beverly Hills, CA",
    initials: "SM",
    review: "Precision Plumbing transformed our outdated bathroom into a stunning modern space. Their attention to detail and craftsmanship exceeded our expectations. Highly recommend!"
  },
  {
    name: "David Thompson",
    location: "Santa Monica, CA",
    initials: "DT",
    review: "Professional, reliable, and skilled. They handled our emergency plumbing issue quickly and efficiently. The team was courteous and left everything clean. Will use again!"
  },
  {
    name: "Lisa Rodriguez",
    location: "West Hollywood, CA",
    initials: "LR",
    review: "Amazing work on our kitchen backsplash! The tile installation was flawless and they completed the project on time and within budget. True professionals."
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
