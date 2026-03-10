import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    text: "Best Chinese food in Cape Breton! The General Tao is absolutely incredible. We order every week!",
    rating: 5,
    source: "Google Review",
  },
  {
    name: "Mike T.",
    text: "Huang's has been our go-to for years. Fresh, delicious, and the portions are always generous. Highly recommend!",
    rating: 5,
    source: "Google Review",
  },
  {
    name: "Linda K.",
    text: "The wonton soup is the best I've ever had. The Huang family truly puts love into every dish. A gem in Glace Bay!",
    rating: 5,
    source: "Google Review",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-[#FFF8F0] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-[#B91C1C]" />
            <Quote className="w-4 h-4 text-[#B91C1C]" />
            <div className="w-8 h-[1px] bg-[#B91C1C]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-4">
            What Our <span className="text-[#B91C1C]">Guests</span> Say
          </h2>
          <p className="text-gray-500 text-lg max-w-md mx-auto font-sans">
            Don't just take our word for it — hear from our valued customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 relative"
            >
              {/* Quote mark */}
              <div className="absolute -top-4 left-8 bg-[#B91C1C] rounded-full w-8 h-8 flex items-center justify-center">
                <Quote className="w-4 h-4 text-white" />
              </div>

              <div className="flex gap-1 mb-4 mt-2">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4A017] text-[#D4A017]" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed font-sans italic">
                "{review.text}"
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#1A1A1A] font-sans">{review.name}</p>
                  <p className="text-xs text-gray-400 font-sans">{review.source}</p>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#D4A017] text-[#D4A017]" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}