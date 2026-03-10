import React from "react";
import HeroSection from "@/components/home/HeroSection";
import FeaturedDishes from "@/components/home/FeaturedDishes";
import Testimonials from "@/components/home/Testimonials";
import CallToAction from "@/components/home/CallToAction";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedDishes />
      <Testimonials />
      <CallToAction />
    </div>
  );
}