import { useLocale } from "@/lib/localeContext";
import { Button } from "@/components/ui/button";
import { Play, Sparkles } from "lucide-react";

export function Hero() {
  const { strings } = useLocale();
  const { brand, hero } = strings;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 waveform-bg opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
            <Sparkles className="h-4 w-4" />
            <span>{brand.tagline}</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-foreground">{hero.headline.split(' ').slice(0, 2).join(' ')}</span>{' '}
            <span className="gradient-text">{hero.headline.split(' ').slice(2).join(' ')}</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-muted-foreground leading-relaxed">
            {hero.subheadline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="text-lg px-8 py-6 glow-primary">
              {hero.ctaPrimary}
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 group">
              <Play className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
              {hero.ctaSecondary}
            </Button>
          </div>

          {/* Visual Element - Stylized DAW Interface Preview */}
          <div className="relative mt-16 mx-auto max-w-5xl">
            <div className="gradient-border p-1 rounded-xl overflow-hidden">
              <div className="bg-card rounded-lg p-6 space-y-4">
                {/* Mock DAW Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-destructive/60" />
                    <div className="w-3 h-3 rounded-full bg-accent/80" />
                    <div className="w-3 h-3 rounded-full bg-primary/60" />
                  </div>
                  <div className="text-sm text-muted-foreground font-mono">ECHOCRAFT Studio</div>
                  <div className="w-16" />
                </div>
                
                {/* Mock Tracks */}
                <div className="space-y-2">
                {[
                    { name: 'Drums', color: 'bg-primary', bars: [85, 65, 90, 45, 80, 70, 95, 50] },
                    { name: 'Bass', color: 'bg-secondary', bars: [60, 80, 55, 85, 70, 90, 65, 75] },
                    { name: 'Synth Lead', color: 'bg-primary/70', bars: [40, 90, 70, 85, 55, 75, 80, 60] },
                    { name: 'Vocals', color: 'bg-secondary/70', bars: [0, 0, 75, 85, 90, 80, 70, 0] },
                  ].map((track, i) => (
                    <div key={track.name} className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                      <div className="w-24 text-xs text-muted-foreground truncate">{track.name}</div>
                      <div className="flex-1 flex items-center gap-1 h-8 bg-muted/30 rounded overflow-hidden">
                        {track.bars.map((height, j) => (
                          <div 
                            key={j} 
                            className={`flex-1 ${track.color} rounded-sm opacity-80 transition-all hover:opacity-100`}
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 blur-3xl -z-10 opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
}
