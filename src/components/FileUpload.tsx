import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, File, Image, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isProcessing?: boolean;
}

export const FileUpload = ({ onFileSelect, isProcessing = false }: FileUploadProps) => {
  const [isDragActive, setIsDragActive] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        const fileType = file.type;
        
        if (fileType === "application/pdf" || fileType.startsWith("image/")) {
          onFileSelect(file);
          toast.success(`File "${file.name}" uploaded successfully`);
        } else {
          toast.error("Please upload a PDF or image file");
        }
      }
      setIsDragActive(false);
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"],
    },
    maxFiles: 1,
    disabled: isProcessing,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
  });

  return (
    <Card
      {...getRootProps()}
      className={cn(
        "border-2 border-dashed cursor-pointer transition-all duration-300",
        "hover:border-primary hover:shadow-md",
        isDragActive && "border-primary bg-primary/5 shadow-md scale-[1.02]",
        isProcessing && "opacity-50 cursor-not-allowed"
      )}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center justify-center p-12 text-center">
        {isProcessing ? (
          <>
            <Loader2 className="w-16 h-16 text-primary mb-4 animate-spin" />
            <h3 className="text-lg font-semibold mb-2">Processing your file...</h3>
            <p className="text-sm text-muted-foreground">This may take a moment</p>
          </>
        ) : (
          <>
            <div className="mb-4 flex gap-3">
              <div className="p-3 bg-gradient-primary rounded-full">
                <Upload className="w-8 h-8 text-primary-foreground" />
              </div>
              <div className="p-3 bg-gradient-accent rounded-full">
                <File className="w-8 h-8 text-accent-foreground" />
              </div>
              <div className="p-3 bg-secondary rounded-full">
                <Image className="w-8 h-8 text-secondary-foreground" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">
              {isDragActive ? "Drop your file here" : "Upload your content"}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Drag & drop or click to browse
            </p>
            <p className="text-xs text-muted-foreground">
              Supported formats: PDF, PNG, JPG, JPEG, GIF, WEBP
            </p>
          </>
        )}
      </div>
    </Card>
  );
};
