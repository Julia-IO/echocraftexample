import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TutorialsContent } from "@/components/TutorialsContent";
import { TutorialsDownload } from "@/components/TutorialsDownload";

const Tutorials = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <TutorialsContent />
        <TutorialsDownload />
      </main>
      <Footer />
    </div>
  );
};

export default Tutorials;
