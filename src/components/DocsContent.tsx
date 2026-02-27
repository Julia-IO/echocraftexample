import { useLocale } from "@/lib/localeContext";
import { Book, FileText, Mic2, Music, Users, Sparkles, Headphones, Share2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const sectionIcons: Record<string, React.ReactNode> = {
  "getting-started": <Book className="h-5 w-5" />,
  "creation-tools": <Music className="h-5 w-5" />,
  "recording": <Mic2 className="h-5 w-5" />,
  "instruments": <Headphones className="h-5 w-5" />,
  "mixing": <FileText className="h-5 w-5" />,
  "collaboration": <Users className="h-5 w-5" />,
  "ai-tools": <Sparkles className="h-5 w-5" />,
};

export function DocsContent() {
  const { docsStrings } = useLocale();
  const { page, sections } = docsStrings;

  return (
    <section className="py-16 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Book className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Knowledge Base</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            {page.title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {page.subtitle}
          </p>
        </div>

        {/* Documentation Sections */}
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {sections.map((section) => (
              <AccordionItem
                key={section.id}
                value={section.id}
                className="gradient-border rounded-xl overflow-hidden"
              >
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-card/50 transition-colors">
                  <div className="flex items-center gap-4 text-left">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      {sectionIcons[section.id] || <FileText className="h-5 w-5" />}
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-semibold text-foreground">
                        {section.title}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {section.description}
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-4 pt-2">
                    {section.articles.map((article) => (
                      <div
                        key={article.id}
                        className="p-4 rounded-lg bg-card/30 border border-border/50 hover:border-primary/30 transition-colors"
                      >
                        <h3 className="font-display font-semibold text-foreground mb-2">
                          {article.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {article.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
