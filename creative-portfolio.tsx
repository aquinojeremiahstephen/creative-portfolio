import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Mail, Instagram, Video, Image as ImageIcon, Camera } from "lucide-react";

export default function PortfolioApp() {
  const [selectedItem, setSelectedItem] = useState(null);

  const portfolioItems = [
    { category: "Graphic Designs", title: "Brand Campaign A" },
    { category: "Video Edits", title: "Instagram Reel Project" },
    { category: "Photography", title: "Lifestyle Shoot" },
    { category: "Case Study", title: "Client Growth Strategy" },
  ];

  return (
    <div className="bg-white text-black min-h-screen font-sans scroll-smooth">
      {/* NAVBAR */}
      <header className="fixed w-full bg-white/80 backdrop-blur-md border-b border-neutral-200 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-semibold tracking-wide text-[#5C4033]">Jeremiah Aquino</h1>
          <nav className="space-x-6 text-sm font-medium">
            <a href="#about" className="hover:text-[#5C4033]">About</a>
            <a href="#services" className="hover:text-[#5C4033]">Services</a>
            <a href="#portfolio" className="hover:text-[#5C4033]">Portfolio</a>
            <a href="#contact" className="hover:text-[#5C4033]">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="pt-32 pb-24 px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold leading-tight"
        >
          Social Media Specialist & <br />
          <span className="text-[#5C4033]">Multimedia Artist</span>
        </motion.h2>
        <p className="mt-6 text-neutral-600 max-w-2xl mx-auto text-lg">
          I help brands grow through strategic campaigns, cinematic video content, and compelling visual storytelling.
        </p>
        <div className="mt-8">
          <a href="#portfolio">
            <Button className="bg-[#5C4033] hover:bg-black text-white rounded-2xl px-8 py-3 shadow-xl">
              Explore Portfolio
            </Button>
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 bg-neutral-50">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-semibold mb-6 text-[#5C4033]">About Me</h3>
            <p className="text-neutral-700 leading-relaxed">
              I specialize in social media growth, multimedia production, and digital branding. With a balance of analytics and creativity, I build campaigns that not only look good — but convert.
            </p>
          </div>
          <Card className="rounded-2xl shadow-xl">
            <CardContent className="p-8 text-neutral-600 space-y-3">
              <p>✔ Content Strategy & Planning</p>
              <p>✔ Paid Ads & Analytics Optimization</p>
              <p>✔ Graphic Design & Branding</p>
              <p>✔ Video Editing & Reel Production</p>
              <p>✔ Photography & Creative Direction</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-semibold text-center mb-16 text-[#5C4033]">Services Offered</h3>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: <Instagram size={32} />, title: "Social Media Management", desc: "Full strategy, posting, analytics & growth." },
              { icon: <Video size={32} />, title: "Video Editing", desc: "High-retention reels, ads, cinematic montages." },
              { icon: <ImageIcon size={32} />, title: "Graphic Design", desc: "Campaign creatives, branding kits, visuals." },
            ].map((service, index) => (
              <motion.div key={index} whileHover={{ y: -8 }}>
                <Card className="rounded-2xl shadow-lg hover:shadow-2xl transition">
                  <CardContent className="p-10 text-center space-y-4">
                    <div className="text-[#5C4033] flex justify-center">{service.icon}</div>
                    <h4 className="font-semibold text-lg">{service.title}</h4>
                    <p className="text-neutral-600 text-sm">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-24 px-6 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-semibold text-center mb-16 text-[#5C4033]">Portfolio</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <motion.div key={index} whileHover={{ scale: 1.05 }}>
                <Card
                  onClick={() => setSelectedItem(item)}
                  className="rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer"
                >
                  <CardContent className="p-10 text-center">
                    <Camera className="mx-auto text-[#5C4033] mb-4" size={32} />
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-neutral-500 text-sm mt-2">{item.category}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="rounded-2xl p-8">
          {selectedItem && (
            <div>
              <h4 className="text-xl font-semibold mb-4">{selectedItem.title}</h4>
              <p className="text-neutral-600">Detailed project description, metrics, strategy, and results go here.</p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-3xl font-semibold mb-8 text-[#5C4033]">Contact Me</h3>
          <form
            action="https://formspree.io/f/your-form-id"
            method="POST"
            className="space-y-6"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="w-full border rounded-2xl p-4"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="w-full border rounded-2xl p-4"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              className="w-full border rounded-2xl p-4"
              required
            />
            <Button type="submit" className="bg-[#5C4033] text-white rounded-2xl px-8 py-3 shadow-lg w-full">
              Send Message
            </Button>
          </form>

          <div className="mt-10 flex justify-center gap-6">
            <a href="mailto:your@email.com">
              <Button className="bg-black text-white rounded-2xl flex items-center gap-2 px-6 py-3">
                <Mail size={16} /> Email
              </Button>
            </a>
            <a href="#">
              <Button variant="outline" className="rounded-2xl px-6 py-3">
                <Instagram size={16} /> Instagram
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 py-6 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Jeremiah Aquino. Built with React & Tailwind.
      </footer>
    </div>
  );
}
