"use client";

import { motion } from "framer-motion";
import CtaButton from "./CtaButton";
import StatsBlock from "./StatsBlock";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative px-6  overflow-hidden"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        src="/videos/hero-video.mp4"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />

      {/* Modern Gradient Overlay */}
      <div className="absolute inset-0 z-[10] bg-black/40 backdrop-blur-[2px]" />
      <div className="absolute inset-0 z-[11] bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-20 container mx-auto text-center pb-[var(--px90)] pt-[var(--px180)] min-h-screen supports-[height:100svh]:min-h-[100svh] justify-center  md:justify-between flex flex-col items-center">
        <div>

          {/* Animated Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:max-w-[var(--px1000)]"
          >
            <h1 className="text-4xl md:text-[length:var(--px60)] font-medium font-heading text-primary-foreground leading-[1.1] mb-0">
              Your Trusted Partner in{" "}
              <br />
              <span className="text-primary drop-shadow-[0_0_15px_rgba(37,99,235,0.3)]">
                Financial Excellence
              </span>
            </h1>
          </motion.div>

          {/* Animated Subheading / CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col items-center gap-5"
          >
            <p className="pera !text-primary-foreground/70 md:max-w-[var(--px600)] text-lg md:text-[length:var(--px18)]">
              Empowering modern enterprises with precision audit, strategic tax advisory, and holistic financial consulting.
            </p>

            <CtaButton
              href="mailto:hello@vertexco.com"
              label="Schedule a Consultation"
            />
          </motion.div>

        </div>

        {/* Animated Stats Block */}
        <StatsBlock />
      </div>

    </section>
  );
};

export default HeroSection;