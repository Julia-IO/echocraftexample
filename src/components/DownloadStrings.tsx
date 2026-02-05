import { strings, generateStringsHTML } from "@/lib/strings";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";

export function DownloadStrings() {
  const { download } = strings;

  const handleDownload = () => {
    const htmlContent = generateStringsHTML();
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'echocraft-strings-en.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="download" className="py-16 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="gradient-border p-8 rounded-xl">
            <div className="flex items-center justify-center gap-3 mb-4">
              <FileText className="h-8 w-8 text-primary" />
              <h3 className="font-display text-2xl font-bold text-foreground">
                {download.modalTitle}
              </h3>
            </div>
            <p className="text-muted-foreground mb-6">
              {download.modalDescription}
            </p>
            <Button size="lg" onClick={handleDownload} className="glow-primary">
              <Download className="mr-2 h-5 w-5" />
              {download.downloadButton}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
