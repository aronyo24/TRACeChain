import { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";
import { Button } from "@/components/ui/button";

export const Funding = () => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, 100000, {
      duration: 2,
      ease: "easeOut",
      onUpdate(v) {
        setValue(Math.round(v));
      },
    });
    return () => controls.stop();
  }, []);

  return (
    <section id="funding" className="container mx-auto px-6 py-20">
      <div className="rounded-2xl bg-gradient-to-br from-primary/5 to-accent/10 p-8 border">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-foreground">We’re looking for visionary funders to join us</h2>
          <p className="mt-4 text-muted-foreground">
            Back TRACeChain by Technoheaven to accelerate secure credentialing, expand university partnerships, and bring trusted talent to the global stage.
          </p>

          <motion.div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl bg-card p-6 border shadow-sm">
              <div className="text-sm text-muted-foreground">Funding Goal</div>
              <div className="mt-1 text-3xl font-bold text-foreground">£{value.toLocaleString()}</div>
            </div>
            <div className="rounded-xl bg-card p-6 border shadow-sm">
              <div className="text-sm text-muted-foreground">Duration</div>
              <div className="mt-1 text-3xl font-bold text-foreground">2 Years</div>
            </div>
          </motion.div>
          <div className="mt-6">
            <Button asChild variant="hero" className="hover-scale">
              <a href="#contact" aria-label="Support TRACeChain via email">Support this project</a>
            </Button>
            <p className="mt-3 text-sm text-muted-foreground">
              Prefer email? <a className="text-accent underline underline-offset-4" href="mailto:info@technoheaven.org">info@technoheaven.org</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
