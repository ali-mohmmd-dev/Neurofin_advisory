"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Features", href: "/#features" },
  { label: "Industries", href: "/#industries" },
  { label: "Testimonials", href: "/#testimonials" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Only act if the scroll crosses a threshold to prevent jittering at the top
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsVisible(false); // scrolling down
        if (!open) setOpen(false);
      } else {
        setIsVisible(true); // scrolling up
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, open]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [open]);

  return (
    <>
      <nav className={cn(
        "fixed top-0 left-0 w-full z-50 px-6 transition-transform duration-300 ease-in-out",
        isVisible ? "translate-y-0" : "-translate-y-full"
      )}>
        <div className="container mx-auto pt-4">
          <div className="flex items-center justify-between h-16 px-6 backdrop-blur-xl bg-background/5  border border-primary/5">
            {/* Logo */}
            <a href="/#home" className="text-xl font-bold font-heading tracking-tight text-foreground">
              Vertex<span className="text-primary">&Co.</span>
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              <div className="flex items-center gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <a
                href="/#contact"
                className="inline-flex items-center justify-center px-5 py-2 text-sm font-medium rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Contact Us
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              className="md:hidden text-foreground p-2"
              onClick={() => setOpen(true)}
              aria-label="Toggle menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] md:hidden"
            />

            {/* Side Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[85%] max-w-[400px] bg-white z-[70] md:hidden shadow-2xl flex flex-col p-8"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between mb-12">
                <span className="text-xl font-bold font-heading tracking-tight text-foreground">
                  Vertex<span className="text-primary">&Co.</span>
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 text-foreground/60 hover:text-foreground transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <motion.a
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-2xl font-medium text-foreground/60 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              {/* Drawer Footer / CTA */}
              <div className="mt-auto pt-8 border-t border-line">
                <p className="text-xs font-bold uppercase tracking-widest text-black/30 mb-6">Start a conversation</p>
                <a
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="w-full inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  Contact Us
                </a>
                <div className="mt-8">
                  <p className="text-sm text-black/40">hello@vertexco.com</p>
                  <p className="text-sm text-black/40">+91 98765 43210</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

