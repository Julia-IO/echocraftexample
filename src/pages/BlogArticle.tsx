import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BlogPost } from "@/components/BlogPost";
import { useLocale } from "@/lib/localeContext";
import { getBlogPost } from "@/lib/blogLoader";

const BlogArticle = () => {
  const { slug = "" } = useParams();
  const { strings, blogStrings, locale } = useLocale();
  const post = getBlogPost(slug, locale);

  return (
    <div className="min-h-screen bg-background">
      <title>{`${post?.title ?? blogStrings.page.title} - ${strings.brand.name}`}</title>
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
              <ArrowLeft className="h-4 w-4" />{blogStrings.labels.backToBlog}
            </Link>
            {post ? <BlogPost post={post} /> : <p className="text-muted-foreground py-16 text-center">{blogStrings.labels.notFound}</p>}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BlogArticle;
