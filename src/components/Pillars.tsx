import { useLocale } from "@/lib/localeContext";
import { 
  Music, 
  Mic2, 
  Piano, 
  Sliders, 
  Users, 
  GraduationCap, 
  Share2, 
  Wand2 
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  creation: Music,
  recording: Mic2,
  instruments: Piano,
  mixing: Sliders,
  collaboration: Users,
  learning: GraduationCap,
  distribution: Share2,
  ai: Wand2,
};

export function Pillars() {
  const { strings } = useLocale();
  const { pillars } = strings;

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">{pillars.sectionTitle}</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            {pillars.sectionSubtitle}
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.items.map((pillar, index) => {
            const Icon = iconMap[pillar.id] || Music;
            return (
              <div
                key={pillar.id}
                className="group relative p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>

                {/* Hover gradient */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
