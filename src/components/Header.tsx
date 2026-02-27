import { useLocale } from "@/lib/localeContext";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { strings, locale, setLocale, hasSpanishTranslation } = useLocale();
  const { brand, navigation } = strings;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="font-display font-bold text-primary-foreground text-sm">E</span>
            </div>
            <span className="font-display font-bold text-xl text-foreground">{brand.name}</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="/#features" className="text-muted-foreground hover:text-foreground transition-colors">
              {navigation.features}
            </a>
            <a href="/#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
              {navigation.pricing}
            </a>
            <a href="/#download" className="text-muted-foreground hover:text-foreground transition-colors">
              {navigation.download}
            </a>
          </nav>

          {/* Desktop CTA + Language Switcher */}
          <div className="hidden md:flex items-center gap-4">
            {hasSpanishTranslation && (
              <div className="flex items-center gap-1 text-sm">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <button
                  onClick={() => setLocale('en')}
                  className={`px-1.5 py-0.5 rounded transition-colors ${locale === 'en' ? 'text-foreground font-semibold' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  EN
                </button>
                <span className="text-muted-foreground">/</span>
                <button
                  onClick={() => setLocale('es')}
                  className={`px-1.5 py-0.5 rounded transition-colors ${locale === 'es' ? 'text-foreground font-semibold' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  ES
                </button>
              </div>
            )}
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              {navigation.signIn}
            </Button>
            <Button variant="default">
              {navigation.getStarted}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <a href="/#features" className="text-muted-foreground hover:text-foreground transition-colors">
                {navigation.features}
              </a>
              <a href="/#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                {navigation.pricing}
              </a>
              <a href="/#download" className="text-muted-foreground hover:text-foreground transition-colors">
                {navigation.download}
              </a>
              {hasSpanishTranslation && (
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <button
                    onClick={() => setLocale('en')}
                    className={locale === 'en' ? 'text-foreground font-semibold' : 'text-muted-foreground'}
                  >
                    EN
                  </button>
                  <span className="text-muted-foreground">/</span>
                  <button
                    onClick={() => setLocale('es')}
                    className={locale === 'es' ? 'text-foreground font-semibold' : 'text-muted-foreground'}
                  >
                    ES
                  </button>
                </div>
              )}
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <Button variant="ghost" className="justify-start text-muted-foreground">
                  {navigation.signIn}
                </Button>
                <Button variant="default">
                  {navigation.getStarted}
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
