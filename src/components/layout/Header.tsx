"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { motion, useAnimation } from "framer-motion";
import LoginButton from "../auth/LoginButton";
import { cn } from "@/lib/utils";

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      // Hide if scrolling down, show if scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 0) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (hidden) {
      controls.start("hidden");
    } else {
      controls.start("visible");
    }
  }, [hidden, controls]);

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      initial="visible"
      animate={controls}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-display text-3xl font-bold text-primary tracking-wider">
              THE MAYA VASTRA
            </span>
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <Link href="https://instagram.com/themayavastra" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
            <Instagram className="h-5 w-5" />
          </Link>
          <LoginButton />
        </div>
      </div>
    </motion.header>
  );
}
