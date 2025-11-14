import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ExtractedContentProps {
  text: string;
  fileName: string;
  pageCount?: number;
}

export const ExtractedContent = ({ text, fileName, pageCount }: ExtractedContentProps) => {
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const charCount = text.length;

  return (
    <Card className="shadow-lg">
      <CardHeader className="py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-primary rounded-full">
              <FileText className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-lg leading-tight">Extracted Content</CardTitle>
              <CardDescription className="mt-1 text-sm text-muted-foreground max-w-[220px] break-words">
                {fileName}
              </CardDescription>
            </div>
          </div>

          {/* counts removed: pages/words/chars badges */}
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] w-full rounded-md border bg-muted/30 p-3">
          <pre className="text-sm whitespace-pre-wrap font-mono leading-relaxed">{text}</pre>
        </ScrollArea>

        {/* Counts row: pages, words, chars */}
        <div className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
          {pageCount !== undefined && (
            <div className="inline-flex items-center gap-2 rounded-md bg-muted/30 px-3 py-1">
              <span className="font-semibold">{pageCount}</span>
              <span className="text-xs">{pageCount === 1 ? "page" : "pages"}</span>
            </div>
          )}
          <div className="inline-flex items-center gap-2 rounded-md bg-muted/30 px-3 py-1">
            <span className="font-semibold">{wordCount}</span>
            <span className="text-xs">words</span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-md bg-muted/30 px-3 py-1">
            <span className="font-semibold">{charCount}</span>
            <span className="text-xs">chars</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
