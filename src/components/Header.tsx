import { useLocale } from "@/lib/localeContext";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { strings, locale, setLocale, availableLocales } = useLocale();
  const { brand, navigation } = strings;

  const allLocales = ['en', ...availableLocales.filter(l => l !== 'en')];
  const showSwitcher = availableLocales.length > 0;
  const useDropdown = true; // always a dropdown so any number of repo locales fits

  const LocaleSwitcherInline = () => (
    <div className="flex items-center gap-1 text-sm">
      <Globe className="h-4 w-4 text-muted-foreground" />
      {allLocales.map((loc, i) => (
        <span key={loc} className="flex items-center">
          {i > 0 && <span className="text-muted-foreground mx-0.5">/</span>}
          <button
            onClick={() => setLocale(loc)}
            className={`px-1.5 py-0.5 rounded transition-colors ${locale === loc ? 'text-foreground font-semibold' : 'text-muted-foreground hover:text-foreground'}`}
          >
            {loc.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );

  const LocaleSwitcherDropdown = () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1 text-sm">
          <Globe className="h-4 w-4" />
          {locale.toUpperCase()}
          <ChevronDown className="h-3 w-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {allLocales.map(loc => (
          <DropdownMenuItem
            key={loc}
            onClick={() => setLocale(loc)}
            className={locale === loc ? 'font-semibold' : ''}
          >
            {loc.toUpperCase()}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="font-display font-bold text-primary-foreground text-sm">E</span>
            </div>
            <span className="font-display font-bold text-xl text-foreground">{brand.name}</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="/#features" className="text-muted-foreground hover:text-foreground transition-colors">{navigation.features}</a>
            <a href="/#pricing" className="text-muted-foreground hover:text-foreground transition-colors">{navigation.pricing}</a>
            <a href="/#download" className="text-muted-foreground hover:text-foreground transition-colors">{navigation.download}</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {showSwitcher && (useDropdown ? <LocaleSwitcherDropdown /> : <LocaleSwitcherInline />)}
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">{navigation.signIn}</Button>
            <Button variant="default">{navigation.getStarted}</Button>
          </div>

          <button className="md:hidden p-2 text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <a href="/#features" className="text-muted-foreground hover:text-foreground transition-colors">{navigation.features}</a>
              <a href="/#pricing" className="text-muted-foreground hover:text-foreground transition-colors">{navigation.pricing}</a>
              <a href="/#download" className="text-muted-foreground hover:text-foreground transition-colors">{navigation.download}</a>
              {showSwitcher && (useDropdown ? <LocaleSwitcherDropdown /> : <LocaleSwitcherInline />)}
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <Button variant="ghost" className="justify-start text-muted-foreground">{navigation.signIn}</Button>
                <Button variant="default">{navigation.getStarted}</Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
