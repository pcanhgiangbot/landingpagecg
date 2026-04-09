/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  ArrowRight, 
  Phone, 
  ChevronRight, 
  Ship, 
  Car, 
  Leaf, 
  Trees, 
  Headset, 
  Droplets,
  MessageCircle
} from "lucide-react";

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm">
    <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
      <a className="text-2xl font-black text-primary tracking-tighter font-headline" href="#">
        Vinhome Cần Giờ
      </a>
      <div className="hidden md:flex items-center gap-x-8">
        {["Overview", "Location", "Amenities", "Floor Plans", "Contact"].map((item) => (
          <a 
            key={item}
            className="text-on-surface-variant font-semibold font-headline hover:text-primary transition-colors duration-300" 
            href={`#${item.toLowerCase().replace(" ", "")}`}
          >
            {item}
          </a>
        ))}
      </div>
      <a className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-headline font-bold hover:opacity-90 transition-all" href="tel:0356157788">
        Call 0356157788
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-surface">
    <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="lg:col-span-6 z-10"
      >
        <span className="inline-block py-1 px-3 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase mb-6">
          The New Pearl of the East
        </span>
        <h1 className="text-editorial text-5xl md:text-7xl font-extrabold text-primary mb-8 font-headline">
          Where Urban Soul <br />
          <span className="text-secondary italic">Meets the Ocean Tide.</span>
        </h1>
        <p className="text-on-surface-variant text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
          Discover the first-ever high-end coastal metropolis in Cần Giờ. A sanctuary of luxury, nature, and modern living designed for the visionaries of tomorrow.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-lg font-bold transition-all hover:opacity-90 active:scale-95 shadow-lg shadow-primary/20" href="#register">
            Book Consultation
          </a>
          <a className="inline-flex items-center justify-center px-8 py-4 bg-surface-container-lowest border-2 border-secondary/20 text-secondary rounded-lg font-bold transition-all hover:bg-secondary/5" href="#overview">
            Explore Project
          </a>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="lg:col-span-6 relative"
      >
        <div className="coastal-reveal overflow-hidden shadow-2xl aspect-[4/5] relative">
          <img 
            alt="Luxury Coastal Villa" 
            className="w-full h-full object-cover" 
            src="https://hoanghamobile.com/tin-tuc/wp-content/uploads/2024/11/tai-hinh-nen-dep-mien-phi.jpg" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent pointer-events-none"></div>
        </div>
        <div className="absolute -bottom-6 -left-6 bg-surface-container-lowest p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
          <p className="text-primary font-bold text-lg mb-1">2,870 Hectares</p>
          <p className="text-sm text-on-surface-variant">The largest coastal urban complex in Vietnam's South.</p>
        </div>
      </motion.div>
    </div>
  </section>
);

const Overview = () => (
  <section className="py-24 bg-surface-container-low" id="overview">
    <div className="max-w-7xl mx-auto px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary font-headline mb-6">A Vision of Coastal Heritage</h2>
          <p className="text-on-surface-variant text-lg">Vinhomes Cần Giờ isn't just a development; it's a monumental shift in Ho Chi Minh City's geography. A perfect balance between preserved mangrove ecosystems and futuristic urban design.</p>
        </div>
        <div className="pb-2">
          <a className="text-secondary font-bold inline-flex items-center gap-2 group" href="#">
            Learn more about the masterplan
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="md:col-span-2 bg-surface-container-lowest rounded-xl p-8 shadow-sm flex flex-col md:flex-row gap-8 items-center border border-outline-variant/10"
        >
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-primary mb-4 font-headline">Nature First Philosophy</h3>
            <p className="text-on-surface-variant mb-6 leading-relaxed">Surrounded by the UNESCO Biosphere Reserve, our architecture respects the land. Over 50% of the area is dedicated to green spaces and water surfaces.</p>
            <div className="flex gap-4">
              <div className="p-3 bg-surface-container-low rounded-lg">
                <Leaf className="w-6 h-6 text-primary" />
              </div>
              <div className="p-3 bg-surface-container-low rounded-lg">
                <Droplets className="w-6 h-6 text-primary" />
              </div>
            </div>
          </div>
          <div className="flex-1 w-full h-48 md:h-full rounded-lg overflow-hidden">
            <img 
              alt="Mangrove Nature" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSq9UUmJYbGF09mh3B3TIkK3S8mOhUn0AKEszkeKutcn4XW2UQd4AamX8I5FK62kJfLp-SNt_VX8po2ifJoAL7QHNZgutq9kgtjXvdH6TddYGZUMGHUuIUFE3xPG2cWJ7MqSJxRT0j_uJGiNl88oCZYs6-FEhQjoQBSpA9QduPGP6m9u02FcI-zGl9JMPjNLnANfRjEl31PKLlCr3w9QTivYBqcbOuR1TZqaydSnpn5m9rO-CCG_AFdrM3-5GGu4NvzWXns4UUIQE" 
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-primary text-on-primary rounded-xl p-8 flex flex-col justify-between"
        >
          <div>
            <Headset className="text-secondary-container w-10 h-10 mb-4" />
            <h3 className="text-2xl font-bold font-headline mb-4">Smart Governance</h3>
            <p className="text-on-primary/80">Operated by Vinhomes' world-class management system, ensuring safety and 5-star services 24/7.</p>
          </div>
          <button className="mt-8 text-secondary-container font-bold flex items-center gap-2 underline underline-offset-4">
            Details
          </button>
        </motion.div>
      </div>
    </div>
  </section>
);

const Location = () => (
  <section className="py-24 bg-surface overflow-hidden" id="location">
    <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="order-2 lg:order-1"
      >
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/20 aspect-video lg:aspect-square">
          <img 
            alt="Map Visualization" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBS13G77dzzb8TSwPrS5rOwxRuPAQAbA3tZOQ44GcybUpWzuxPGpLlq3MCyPI98kGw9eLXyJ-WMuNPwM_-VGOZv-3FS9sB9e7c_0shax8G4vwfabfq2blK4wtcJgm3_epByeayxSJpfgycANjWVX54DUxeWwaOnnokmkGb8L131M4hCiGSQ0O11WeZzTv60Cr5EHyhm7rqNpPtR5lAhwLa961_5SX5-qIEQqIgb1XF9C_agjIz471nv6tSFeL31Jgvdf-pBHCojCfk" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-6 left-6 bg-white/90 backdrop-blur p-4 rounded-lg shadow-lg">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
              <span className="font-bold text-primary">Strategic Epicenter</span>
            </div>
          </div>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="order-1 lg:order-2"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold text-primary font-headline mb-8">Connectivity Reimagined</h2>
        <div className="space-y-8">
          {[
            { icon: Car, title: "Can Gio Bridge", desc: "Connecting directly to the heart of HCMC within 30 minutes, bypassing the ferry dependency." },
            { icon: Ship, title: "Marine Transport Hub", desc: "Quick access to Vung Tau and international shipping routes via the deep-water port system." },
            { icon: Trees, title: "UNESCO Biosphere", desc: "Situated directly adjacent to the green lung of Ho Chi Minh City." }
          ].map((item, idx) => (
            <div key={idx} className="flex gap-6">
              <div className="shrink-0 w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center">
                <item.icon className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary mb-2">{item.title}</h4>
                <p className="text-on-surface-variant">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

const Amenities = () => (
  <section className="py-24 bg-surface-container-high relative" id="amenities">
    <div className="max-w-7xl mx-auto px-8">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h2 className="text-4xl md:text-5xl font-extrabold text-primary font-headline mb-6">World-Class Excellence</h2>
        <p className="text-on-surface-variant text-lg">Every facility is designed to provide a resort-style living experience 365 days a year.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {[
          { span: "md:col-span-4", tag: "Lifestyle", title: "Olympic Size Infinity Pools", desc: "Multiple temperature-controlled pools with panoramic ocean views.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDG9r4nLle3FSrHpB5ukMP_VbP68o5WmnLHOhMmkyQfaILCxv3M53L6v4XBmR0Cq36nMFOttb6PT8pAI2BHHp9iGAtJQ1eG1moAvW8nJKncPqyjHOED7g-vhZlRj1vHeMmN4z4tKCRgJi61RsrR_7ggXzKzG-9orr6fq2gWxwTeSRdWzP9oW88r8S_Bih03bc_xxVVADNGZnJBqENmGMqvYFVXk55j6Kv4eY5xep_zDLIsgZlbTrJu4NArjGsi3f_p4vQHtuqkWgwA" },
          { span: "md:col-span-8", tag: "Commerce", title: "Vincom Mega Mall Coastal Edition", desc: "The region's largest shopping and entertainment destination featuring global premium brands.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAX1TVqVSQGMbepQ2kiqZTPBDpMYc1IiWwTI02Ty9g8xB8I6SQNE0cRSBe4SUr1basdmT6Fg0qda6boZulbtui2LacZqCDCFEibpPV2YRKmxRhlL3Co1pkvv9xqiDaRAfM-_oZeIWS8m9fK9PFXXwYLbg3SbQVi1sxC6ZN6OSK8YJOnSOqfdqgs2AUOvHdIZ8BVNNlDLd6itKNblyDhTrpD2lQS7qiy8zBoUAmTjKrknstYFjgu_K_vbKbyiBczNaLRVkiXTkpg8Mc" },
          { span: "md:col-span-7", tag: "Nature", title: "Beachfront Theme Park", desc: "A sanctuary for families featuring botanical gardens and white sand artificial beaches.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpjaZTmjWrff0YD8_m8AJ0BEYLLjA6nF-dSd_vH1erRAqMiMFiA3-id7n-D4m_3yfkDhZR1rBy-WcEIOBIxpY3WtHaXDGw6DfcSx-a2_SDZUhOhPfMVsEc-n--mvL2RGiLNVAoBGPzsadJlgSN9sIcLJ0Ge4T1V6i2QdHjkfb9sUhS6f5ht4HY4n3jeA6bl3Hd4N8Pw6LPcdDRMN25QsloQcgBGlCII6Q-ShOGOTXcLUrl4sl4pCOkZnqopwHK138ZHdFC92Putpo" },
          { span: "md:col-span-5", tag: "Wellness", title: "International Vinmec Hospital", desc: "Leading healthcare services provided by the most trusted medical brand in Vietnam.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9eIBPjsvJfwZ5IKymRBd90MG8a78TprRpNHr7wdBlELZ7kFIbYJnzLCqJeFu8xHPrH7PyHYN_PRiSPMkRXMsIUVQpRbqpqOibMb95t2-foNNOdV8sbpJ7b48f6g9mDW_ooJnJn7BOeSmAIyw7QxGQUMG6zj1MMilSDgdBnUkAHdvKyf9Q6tTbVei7Ms1V7NNanmHZ8ARFtKSC1rcYyjB2hqU251SUBdJbZ6gxOQQrpL8_bkPQsiZERPpgnz_yWKMyblup0Fe1I0o" }
        ].map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className={`${item.span} group cursor-pointer`}
          >
            <div className="relative h-80 rounded-xl overflow-hidden mb-4">
              <img 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                src={item.img} 
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4">
                <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider">
                  {item.tag}
                </span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);


const RegistrationForm = () => {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const scriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

    if (!scriptUrl || scriptUrl === "YOUR_DEPLOYED_SCRIPT_URL") {
      console.error("Google Script URL is not configured.");
      setStatus("error");
      return;
    }

    try {
      const response = await fetch(scriptUrl, {
        method: "POST",
        mode: "no-cors", // Google Apps Script requires no-cors for simple POST
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // Since we use no-cors, we won't get a readable response body, 
      // but if it doesn't throw, it's usually successful.
      setStatus("success");
      setFormData({ name: "", phone: "", email: "" });
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
    }
  };

  return (
    <section className="py-24 bg-surface relative" id="register">
      <div className="max-w-4xl mx-auto px-8">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-surface-container-lowest p-8 md:p-16 rounded-2xl shadow-xl border border-outline-variant/10"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary font-headline mb-4">Register for Consultation</h2>
            <p className="text-on-surface-variant">Be among the first to receive project updates, pricing, and exclusive floor plans.</p>
          </div>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-sm font-bold text-primary mb-2" htmlFor="name">Tên</label>
                <input 
                  className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-secondary transition-colors py-3 px-0 text-on-surface placeholder:text-outline-variant" 
                  id="name" 
                  placeholder="Họ và tên" 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="relative">
                <label className="block text-sm font-bold text-primary mb-2" htmlFor="phone">Số Điện Thoại</label>
                <input 
                  className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-secondary transition-colors py-3 px-0 text-on-surface placeholder:text-outline-variant" 
                  id="phone" 
                  placeholder="0xxx xxx xxx" 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>
            <div className="relative">
              <label className="block text-sm font-bold text-primary mb-2" htmlFor="email">Email</label>
              <input 
                className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:ring-0 focus:border-secondary transition-colors py-3 px-0 text-on-surface placeholder:text-outline-variant" 
                id="email" 
                placeholder="email@address.com" 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="pt-6">
              <button 
                disabled={status === "loading"}
                className={`w-full font-bold py-4 rounded-lg transition-all active:scale-[0.98] shadow-md ${
                  status === "loading" ? "bg-outline-variant cursor-not-allowed" : "bg-primary text-on-primary hover:bg-primary-container"
                }`} 
                type="submit"
              >
                {status === "loading" ? "Sending..." : "Submit Request"}
              </button>
            </div>
            {status === "success" && (
              <p className="text-center text-green-600 font-bold mt-4">Thank you! Your registration has been received.</p>
            )}
            {status === "error" && (
              <p className="text-center text-red-600 font-bold mt-4">Something went wrong. Please try again or call us directly.</p>
            )}
            <p className="text-center text-xs text-on-surface-variant mt-4">By clicking submit, you agree to our privacy policy and terms of service.</p>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Concierge = () => (
  <section className="py-20 bg-primary-container text-on-primary">
    <div className="max-w-7xl mx-auto px-8 flex flex-col items-center text-center">
      <Headset className="w-12 h-12 mb-6 text-secondary-container" />
      <h2 className="text-3xl md:text-5xl font-extrabold font-headline mb-4">Direct Concierge Service</h2>
      <p className="text-xl text-on-primary/80 mb-10 max-w-2xl">Connect with our dedicated advisors via Zalo or Direct Call for an immediate response and VIP site tour arrangements.</p>
      <a className="group flex items-center gap-6 bg-surface-container-lowest text-primary px-8 py-6 rounded-full shadow-2xl transition-all hover:scale-105" href="tel:0356157788">
        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white">
          <Phone className="w-6 h-6" />
        </div>
        <div className="text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-secondary">Available 24/7</p>
          <p className="text-2xl md:text-3xl font-black tracking-tighter">0356 157 788</p>
        </div>
        <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronRight className="w-8 h-8 text-secondary" />
        </div>
      </a>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-surface-container-low w-full py-12 px-8 border-t border-outline-variant/10">
    <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto">
      <div className="mb-8 md:mb-0">
        <a className="text-lg font-bold text-primary font-headline" href="#">Vinhome Cần Giờ</a>
        <p className="mt-2 text-on-surface-variant text-sm tracking-wide">© 2024 Vinhome Cần Giờ. All rights reserved.</p>
      </div>
      <div className="flex gap-8">
        {["Legal", "Privacy Policy", "Contact Us"].map((item) => (
          <a key={item} className="text-on-surface-variant hover:underline hover:text-secondary transition-all text-sm tracking-wide" href="#">
            {item}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Overview />
      <Location />
      <Amenities />
      <RegistrationForm />
      <Concierge />
      <Footer />
      
      {/* Floating Action Button */}
      <a 
        className="fixed bottom-8 right-8 z-[100] w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group" 
        href="https://zalo.me/0356157788" 
        target="_blank"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-4 bg-white text-blue-600 px-3 py-1 rounded shadow-lg text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat with us
        </span>
      </a>
    </div>
  );
}

