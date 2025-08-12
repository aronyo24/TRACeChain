import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

const NODES = 14;

export default function HeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const bgX = useTransform(mouseX, [0, 1], ["-10%", "10%"]);
  const bgY = useTransform(mouseY, [0, 1], ["-10%", "10%"]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <div ref={containerRef} className="absolute inset-0 -z-10 overflow-hidden">
      {/* Gradient glow that subtly follows the cursor */}
      <motion.div
        aria-hidden
        className="absolute -inset-[20%] rounded-full"
        style={{
          background:
            "radial-gradient(600px 400px at 50% 40%, hsl(var(--accent)/0.25), transparent 70%), radial-gradient(400px 300px at 60% 60%, hsl(var(--accent)/0.18), transparent 70%)",
          x: bgX,
          y: bgY,
          filter: "blur(20px)",
        } as any}
      />

      {/* Floating cyan nodes */}
      {[...Array(NODES)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute size-2 rounded-full bg-accent/70 shadow-[var(--glow-cyan)]"
          style={{
            left: `${(i * 73) % 100}%`,
            top: `${(i * 41) % 100}%`,
          }}
          animate={{
            y: [0, i % 2 === 0 ? 8 : -8, 0],
            x: [0, i % 3 === 0 ? -6 : 6, 0],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{ duration: 6 + (i % 5), repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Subtle grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12]"
        style={{
          background:
            "linear-gradient(to right, hsl(var(--foreground)/0.08) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--foreground)/0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
    </div>
  );
}
