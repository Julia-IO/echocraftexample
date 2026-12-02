import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TutorialsContent } from "@/components/TutorialsContent";

const Tutorials = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <TutorialsContent />
      </main>
      <Footer />
    </div>
  );
};

export default Tutorials;
