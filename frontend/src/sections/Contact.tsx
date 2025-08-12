import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Contact = () => {
  const email = "info@technoheaven.org";
  const subject = "TRACeChain funding and partnership";
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast("Email copied to clipboard");
    } catch {
      toast("Copy failed. Please use the email button.");
    }
  };

  return (
    <section id="contact" className="container mx-auto px-6 py-20">
      <div className="mx-auto max-w-3xl text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-semibold text-foreground">Contact Technoheaven</h2>
        <p className="mt-3 text-muted-foreground">Funders, partners, and institutions—connect with Technoheaven to scale TRACeChain globally.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <article className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-foreground">Quick contact</h3>
          <p className="mt-2 text-muted-foreground">No forms. One click to reach us.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild variant="hero" aria-label="Email Technoheaven">
              <a href={mailto}>Email Technoheaven</a>
            </Button>
            
            <Button asChild variant="secondary" aria-label="Open Technoheaven LinkedIn">
              <a href="https://www.linkedin.com/company/technoheaven/" target="_blank" rel="noreferrer">LinkedIn</a>
            </Button>
          </div>
         
        </article>

        <aside className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-foreground">Prefer email or LinkedIn?</h3>
          <p className="mt-2 text-muted-foreground">Reach us directly and we’ll respond within 48 hours.</p>
          <ul className="mt-4 space-y-2 text-foreground">
            <li>
              Email: <a className="text-accent underline underline-offset-4" href={`mailto:${email}`}>{email}</a>
            </li>
            <li>
              LinkedIn: <a className="text-accent underline underline-offset-4" href="https://www.linkedin.com/company/technoheaven/" target="_blank" rel="noreferrer">Technoheaven</a>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
};
