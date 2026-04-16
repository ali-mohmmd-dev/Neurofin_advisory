"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const text = `With over two decades of experience, Vertex & Co. has been at the forefront
  of delivering comprehensive financial and advisory services to businesses of all sizes.
  Our team of certified chartered accountants brings deep industry knowledge, unwavering 
  integrity, and a client-first approach to every engagement. We don't just manage numbers
  we build lasting partnerships that drive growth, ensure compliance, and unlock new 
  opportunities for our clients across diverse sectors.`;

  const words = text.split(" ");
  const containerRef = useRef(null);

  // scroll progress (0 → 1)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 40%"],
  });

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-16 md:py-36 md:py-[var(--px140)] px-6 bg-[#f5f5f7]"
    >
      <div className="container mx-auto">
        <div className="md:max-w-[var(--px1200)] ml-auto">
          <p className="text-2xl md:text-[length:var(--px30)] text-muted-foreground flex flex-wrap !leading-[1.5]">
            {words.map((word, index) => {
              const start = index / words.length;
              const end = start + 0.1;

              const opacity = useTransform(
                scrollYProgress,
                [start, end],
                [0.1, 1]
              );

              return (
                <motion.span key={index} style={{ opacity }}>
                  {word}&nbsp;
                </motion.span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;