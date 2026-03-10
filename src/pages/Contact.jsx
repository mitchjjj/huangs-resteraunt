import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import ContactForm from "@/components/contact/ContactForm";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix leaflet default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: "(902) 555-1234",
    subtitle: "Call for takeout orders",
    href: "tel:+19025551234",
  },
  {
    icon: MapPin,
    title: "Address",
    details: "Main Street, Glace Bay",
    subtitle: "Nova Scotia, Canada",
    href: "https://maps.google.com/?q=Glace+Bay+Nova+Scotia",
  },
  {
    icon: Clock,
    title: "Hours",
    details: "Mon–Sat: 11 AM – 10 PM",
    subtitle: "Sun: 12 PM – 9 PM",
  },
  {
    icon: Mail,
    title: "Email",
    details: "info@huangsrestaurant.ca",
    subtitle: "We'll reply within 24 hours",
    href: "mailto:info@huangsrestaurant.ca",
  },
];

// Glace Bay coordinates
const GLACE_BAY = [46.1968, -59.9567];

export default function Contact() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-[#1A1A1A] chinese-pattern py-16 px-6 mb-16">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-[#D4A017]" />
            <Phone className="w-5 h-5 text-[#D4A017]" />
            <div className="w-8 h-[1px] bg-[#D4A017]" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Get in <span className="text-[#D4A017]">Touch</span>
          </h1>
          <p className="text-white/60 text-lg max-w-md mx-auto font-sans">
            We'd love to hear from you — call, visit, or drop us a message
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              {info.href ? (
                <a
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="block bg-white rounded-2xl p-6 text-center border border-gray-100 hover:shadow-lg hover:border-[#D4A017]/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-[#B91C1C]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-6 h-6 text-[#B91C1C]" />
                  </div>
                  <h3 className="font-bold text-[#1A1A1A] mb-1">{info.title}</h3>
                  <p className="text-[#B91C1C] font-semibold font-sans text-sm">{info.details}</p>
                  <p className="text-gray-400 text-xs font-sans mt-1">{info.subtitle}</p>
                </a>
              ) : (
                <div className="bg-white rounded-2xl p-6 text-center border border-gray-100">
                  <div className="w-12 h-12 bg-[#B91C1C]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-6 h-6 text-[#B91C1C]" />
                  </div>
                  <h3 className="font-bold text-[#1A1A1A] mb-1">{info.title}</h3>
                  <p className="text-[#B91C1C] font-semibold font-sans text-sm">{info.details}</p>
                  <p className="text-gray-400 text-xs font-sans mt-1">{info.subtitle}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Map + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-auto"
          >
            <MapContainer
              center={GLACE_BAY}
              zoom={14}
              scrollWheelZoom={false}
              style={{ height: "100%", width: "100%", minHeight: "400px" }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={GLACE_BAY}>
                <Popup>
                  <strong>Huang's Restaurant</strong><br />
                  Main Street, Glace Bay, NS
                </Popup>
              </Marker>
            </MapContainer>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
          >
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">Send Us a Message</h2>
            <p className="text-gray-500 font-sans text-sm mb-6">
              Have a question or special request? We'd love to hear from you.
            </p>
            <ContactForm />
          </motion.div>
        </div>

        {/* Hours Detail */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-[#1A1A1A] rounded-2xl p-10 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-6">
            Hours of <span className="text-[#D4A017]">Operation</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div>
              <p className="text-[#D4A017] font-semibold font-sans text-sm mb-1">Monday – Thursday</p>
              <p className="text-white/70 font-sans">11:00 AM – 10:00 PM</p>
            </div>
            <div>
              <p className="text-[#D4A017] font-semibold font-sans text-sm mb-1">Friday – Saturday</p>
              <p className="text-white/70 font-sans">11:00 AM – 11:00 PM</p>
            </div>
            <div>
              <p className="text-[#D4A017] font-semibold font-sans text-sm mb-1">Sunday</p>
              <p className="text-white/70 font-sans">12:00 PM – 9:00 PM</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}