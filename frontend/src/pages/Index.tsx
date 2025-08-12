import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { HowItWorks } from "@/sections/HowItWorks";
import { Funding } from "@/sections/Funding";
import { Timeline } from "@/sections/Timeline";
import { Benefits } from "@/sections/Benefits";
import { Contact } from "@/sections/Contact";
import { useEffect, useState } from "react";

const Index = () => {

  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    document.title = "TRACeChain by Technoheaven – Trusted Academic Credential Verification";
    // Close mobile nav on resize to desktop
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileNavOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Project",
    name: "TRACeChain",
    description: "Blockchain + AI for secure, tamper-proof, and globally trusted academic credentials.",
    founder: {
      "@type": "Organization",
      name: "Technoheaven",
    },
    url: "/",
    sameAs: [
      "https://www.linkedin.com/company/technoheaven/"
    ]
  };

  return (
    <main>
      {/* Simple sticky nav */}

      <div className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b">
        <div className="container mx-auto px-6 h-14 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 font-semibold text-foreground">
            <img src="/images/logo.svg" alt="TRACeChain Logo" className="h-9 w-15" />
          </a>
          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-2 text-sm">
            {[
              { href: '#about', label: 'About' },
              { href: '#how', label: 'How it works' },
              { href: '#funding', label: 'Funding' },
              { href: '#progress', label: 'Progress' },
              { href: '#benefits', label: 'Benefits' },
              { href: '#contact', label: 'Contact' },
            ].map(link => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1 rounded-md font-medium uppercase tracking-wide text-muted-foreground hover:text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>
          {/* Mobile hamburger icon */}
          <button
            className="md:hidden flex items-center justify-center p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Open navigation menu"
            onClick={() => setMobileNavOpen(v => !v)}
          >
            <svg className="h-7 w-7 text-foreground" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        {/* Mobile nav dropdown */}
        {mobileNavOpen && (
          <div className="md:hidden bg-background border-b px-6 pb-3 animate-fade-in-down">
            <nav className="flex flex-col gap-2 text-sm">
              {[
                { href: '#about', label: 'About' },
                { href: '#how', label: 'How it works' },
                { href: '#funding', label: 'Funding' },
                { href: '#progress', label: 'Progress' },
                { href: '#benefits', label: 'Benefits' },
                { href: '#contact', label: 'Contact' },
              ].map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2 rounded-md font-medium uppercase tracking-wide text-muted-foreground hover:text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150"
                  onClick={() => setMobileNavOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>

      <Hero />
      <About />
      <HowItWorks />
      <Funding />
      <Timeline />
      <Benefits />
      <Contact />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
};

export default Index;
