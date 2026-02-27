import { generateTutorialsHTML } from "@/lib/tutorialsStrings";
import { useLocale } from "@/lib/localeContext";
import { Button } from "@/components/ui/button";
import { Download, Upload, FileCode, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";

export function TutorialsDownload() {
  const { tutorialsStrings, uploadTranslation, clearTranslation, getLocalesForType } = useLocale();
  const { download } = tutorialsStrings;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const [targetLocale, setTargetLocale] = useState("es");
  const uploadedLocales = getLocalesForType('tutorials');

  const handleDownload = () => {
    const htmlContent = generateTutorialsHTML();
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'echocraft-tutorials-strings-en.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const locale = targetLocale.trim().toLowerCase();
    if (!locale) { toast({ title: "Error", description: "Please enter a locale code.", variant: "destructive" }); return; }
    const count = await uploadTranslation(file, 'tutorials', locale);
    toast({ title: "Translation uploaded", description: `Imported ${count} string groups for "${locale.toUpperCase()}".` });
    e.target.value = '';
  };

  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="gradient-border p-8 rounded-xl">
            <div className="flex items-center justify-center gap-3 mb-4">
              <FileCode className="h-8 w-8 text-secondary" />
              <h3 className="font-display text-2xl font-bold text-foreground">{download.modalTitle}</h3>
            </div>
            <p className="text-muted-foreground mb-6">{download.modalDescription}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" onClick={handleDownload} className="glow-primary">
                <Download className="mr-2 h-5 w-5" />
                {download.buttonText}
              </Button>
              <div className="flex items-center gap-2">
                <Input
                  value={targetLocale}
                  onChange={e => setTargetLocale(e.target.value)}
                  placeholder="es"
                  className="w-20 text-center uppercase"
                  maxLength={5}
                />
                <Button size="lg" variant="outline" onClick={() => fileInputRef.current?.click()}>
                  <Upload className="mr-2 h-5 w-5" />
                  Upload Translation
                </Button>
              </div>
              <input ref={fileInputRef} type="file" accept=".html" onChange={handleUpload} className="hidden" />
            </div>
            {uploadedLocales.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                {uploadedLocales.map(loc => (
                  <Button key={loc} size="sm" variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => { clearTranslation('tutorials', loc); toast({ title: "Translation cleared", description: `Tutorials translation for "${loc.toUpperCase()}" has been reset.` }); }}>
                    <Trash2 className="mr-1 h-4 w-4" />
                    Clear {loc.toUpperCase()}
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
