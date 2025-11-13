
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LoginAnimation = ({ onAnimationComplete }: { onAnimationComplete: () => void }) => {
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
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "backOut" }}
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
            {/* Third eye opening effect */}
            <motion.path
              initial={{ pathLength: 0, d: "M2 12s3.5-6 10-6 10 6 10 6" }}
              animate={{ pathLength: 1, d: "M2 12s3.5-6 10-6 10 6 10 6" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
             <motion.path
              initial={{ pathLength: 0, d: "M2 12s3.5 6 10 6 10-6 10-6" }}
              animate={{ pathLength: 1, d: "M2 12s3.5 6 10 6 10-6 10-6" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            <motion.circle
              initial={{ r: 0 }}
              animate={{ r: 3 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              cx="12"
              cy="12"
              strokeWidth="1"
            />
          </motion.svg>
          
          <AnimatePresence>
            {step >= 2 && (
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mt-8 font-headline text-3xl tracking-widest text-primary drop-shadow-[0_0_5px_hsl(var(--primary))]"
              >
                AWAKENED
              </motion.h1>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoginAnimation;
