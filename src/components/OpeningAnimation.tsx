"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const OpeningAnimation = ({ onAnimationComplete }: { onAnimationComplete: () => void }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sequence = [
      () => setStep(1), // Glyphs start drawing
      () => setStep(2), // Text fades in
      () => setStep(3), // Fade out everything
      onAnimationComplete,
    ];

    const timeouts = [
      setTimeout(sequence[0], 200),
      setTimeout(sequence[1], 2000),
      setTimeout(sequence[2], 4000),
      setTimeout(sequence[3], 5000),
    ];

    return () => timeouts.forEach(clearTimeout);
  }, [onAnimationComplete]);

  const glyphVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay: i * 0.2, type: "spring", duration: 1.5, bounce: 0 },
        opacity: { delay: i * 0.2, duration: 0.01 },
      },
    }),
  };

  return (
    <AnimatePresence>
      {step < 3 && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
        >
          <motion.svg
            width="300"
            height="150"
            viewBox="0 0 300 150"
            initial="hidden"
            animate={step >= 1 ? "visible" : "hidden"}
            className="drop-shadow-[0_0_10px_hsl(var(--primary))]"
          >
            {/* Some abstract glyphs */}
            <motion.path d="M50 50 Q 75 20, 100 50" stroke="hsl(var(--primary))" fill="none" strokeWidth="2" variants={glyphVariants} custom={1} />
            <motion.path d="M200 50 Q 225 20, 250 50" stroke="hsl(var(--primary))" fill="none" strokeWidth="2" variants={glyphVariants} custom={2} />
            <motion.path d="M75 100 L 125 30 L 175 100" stroke="hsl(var(--primary))" fill="none" strokeWidth="2" variants={glyphVariants} custom={3} />
            <motion.circle cx="150" cy="75" r="20" stroke="hsl(var(--primary))" fill="none" strokeWidth="2" variants={glyphVariants} custom={4} />
          </motion.svg>
          
          <AnimatePresence>
            {step >= 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="text-center mt-4"
              >
                <h2 className="font-headline text-2xl text-foreground">Welcome to</h2>
                <h1 className="font-display text-5xl text-primary tracking-widest">
                  THE MAYA VASTRA
                </h1>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OpeningAnimation;
