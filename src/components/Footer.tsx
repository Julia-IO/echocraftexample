import { useLocale } from "@/lib/localeContext";
import { Link } from "react-router-dom";

export function Footer() {
  const { strings } = useLocale();
  const { brand, footer } = strings;

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="font-display font-bold text-primary-foreground text-sm">E</span>
              </div>
              <span className="font-display font-bold text-xl text-foreground">{brand.name}</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              {footer.description}
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">{footer.sections.product.title}</h4>
            <ul className="space-y-2">
              {footer.sections.product.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">{footer.sections.resources.title}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {footer.sections.resources.documentation}
                </Link>
              </li>
              <li>
                <Link to="/tutorials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {footer.sections.resources.tutorials}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {footer.sections.resources.blog}
                </Link>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {footer.sections.resources.community}
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">{footer.sections.company.title}</h4>
            <ul className="space-y-2">
              {footer.sections.company.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">{footer.sections.legal.title}</h4>
            <ul className="space-y-2">
              {footer.sections.legal.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              {footer.copyright}
            </p>
          </div>
          <p className="text-xs text-muted-foreground/60 mt-4 max-w-4xl">
            {footer.marketNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
