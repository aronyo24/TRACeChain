import { motion } from "framer-motion";
import HeroBackground from "@/components/HeroBackground";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <header id="hero" className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-b from-primary to-primary/90 text-primary-foreground shadow-[var(--shadow-elevated)]">
      <HeroBackground />
      <div className="container mx-auto px-6 py-24 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Building the Future of Trusted Academic Credential Verification
          </motion.h1>
          <motion.p
            className="mt-6 text-lg sm:text-xl text-primary-foreground/90"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            Blockchain + AI for secure, tamper-proof, and globally trusted credentials.
          </motion.p>

          <motion.div
            className="mt-10 flex items-center justify-center gap-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            <a href="#about">
              <Button variant="hero" size="lg">Learn More</Button>
            </a>
            <a href="#funding">
              <Button variant="outline" size="lg" className="backdrop-blur bg-primary/10 text-primary-foreground border-primary/30 hover:bg-primary/20">
                Support This Project
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </header>
  );
};
