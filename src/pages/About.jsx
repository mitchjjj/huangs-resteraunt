import React from "react";
import { motion } from "framer-motion";
import { Heart, Leaf, Users, Award } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every dish is prepared with care and passion, just like homemade cooking.",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "We source the freshest vegetables, meats, and spices for authentic flavors.",
  },
  {
    icon: Users,
    title: "Family Tradition",
    description: "Recipes passed down through generations, preserving authentic Chinese taste.",
  },
  {
    icon: Award,
    title: "Community Favorite",
    description: "Proudly serving the Glace Bay community with dedication for years.",
  },
];

export default function About() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-[#1A1A1A] chinese-pattern py-16 px-6 mb-16">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-[#D4A017]" />
            <Heart className="w-5 h-5 text-[#D4A017]" />
            <div className="w-8 h-[1px] bg-[#D4A017]" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Our <span className="text-[#D4A017]">Story</span>
          </h1>
          <p className="text-white/60 text-lg max-w-md mx-auto font-sans">
            A family tradition of great food and warm hospitality
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69b0450dfa82065c1ea5b6ec/19e6921de_generated_32a94b05.png"
                alt="Huang family cooking in the kitchen"
                className="rounded-2xl shadow-xl w-full object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#B91C1C] text-white rounded-xl p-6 shadow-lg hidden md:block">
                <p className="text-3xl font-bold">20+</p>
                <p className="text-sm text-white/80 font-sans">Years Serving<br />Glace Bay</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[1px] bg-[#B91C1C]" />
              <span className="text-[#B91C1C] text-sm tracking-[0.2em] uppercase font-sans font-medium">
                Our Heritage
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-6">
              A Family Passion for <span className="text-[#B91C1C]">Authentic</span> Chinese Food
            </h2>
            <div className="space-y-4 text-gray-600 font-sans leading-relaxed">
              <p>
                Huang's Restaurant has been a beloved part of the Glace Bay community for over two decades.
                What started as a small family dream has grown into one of Cape Breton's favorite spots for
                authentic Chinese cuisine.
              </p>
              <p>
                Our recipes are rooted in generations of family tradition, brought from China and lovingly
                adapted for our Nova Scotia neighbors. Every wok toss, every simmered sauce, and every
                hand-folded wonton carries the warmth and dedication of the Huang family.
              </p>
              <p>
                We believe great food brings people together. Whether you're grabbing a quick takeout lunch
                or sitting down with family for dinner, we want every visit to feel like coming home. Fresh
                ingredients, generous portions, and genuine hospitality — that's the Huang's promise.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 text-center border border-gray-100 hover:shadow-lg hover:border-[#D4A017]/20 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-[#B91C1C]/10 rounded-xl flex items-center justify-center mx-auto mb-5">
                <value.icon className="w-7 h-7 text-[#B91C1C]" />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">{value.title}</h3>
              <p className="text-gray-500 text-sm font-sans">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}