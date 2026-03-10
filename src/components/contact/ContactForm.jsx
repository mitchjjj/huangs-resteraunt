import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }
    setSent(true);
    toast.success("Message sent! We'll get back to you soon.");
  };

  if (sent) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Thank You!</h3>
        <p className="text-gray-500 font-sans">We've received your message and will get back to you soon.</p>
        <Button
          onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}
          variant="outline"
          className="mt-6 rounded-full"
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="text-sm font-medium text-gray-700 font-sans mb-1.5 block">Name</label>
        <Input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Your name"
          className="rounded-xl bg-gray-50 border-gray-200 focus:border-[#B91C1C] focus:ring-[#B91C1C]/20 h-12"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700 font-sans mb-1.5 block">Email</label>
        <Input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="your@email.com"
          className="rounded-xl bg-gray-50 border-gray-200 focus:border-[#B91C1C] focus:ring-[#B91C1C]/20 h-12"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-gray-700 font-sans mb-1.5 block">Message</label>
        <Textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="How can we help you?"
          className="rounded-xl bg-gray-50 border-gray-200 focus:border-[#B91C1C] focus:ring-[#B91C1C]/20 min-h-[120px]"
        />
      </div>
      <Button
        type="submit"
        className="bg-[#B91C1C] hover:bg-[#991B1B] text-white rounded-full px-8 py-6 gap-2 w-full text-base"
      >
        <Send className="w-4 h-4" />
        Send Message
      </Button>
    </form>
  );
}