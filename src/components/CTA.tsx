import { useLocale } from "@/lib/localeContext";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  const { strings } = useLocale();
  const { cta } = strings;

  return (
    <section id="download" className="market-section py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-muted/30" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="gradient-text">{cta.headline}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {cta.subheadline}
          </p>
          <Button size="lg" className="text-lg px-8 py-6 glow-primary group">
            {cta.button}
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}
