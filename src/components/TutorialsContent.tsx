import { useLocale } from "@/lib/localeContext";
import { Play, Clock, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const categoryColors: Record<string, string> = {
  "Beginner": "bg-success/10 text-success border-success/30",
  "Intermediate": "bg-warning/10 text-warning border-warning/30",
  "Advanced": "bg-destructive/10 text-destructive border-destructive/30",
};

export function TutorialsContent() {
  const { tutorialsStrings } = useLocale();
  const { page, tutorials } = tutorialsStrings;

  return (
    <section className="py-16 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-6">
            <Play className="h-4 w-4 text-secondary" />
            <span className="text-sm font-medium text-secondary">Learn by Doing</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            {page.title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {page.subtitle}
          </p>
        </div>

        {/* Tutorials Grid */}
        <div className="max-w-4xl mx-auto space-y-6">
          {tutorials.map((tutorial) => (
            <div
              key={tutorial.id}
              className="gradient-border rounded-lg overflow-hidden"
            >
              <Accordion type="single" collapsible>
                <AccordionItem value={tutorial.id} className="border-none">
                  <AccordionTrigger className="px-6 py-5 hover:no-underline hover:bg-card/50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 text-left w-full">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-lg bg-cta flex items-center justify-center">
                          <Play className="h-5 w-5 text-cta-foreground" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className={categoryColors[tutorial.category]}>
                              {tutorial.category}
                            </Badge>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {tutorial.duration}
                            </span>
                          </div>
                          <h2 className="font-display text-lg font-semibold text-foreground">
                            {tutorial.title}
                          </h2>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground md:ml-auto md:max-w-xs">
                        {tutorial.description}
                      </p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="space-y-4 pt-2">
                      {tutorial.steps.map((step) => (
                        <div
                          key={step.step}
                          className="flex gap-4 p-4 rounded-lg bg-card/30 border border-border/50"
                        >
                          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                            {step.step}
                          </div>
                          <div>
                            <h3 className="font-display font-semibold text-foreground mb-1">
                              {step.title}
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {step.content}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
