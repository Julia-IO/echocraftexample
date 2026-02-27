import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BlogPost } from "@/components/BlogPost";
import { BlogDownload } from "@/components/BlogDownload";
import { useLocale } from "@/lib/localeContext";

const Blog = () => {
  const { strings, blogStrings } = useLocale();
  const { page, posts } = blogStrings;

  return (
    <div className="min-h-screen bg-background">
      <title>{page.title} - {strings.brand.name}</title>
      
      <Header />
      <main className="pt-24 pb-16">
        {/* Page Header */}
        <section className="container mx-auto px-4 mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              {page.title}
            </h1>
            <p className="text-xl text-muted-foreground">
              {page.subtitle}
            </p>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {posts.map((post) => (
              <BlogPost key={post.id} post={post} />
            ))}
          </div>
        </section>

        {/* Download Section */}
        <BlogDownload />
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
