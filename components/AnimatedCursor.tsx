"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function AnimatedCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse coordinates
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring physics for smooth follower lag (main ring)
  const springConfig = { damping: 30, stiffness: 350, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Spring physics for center dot (tighter spring, tracks closer to mouse)
  const dotXSpring = useSpring(cursorX, { damping: 15, stiffness: 450 });
  const dotYSpring = useSpring(cursorY, { damping: 15, stiffness: 450 });

  useEffect(() => {
    // Disable on touch devices
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    // Defer visibility to next frame to satisfy linter state performance rule
    requestAnimationFrame(() => {
      setIsVisible(true);
    });

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 10);
      cursorY.set(e.clientY - 10);
    };

    // Listen for hover on interactive elements to grow the cursor
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.closest('[role="button"]') ||
        target.classList.contains("interactive-cursor-target")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Interactive Main Follower Ring */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 rounded-full border border-purple-500/60 pointer-events-none z-50 mix-blend-screen"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          scale: isHovered ? 2.5 : 1,
          backgroundColor: isHovered ? "rgba(168, 85, 247, 0.15)" : "transparent",
          borderColor: isHovered ? "rgba(6, 182, 212, 0.8)" : "rgba(168, 85, 247, 0.6)",
          boxShadow: isHovered ? "0 0 15px rgba(6, 182, 212, 0.4)" : "none",
        }}
      />
      {/* Center dot (nested properly offset) */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-cyan-400 pointer-events-none z-50"
        style={{
          x: dotXSpring,
          y: dotYSpring,
          left: "7.25px",
          top: "7.25px",
        }}
        animate={{
          scale: isHovered ? 0.5 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
