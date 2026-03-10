import React, { useState } from "react";
import { motion } from "framer-motion";
import { UtensilsCrossed, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import MenuCategory from "@/components/menu/MenuCategory";

const menuData = [
  {
    category: "Appetizers",
    items: [
      { name: "Spring Rolls (4 pcs)", description: "Crispy vegetable-filled rolls with sweet chili sauce", price: "$5.99" },
      { name: "Egg Rolls (2 pcs)", description: "Golden fried rolls with pork and vegetable filling", price: "$4.99" },
      { name: "Wontons (8 pcs)", description: "Steamed or deep-fried pork wontons", price: "$6.99" },
      { name: "Chicken Wings", description: "Crispy wings tossed in your choice of sauce", price: "$8.99" },
      { name: "Pot Stickers (6 pcs)", description: "Pan-fried dumplings with dipping sauce", price: "$7.49" },
      { name: "Crispy Tofu", description: "Golden-fried tofu with sweet & sour glaze", price: "$6.49" },
    ],
  },
  {
    category: "Soups",
    items: [
      { name: "Wonton Soup", description: "Pork wontons in a clear savory broth", price: "$5.99" },
      { name: "Hot & Sour Soup", description: "A classic spicy and tangy soup with tofu", price: "$5.49" },
      { name: "Egg Drop Soup", description: "Silky egg ribbons in seasoned chicken broth", price: "$4.99" },
      { name: "Chicken Corn Soup", description: "Creamy chicken and sweet corn soup", price: "$5.99" },
    ],
  },
  {
    category: "Fried Rice",
    items: [
      { name: "Vegetable Fried Rice", description: "Mixed vegetables with steamed rice", price: "$8.99" },
      { name: "Chicken Fried Rice", description: "Tender chicken with egg and green onion", price: "$9.99" },
      { name: "Beef Fried Rice", description: "Sliced beef stir-fried with rice and vegetables", price: "$10.99" },
      { name: "Shrimp Fried Rice", description: "Plump shrimp with rice and mixed vegetables", price: "$11.99" },
      { name: "House Special Fried Rice", description: "Chicken, beef, shrimp & BBQ pork", price: "$12.99" },
    ],
  },
  {
    category: "Noodles",
    items: [
      { name: "Vegetable Chow Mein", description: "Stir-fried egg noodles with fresh vegetables", price: "$9.49" },
      { name: "Chicken Chow Mein", description: "Chicken tossed with crispy noodles and vegetables", price: "$10.49" },
      { name: "Beef Chow Mein", description: "Tender beef with egg noodles and bean sprouts", price: "$11.49" },
      { name: "Shrimp Lo Mein", description: "Soft egg noodles with shrimp and vegetables", price: "$12.49" },
      { name: "Singapore Noodles", description: "Curry-flavoured vermicelli with mixed protein", price: "$11.99" },
    ],
  },
  {
    category: "Chicken",
    items: [
      { name: "General Tao Chicken", description: "Crispy chicken in sweet & spicy sauce", price: "$12.99" },
      { name: "Lemon Chicken", description: "Lightly battered chicken in fresh lemon sauce", price: "$11.99" },
      { name: "Chicken with Broccoli", description: "Sliced chicken stir-fried with broccoli", price: "$11.49" },
      { name: "Kung Pao Chicken", description: "Spicy chicken with peanuts and peppers", price: "$12.49" },
      { name: "Chicken with Cashew Nuts", description: "Diced chicken with cashews in savoury sauce", price: "$12.49" },
      { name: "Sweet & Sour Chicken", description: "Battered chicken with tangy sweet sauce", price: "$11.99" },
    ],
  },
  {
    category: "Beef",
    items: [
      { name: "Beef & Broccoli", description: "Tender beef stir-fried with fresh broccoli florets", price: "$13.49" },
      { name: "Ginger Beef", description: "Crispy shredded beef with ginger and onion", price: "$13.99" },
      { name: "Beef with Mixed Vegetables", description: "Sliced beef with seasonal vegetables", price: "$12.99" },
      { name: "Szechuan Beef", description: "Spicy beef with peppers in hot Szechuan sauce", price: "$13.99" },
      { name: "Beef with Black Bean Sauce", description: "Tender beef in fermented black bean sauce", price: "$13.49" },
    ],
  },
  {
    category: "Seafood",
    items: [
      { name: "Shrimp with Garlic Sauce", description: "Plump shrimp in a fragrant garlic sauce", price: "$14.49" },
      { name: "Shrimp with Lobster Sauce", description: "Shrimp in a rich egg-based lobster sauce", price: "$14.99" },
      { name: "Sweet & Sour Shrimp", description: "Battered shrimp with colorful peppers", price: "$13.99" },
      { name: "Salt & Pepper Shrimp", description: "Crispy shrimp with salt, pepper & chili", price: "$14.99" },
      { name: "Fish Fillet with Vegetables", description: "Lightly battered fish with mixed vegetables", price: "$13.99" },
    ],
  },
  {
    category: "Combination Plates",
    items: [
      { name: "Combo A", description: "Egg roll, chicken fried rice, General Tao chicken", price: "$13.99" },
      { name: "Combo B", description: "Spring roll, beef fried rice, beef & broccoli", price: "$14.49" },
      { name: "Combo C", description: "Wonton soup, shrimp fried rice, lemon chicken", price: "$14.99" },
      { name: "Combo D", description: "Egg roll, chicken chow mein, sweet & sour pork", price: "$13.99" },
      { name: "Family Dinner for 4", description: "4 egg rolls, fried rice, chow mein, General Tao, beef & broccoli", price: "$49.99" },
    ],
  },
];

const categories = menuData.map((m) => m.category);

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(null);

  const filteredMenu = activeCategory
    ? menuData.filter((m) => m.category === activeCategory)
    : menuData;

  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-[#1A1A1A] chinese-pattern py-16 px-6 mb-12">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-[#D4A017]" />
            <UtensilsCrossed className="w-5 h-5 text-[#D4A017]" />
            <div className="w-8 h-[1px] bg-[#D4A017]" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Our <span className="text-[#D4A017]">Menu</span>
          </h1>
          <p className="text-white/60 text-lg max-w-md mx-auto font-sans">
            Fresh ingredients, authentic flavors, generous portions
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-12 justify-center">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-5 py-2 rounded-full text-sm font-sans font-medium transition-all ${
              !activeCategory
                ? "bg-[#B91C1C] text-white"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-sans font-medium transition-all ${
                activeCategory === cat
                  ? "bg-[#B91C1C] text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        {filteredMenu.map((section, index) => (
          <MenuCategory
            key={section.category}
            category={section.category}
            items={section.items}
            index={index}
          />
        ))}

        {/* Order CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-10 bg-[#1A1A1A] rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-white mb-3">
            Ready to <span className="text-[#D4A017]">Order?</span>
          </h3>
          <p className="text-white/60 font-sans mb-6">
            Call us for takeout — we'll have it ready for you!
          </p>
          <a href="tel:+19025551234">
            <Button className="bg-[#B91C1C] hover:bg-[#991B1B] text-white px-10 py-6 text-lg rounded-full gap-3">
              <Phone className="w-5 h-5" />
              (902) 555-1234
            </Button>
          </a>
        </motion.div>
      </div>
    </div>
  );
}