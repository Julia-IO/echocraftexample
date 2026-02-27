import { generateStringsHTML } from "@/lib/strings";
import { useLocale } from "@/lib/localeContext";
import { Button } from "@/components/ui/button";
import { Download, Upload, FileText, Trash2 } from "lucide-react";
import { useRef } from "react";
import { useToast } from "@/hooks/use-toast";

export function DownloadStrings() {
  const { strings, uploadTranslation, clearTranslation, hasTranslation } = useLocale();
  const { download } = strings;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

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

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const count = await uploadTranslation(file, 'strings');
    toast({ title: "Translation uploaded", description: `Imported ${count} string groups.` });
    e.target.value = '';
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
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" onClick={handleDownload} className="glow-primary">
                <Download className="mr-2 h-5 w-5" />
                {download.downloadButton}
              </Button>
              <Button size="lg" variant="outline" onClick={() => fileInputRef.current?.click()}>
                <Upload className="mr-2 h-5 w-5" />
                Upload Translation
              </Button>
              {hasTranslation('strings') && (
                <Button size="lg" variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => { clearTranslation('strings'); toast({ title: "Translation cleared", description: "Main strings translation has been reset to English." }); }}>
                  <Trash2 className="mr-2 h-5 w-5" />
                  Clear Translation
                </Button>
              )}
              <input ref={fileInputRef} type="file" accept=".html" onChange={handleUpload} className="hidden" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
