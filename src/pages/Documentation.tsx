import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DocsContent } from "@/components/DocsContent";
import { DocsDownload } from "@/components/DocsDownload";

const Documentation = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <DocsContent />
        <DocsDownload />
      </main>
      <Footer />
    </div>
  );
};

export default Documentation;
