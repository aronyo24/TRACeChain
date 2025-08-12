import { motion } from "framer-motion";
import { GraduationCap, ShieldCheck } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="container mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="order-2 md:order-1"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold text-foreground">About TRACeChain</h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Led by Technoheaven, TRACeChain is a secure, scalable platform that issues verifiable academic credentials on-chain and leverages AI to match graduates with real job requirements.
          </p>
          <p className="mt-4 text-foreground font-medium">Eliminating fraud, speeding up verification, and empowering global talent.</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 text-foreground px-4 py-2">
              <ShieldCheck className="size-4 text-accent" /> Tamper-proof
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 text-foreground px-4 py-2">
              <ShieldCheck className="size-4 text-accent" /> Privacy-first
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 text-foreground px-4 py-2">
              <ShieldCheck className="size-4 text-accent" /> Globally portable
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="order-1 md:order-2 relative"
        >
          <div className="relative rounded-xl bg-gradient-to-br from-background to-card p-8 shadow-[var(--shadow-elevated)] border">
            <div className="absolute -top-6 -left-6 size-16 rounded-full bg-accent/20 blur-2xl" />
            <GraduationCap aria-hidden className="size-16 text-accent" />
            <p className="mt-4 text-muted-foreground">
              Animated illustration: a graduation cap connecting to blockchain nodes, representing trust at issuance.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
