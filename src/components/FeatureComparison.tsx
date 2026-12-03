import { useLocale } from "@/lib/localeContext";
import { Check, X } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function FeatureComparison() {
  const { strings } = useLocale();
  const { features } = strings;
  const { comparison } = features;

  return (
    <section className="market-section py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            {comparison.title}
          </h2>
        </div>

        {/* Comparison Table */}
        <div className="max-w-6xl mx-auto overflow-x-auto">
          <div className="gradient-border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30 hover:bg-muted/30">
                  <TableHead className="w-48 font-display text-foreground">{comparison.headers.feature}</TableHead>
                  <TableHead className="text-center text-xs font-medium text-muted-foreground">{comparison.headers.crStarter}</TableHead>
                  <TableHead className="text-center text-xs font-medium text-muted-foreground">{comparison.headers.crPro}</TableHead>
                  <TableHead className="text-center text-xs font-medium text-muted-foreground">{comparison.headers.crMax}</TableHead>
                  <TableHead className="text-center text-xs font-medium text-muted-foreground border-l border-border">{comparison.headers.stStarter}</TableHead>
                  <TableHead className="text-center text-xs font-medium text-muted-foreground">{comparison.headers.stPro}</TableHead>
                  <TableHead className="text-center text-xs font-medium text-muted-foreground">{comparison.headers.stMax}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparison.rows.map((row, index) => (
                  <TableRow key={index} className="hover:bg-muted/10">
                    <TableCell className="font-medium text-foreground">{row.feature}</TableCell>
                    <TableCell className="text-center">
                      {row.crStarter ? (
                        <Check className="h-5 w-5 text-primary mx-auto" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground/40 mx-auto" />
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {row.crPro ? (
                        <Check className="h-5 w-5 text-primary mx-auto" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground/40 mx-auto" />
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {row.crMax ? (
                        <Check className="h-5 w-5 text-primary mx-auto" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground/40 mx-auto" />
                      )}
                    </TableCell>
                    <TableCell className="text-center border-l border-border">
                      {row.stStarter ? (
                        <Check className="h-5 w-5 text-primary mx-auto" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground/40 mx-auto" />
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {row.stPro ? (
                        <Check className="h-5 w-5 text-primary mx-auto" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground/40 mx-auto" />
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {row.stMax ? (
                        <Check className="h-5 w-5 text-primary mx-auto" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground/40 mx-auto" />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </section>
  );
}
