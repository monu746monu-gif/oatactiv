// IntroLoader.jsx

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";

export default function IntroLoader() {
  const [showLoader, setShowLoader] = useState(true);
  const containerRef = useRef(null);

  // SCROLL PROGRESS
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // ANIMATIONS
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 0.78]
  );

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 220]
  );

  const borderRadius = useTransform(
    scrollYProgress,
    [0, 1],
    ["0px", "40px"]
  );

  const width = useTransform(
    scrollYProgress,
    [0, 1],
    ["100%", "90%"]
  );
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showLoader && (
          <motion.div
            initial={{ y: 0 }}
            exit={{
              y: "-100%",
              transition: {
                duration: 1.2,
                ease: [0.76, 0, 0.24, 1],
              },
            }}
            className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute w-[500px] h-[500px] bg-white/5 blur-3xl rounded-full" />

            {/* OAT TEXT */}
            <motion.h1
              initial={{
                opacity: 0,
                scale: 0.8,
                letterSpacing: "-10px",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                letterSpacing: "12px",
              }}
              transition={{
                duration: 1.6,
                ease: [0.76, 0, 0.24, 1],
              }}
              className="
                text-white
                text-[18vw]
                md:text-[12vw]
                font-black
                tracking-[12px]
                uppercase
                select-none
              "
              style={{
                fontFamily: "sans-serif",
              }}
            >
              OAT
            </motion.h1>

            {/* Bottom subtle line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                delay: 1,
                duration: 1,
                ease: "easeInOut",
              }}
              className="absolute bottom-20 h-[1px] w-[200px] bg-white/30 origin-left"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section
      ref={containerRef}
      className="relative h-[200vh] bg-black"
    >
      {/* STICKY HERO */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* HERO IMAGE CONTAINER */}
        <motion.div
          style={{
            scale,
            y,
            borderRadius,
            width,
          }}
          className="
            relative
            h-screen
            overflow-hidden
            bg-black
            will-change-transform
          "
        >
          {/* BACKGROUND IMAGE */}
          <img
            src="/11.webp"
            alt="Hero"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/20" />

          {/* TOP BAR */}
          <div className="absolute top-0 left-0 z-20 w-full px-6 md:px-10 py-8 flex items-center justify-between">
            {/* LOGO */}
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="
                text-[#F5F1E8]
                text-sm
                md:text-base
                uppercase
                tracking-[6px]
                font-medium
              "
            >
              OAT
            </motion.h1>

            {/* NAV */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              className="
                flex
                items-center
                gap-6
                text-[#F5F1E8]
                text-xs
                md:text-sm
                uppercase
                tracking-[3px]
              "
            >
              <a
                href="#"
                className="hover:opacity-60 transition"
              >
                Home
              </a>

              <a
                href="#"
                className="hover:opacity-60 transition"
              >
                Shop
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* NEXT SECTION */}
      <section className="relative z-20 min-h-screen bg-black" />
    </section>
    </>
  );
}