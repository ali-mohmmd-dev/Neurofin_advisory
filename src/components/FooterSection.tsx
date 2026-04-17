"use client";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from "lucide-react";
import CtaButton from "./CtaButton";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Features", href: "#features" },
  { label: "Industries", href: "#industries" },
  { label: "Testimonials", href: "#testimonials" },
];

const FooterSection = () => {
  return (
    <footer id="contact" className="bg-[#f5f5f7] pt-16 md:pt-[var(--px140)] pb-10 md:pb-[var(--px50)] px-6">
      <div className="container mx-auto">

        {/* Top Section: CTA & Branding */}
        <div className="flex flex-col items-center text-center pb-12 md:pb-[var(--px100)] border-b border-black/5">
          <h2 className="sub-heading mb-2 md:mb-[var(--px10)]">
            Ready to elevate your <br />
            <span className="text-primary">financial excellence?</span>
          </h2>
          <p className="pera  mb-8 md:mb-[var(--px30)]">
            Join the industry leaders who trust Vertex & Co for strategic growth.
          </p>

          <CtaButton 
            href="mailto:hello@vertexco.com" 
            label="Schedule a Consultation" 
          />
        </div>

        {/* Middle Section: Links & Contact */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-12 md:py-[var(--px80)]">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="third-heading font-bold tracking-tighter">VERTEX & CO.</div>
            <p className="pera md:max-w-[var(--px300)]">
              Premium financial consulting for modern enterprises.
            </p>
            <div className="flex gap-4 pt-2">
              {[
                { icon: <Linkedin size={18} />, href: "#" },
                { icon: <Twitter size={18} />, href: "#" },
                { icon: <Instagram size={18} />, href: "#" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="p-2 bg-white rounded-full shadow-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <p className="text-xs md:text-[length:var(--px12)] font-bold uppercase tracking-widest text-black/40">Navigation</p>
            <div className="grid grid-cols-2 gap-y-3 gap-x-8">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="pera hover:text-primary transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <p className="text-xs md:text-[length:var(--px12)] font-bold uppercase tracking-widest text-black/40">Get in Touch</p>
            <div className="space-y-4">
              <a href="mailto:hello@vertexco.com" className="flex items-center gap-3 group">
                <div className="p-2 bg-white rounded-full shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <Mail size={14} />
                </div>
                <span className="pera group-hover:text-primary transition-colors">hello@vertexco.com</span>
              </a>
              <div className="flex items-center gap-3 group">
                <div className="p-2 bg-white rounded-full shadow-sm">
                  <Phone size={14} />
                </div>
                <span className="pera">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="p-2 bg-white rounded-full shadow-sm">
                  <MapPin size={14} />
                </div>
                <span className="pera">Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] md:text-[length:var(--px10)] uppercase tracking-[0.2em] text-black/40">
            © {new Date().getFullYear()} Vertex & Co. Private Limited.
          </p>
          <div className="flex gap-8">
            <a href="/privacy-policy" className="text-[10px] md:text-[length:var(--px10)] uppercase tracking-[0.2em] text-black/40 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="/terms-of-service" className="text-[10px] md:text-[length:var(--px10)] uppercase tracking-[0.2em] text-black/40 hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;