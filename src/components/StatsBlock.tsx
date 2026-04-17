"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Counter Component
const Counter = ({ target, duration = 2000 }: { target: number; duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration]);

  return <>{count}</>;
};

const stats = [
  {
    value: 1000,
    label: (
      <>
        Happy <br /> Clients
      </>
    ),
  },
  {
    value: 500,
    label: (
      <>
        Successful <br /> Registrations
      </>
    ),
  },
  {
    value: 50,
    label: (
      <>
        Employees <br /> Working
      </>
    ),
  },
];

const StatsBlock = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
      className="flex flex-row flex-wrap justify-center items-start gap-4 md:gap-[var(--px100)] mt-12 md:mt-[var(--px120)] w-full md:max-w-[var(--px900)]"
    >
      {stats.map((item, index) => (
        <div key={index} className="flex flex-col items-center gap-2 text-center">
          <p className="text-primary text-[24px] md:text-[length:var(--px40)] font-medium leading-none">
            <Counter target={item.value} />
            <span className="text-accent-green inline-block ml-0.5">+</span>
          </p>
          <p className="!text-primary-foreground/60 !font-light !leading-[1.3] text-[10px] md:text-[length:var(--px14)] uppercase tracking-widest whitespace-nowrap">
            {item.label}
          </p>
        </div>
      ))}
    </motion.div>
  );
};

export default StatsBlock;
