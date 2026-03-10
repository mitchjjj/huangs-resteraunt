import React from "react";
import { motion } from "framer-motion";

export default function MenuCategory({ category, items, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="mb-12"
    >
      <div className="flex items-center gap-4 mb-6">
        <h3 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] whitespace-nowrap">
          {category}
        </h3>
        <div className="w-full h-[1px] bg-[#D4A017]/30" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex justify-between items-start py-3 border-b border-dashed border-gray-200 last:border-0 group"
          >
            <div className="flex-1 pr-4">
              <h4 className="font-semibold text-[#1A1A1A] font-sans group-hover:text-[#B91C1C] transition-colors">
                {item.name}
              </h4>
              {item.description && (
                <p className="text-sm text-gray-400 font-sans mt-0.5">{item.description}</p>
              )}
            </div>
            <span className="text-[#B91C1C] font-semibold font-sans whitespace-nowrap">
              {item.price}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}