
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LogoutAnimation = ({ onAnimationComplete }: { onAnimationComplete: () => void }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sequence = [
      () => setStep(1), // Symbol appears
      () => setStep(2), // Text appears
      () => setStep(3), // Fade out
      onAnimationComplete,
    ];

    const timeouts = [
      setTimeout(sequence[0], 100),
      setTimeout(sequence[1], 1500),
      setTimeout(sequence[2], 3000),
      setTimeout(sequence[3], 3500),
    ];

    return () => timeouts.forEach(clearTimeout);
  }, [onAnimationComplete]);

  return (
    <AnimatePresence>
      {step < 3 && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
        >
          <motion.svg
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 1.5, delay: 1, ease: "easeIn" }}
            width="200"
            height="200"
            viewBox="0 0 24 24"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="drop-shadow-[0_0_8px_hsl(var(--primary))]"
          >
            {/* Third eye closing effect */}
            <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
            <motion.path 
                d="M12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" 
                initial={{ pathLength: 1}}
                animate={{ pathLength: 0 }}
                transition={{ duration: 1, ease: "easeInOut" }}
            />
          </motion.svg>
          
          <AnimatePresence>
            {step >= 2 && (
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="mt-8 font-headline text-3xl tracking-widest text-primary drop-shadow-[0_0_5px_hsl(var(--primary))]"
              >
                VEIL RECLAIMED
              </motion.h1>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LogoutAnimation;
