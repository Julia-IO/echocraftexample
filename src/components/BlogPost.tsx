import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User, Music, Mic2, Sliders, Users, Sparkles, Share2 } from "lucide-react";

interface BlogSection {
  type: string;
  content: string;
  level?: number;
}

interface BlogPostData {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  heroAlt: string;
  sections: BlogSection[];
  cta: {
    text: string;
    button: string;
  };
}

interface BlogPostProps {
  post: BlogPostData;
}

const sectionIcons: Record<string, React.ReactNode> = {
  "Creation Tools That Flow With Your Ideas": <Music className="h-6 w-6 text-primary" />,
  "Recording: Capture Every Performance": <Mic2 className="h-6 w-6 text-primary" />,
  "Instruments: A World of Sound at Your Fingertips": <Music className="h-6 w-6 text-primary" />,
  "Mixing & Mastering: Polish Your Sound": <Sliders className="h-6 w-6 text-primary" />,
  "Collaboration: Create Together, Anywhere": <Users className="h-6 w-6 text-primary" />,
  "AI Composition: Your Creative Co-Pilot": <Sparkles className="h-6 w-6 text-primary" />,
  "Distribution: Share Your Music With the World": <Share2 className="h-6 w-6 text-primary" />,
};

export function BlogPost({ post }: BlogPostProps) {
  return (
    <article className="gradient-border rounded-2xl overflow-hidden mb-8">
      {/* Hero Section */}
      <div className="relative h-64 md:h-80 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="relative z-10 text-center px-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center animate-pulse">
              <Music className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <p className="text-muted-foreground text-sm">{post.heroAlt}</p>
        </div>
        {/* Decorative waveform */}
        <div className="absolute bottom-0 left-0 right-0 h-12 flex items-end justify-center gap-1 px-8 opacity-30">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="bg-primary rounded-t"
              style={{
                width: '4px',
                height: `${Math.sin(i * 0.3) * 20 + 25}px`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
            {post.category}
          </Badge>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <User className="h-4 w-4" />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Calendar className="h-4 w-4" />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Clock className="h-4 w-4" />
            <span>{post.readTime}</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
          {post.title}
        </h1>

        {/* Excerpt */}
        <p className="text-lg text-muted-foreground mb-8 border-l-4 border-primary/50 pl-4 italic">
          {post.excerpt}
        </p>

        {/* Sections */}
        <div className="prose prose-invert max-w-none">
          {post.sections.map((section, index) => {
            if (section.type === 'intro') {
              return (
                <p key={index} className="text-lg text-foreground/90 leading-relaxed mb-8">
                  {section.content}
                </p>
              );
            }
            if (section.type === 'heading' && section.level === 2) {
              const icon = sectionIcons[section.content];
              return (
                <h2 key={index} className="flex items-center gap-3 font-display text-2xl font-bold text-foreground mt-10 mb-4">
                  {icon}
                  {section.content}
                </h2>
              );
            }
            if (section.type === 'paragraph') {
              return (
                <p key={index} className="text-muted-foreground leading-relaxed mb-4">
                  {section.content}
                </p>
              );
            }
            return null;
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 p-8 rounded-xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border border-primary/20 text-center">
          <p className="text-xl font-semibold text-foreground mb-4">
            {post.cta.text}
          </p>
          <Button size="lg" className="glow-primary">
            {post.cta.button}
          </Button>
        </div>
      </div>
    </article>
  );
}
