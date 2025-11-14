import { useState } from "react";
import { FileUpload } from "@/components/FileUpload";
import { ExtractedContent } from "@/components/ExtractedContent";
import { AnalysisSection } from "@/components/AnalysisSection";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import Tesseract from "tesseract.js";
import { extractText } from "unpdf";

const Index = () => {
  const [extractedText, setExtractedText] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [pageCount, setPageCount] = useState<number | undefined>();

  const handleFileSelect = async (file: File) => {
    setIsProcessing(true);
    setFileName(file.name);
    
    try {
      // For PDFs, use unpdf
      if (file.type === "application/pdf") {
        const arrayBuffer = await file.arrayBuffer();
        const data = await extractText(new Uint8Array(arrayBuffer));
        
        const fullText = Array.isArray(data.text) ? data.text.join("\n\n") : data.text;
        const pageCount = data.totalPages || 1;
        
        setExtractedText(fullText.trim());
        setPageCount(pageCount);
        toast.success(`Extracted text from ${pageCount} page(s)`);
        setIsProcessing(false);
      }
      // For images, use Tesseract.js OCR
      else if (file.type.startsWith("image/")) {
        toast.info("Processing image with OCR...");
        
        const result = await Tesseract.recognize(file, "eng", {
          logger: (m) => {
            if (m.status === "recognizing text") {
              console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`);
            }
          },
        });
        
        setExtractedText(result.data.text);
        setPageCount(undefined);
        toast.success("Text extracted from image");
        setIsProcessing(false);
      }
    } catch (error) {
      console.error("Error processing file:", error);
      toast.error("Failed to process file");
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setExtractedText("");
    setFileName("");
    setPageCount(undefined);
    toast.info("Ready for a new analysis");
  };

  

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-0">
                <img src="/analysis.png" alt="Analysis" className="w-8 h-8 object-contain" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  Social Media Analyzer
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Extract text and optimize your content for maximum engagement
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3" />
          </div>

          {/* mobile menu removed per request */}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {!extractedText ? (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-3">
                Analyze Your Social Media Content
              </h2>
              <p className="text-lg text-muted-foreground">
                Upload a PDF or image to extract text and receive AI-powered engagement suggestions
              </p>
            </div>
            <FileUpload onFileSelect={handleFileSelect} isProcessing={isProcessing} />
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold">1</span>
                </div>
                <h3 className="font-semibold mb-1">Upload</h3>
                <p className="text-sm text-muted-foreground">
                  Drop your PDF or image file
                </p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold">2</span>
                </div>
                <h3 className="font-semibold mb-1">Extract</h3>
                <p className="text-sm text-muted-foreground">
                  AI extracts text with OCR
                </p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold">3</span>
                </div>
                <h3 className="font-semibold mb-1">Analyze</h3>
                <p className="text-sm text-muted-foreground">
                  Get engagement suggestions
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <ExtractedContent 
              text={extractedText} 
              fileName={fileName}
              pageCount={pageCount}
            />
            <AnalysisSection text={extractedText} />
          </div>
        )}
      </main>

      {/* Floating New Analysis button (bottom-right) */}
      {extractedText && (
        <div className="fixed right-4 bottom-6 sm:bottom-8 sm:right-8 z-50">
          <Button
            onClick={handleReset}
            className="rounded-full px-4 py-3 shadow-lg flex items-center gap-2"
            variant="default"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">New Analysis</span>
          </Button>
        </div>
      )}
    </div>
  );
};

export default Index;
