import { motion } from "framer-motion";
import { GraduationCap, Share2, BrainCircuit } from "lucide-react";

const Step = ({ icon: Icon, title, desc, index }: { icon: any; title: string; desc: string; index: number }) => (
  <motion.div
    className="rounded-xl border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.4, delay: 0.05 * index }}
  >
    <div className="flex items-center gap-3">
      <div className="flex size-10 items-center justify-center rounded-md bg-accent/10">
        <Icon className="size-5 text-accent" />
      </div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
    </div>
    <p className="mt-3 text-muted-foreground">{desc}</p>
  </motion.div>
);

export const HowItWorks = () => {
  return (
    <section id="how" className="container mx-auto px-6 py-20">
      <div className="mx-auto max-w-3xl text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-semibold text-foreground">How it works</h2>
        <p className="mt-3 text-muted-foreground">A trusted pipeline from issuance to opportunity.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <Step index={0} icon={GraduationCap} title="Universities issue credentials" desc="Institutions mint verifiable credentials to the blockchain at graduation." />
        <Step index={1} icon={Share2} title="Secure APIs distribute them" desc="Students share proof with employers via privacy-preserving links and APIs." />
        <Step index={2} icon={BrainCircuit} title="AI matches to roles" desc="Our AI engine aligns verified skills to job requirements on the fly." />
      </div>
    </section>
  );
};
