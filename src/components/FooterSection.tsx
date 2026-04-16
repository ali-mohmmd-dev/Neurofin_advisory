"use client";
import { Mail, Phone, MapPin } from "lucide-react";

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
    <footer id="contact" className="text-black py-20 px-6 bg-[#f5f5f7]">
      <div className="container mx-auto">


        <div className=" pt-12 grid grid-cols-1 md:grid-cols-[50%_25%_25%] gap-12 md:gap-0">
          {/* Logo & tagline */}
          <div className="text-start mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-black/60 mb-8 max-w-md text-md">
              Let's discuss how we can help your business achieve financial excellence.
            </p>
            <a
              href="mailto:hello@vertexco.com"
              className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-medium rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Schedule a Consultation
            </a>
          </div>


          {/* Links */}
          <div>

            <div className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-lg text-black/50 hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-lg text-black/50">
                <Mail size={14} />
                <span>hello@vertexco.com</span>
              </div>
              <div className="flex items-center gap-2 text-lg text-black/50">
                <Phone size={14} />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-lg text-black/50">
                <MapPin size={14} />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center">
          <p className="text-xs text-primary-foreground/30">
            © {new Date().getFullYear()} Vertex & Co. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;

