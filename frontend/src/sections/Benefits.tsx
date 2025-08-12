import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { University, Briefcase, Users } from "lucide-react";

const BenefitCard = ({ icon: Icon, title, desc, index }: { icon: any; title: string; desc: string; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.4, delay: index * 0.06 }}
  >
    <Card className="h-full hover:shadow-md hover:translate-y-[-2px] transition-all">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="grid place-items-center rounded-md bg-accent/10 p-2">
            <Icon className="size-5 text-accent" />
          </div>
          <CardTitle className="text-foreground">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{desc}</p>
      </CardContent>
    </Card>
  </motion.div>
);

export const Benefits = () => {
  return (
    <section id="benefits" className="container mx-auto px-6 py-20">
      <div className="mx-auto max-w-3xl text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-semibold text-foreground">Benefits & impact</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <BenefitCard index={0} icon={University} title="Universities" desc="Instant verification reduces admin burden and builds institutional trust." />
        <BenefitCard index={1} icon={Briefcase} title="Employers" desc="Verified skills let you hire faster with confidence, globally." />
        <BenefitCard index={2} icon={Users} title="Students" desc="Portable, tamper-proof credentials unlock more opportunities." />
      </div>
    </section>
  );
};
