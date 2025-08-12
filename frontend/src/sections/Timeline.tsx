import { motion } from "framer-motion";
import { Flag, Rocket, Building2, Globe2 } from "lucide-react";

const Milestone = ({ icon: Icon, title, desc, index }: { icon: any; title: string; desc: string; index: number }) => (
  <motion.div
    className="relative flex items-start gap-4"
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.4, delay: index * 0.07 }}
  >
    <div className="mt-1 grid place-items-center rounded-full bg-accent/10 p-2">
      <Icon className="size-5 text-accent" />
    </div>
    <div>
      <h4 className="font-semibold text-foreground">{title}</h4>
      <p className="text-muted-foreground">{desc}</p>
    </div>
  </motion.div>
);

export const Timeline = () => {
  return (
    <section id="progress" className="container mx-auto px-6 py-20">
      <div className="mx-auto max-w-3xl text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-semibold text-foreground">Pilot phase & progress</h2>
      </div>

      <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        <Milestone index={0} icon={Flag} title="Idea" desc="Research, discovery and stakeholder interviews." />
        <Milestone index={1} icon={Rocket} title="Prototype" desc="MVP with credential issuance and verification." />
        <Milestone index={2} icon={Building2} title="Pilot" desc="Partner institutions onboard and test flows." />
        <Milestone index={3} icon={Globe2} title="Global launch" desc="Scale to multi-region deployment and partnerships." />
      </div>
    </section>
  );
};
