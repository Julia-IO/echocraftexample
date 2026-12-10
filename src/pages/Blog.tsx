import { Link } from "react-router-dom";
import { Calendar, Clock } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { useLocale } from "@/lib/localeContext";
import { getBlogPosts } from "@/lib/blogLoader";

const Blog = () => {
  const { strings, blogStrings, locale } = useLocale();
  const { page, labels } = blogStrings;
  const posts = getBlogPosts(locale);

  return (
    <div className="min-h-screen bg-background">
      <title>{page.title} - {strings.brand.name}</title>
      <Header />
      <main className="pt-24 pb-16">
        <section className="container mx-auto px-4 mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">{page.title}</h1>
            <p className="text-xl text-muted-foreground">{page.subtitle}</p>
          </div>
        </section>
        <section className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group flex flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary"
              >
                <Badge variant="secondary" className="self-start mb-4">{post.category}</Badge>
                <h2 className="font-display text-2xl font-bold text-foreground mb-3 leading-tight group-hover:text-primary">{post.title}</h2>
                <p className="text-muted-foreground mb-6 flex-1">{post.excerpt}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2"><Calendar className="h-4 w-4" />{post.date}</span>
                  <span className="flex items-center gap-2"><Clock className="h-4 w-4" />{post.readTime}</span>
                  <span className="ml-auto font-medium text-primary">{labels.readMore} →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
