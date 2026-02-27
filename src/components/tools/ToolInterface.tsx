import React, { useState, useCallback } from 'react';
import { useDropzone, Accept } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, File, X, Download, Loader2, CheckCircle2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import confetti from 'canvas-confetti';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ToolInterfaceProps {
  title: string;
  description: string;
  onProcess: (files: File[]) => Promise<Uint8Array | Uint8Array[]>;
  accept?: Accept;
  multiple?: boolean;
  buttonText?: string;
}

export const ToolInterface: React.FC<ToolInterfaceProps> = ({
  title,
  description,
  onProcess,
  accept = { 'application/pdf': ['.pdf'] },
  multiple = true,
  buttonText = 'Process PDF'
}) => {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<Uint8Array | Uint8Array[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(prev => multiple ? [...prev, ...acceptedFiles] : acceptedFiles);
    setError(null);
    setResult(null);
  }, [multiple]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple
  } as any);

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleProcess = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setError(null);
    try {
      const processed = await onProcess(files);
      setResult(processed);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ef4444', '#f87171', '#dc2626']
      });
    } catch (err) {
      setError('An error occurred while processing your file. Please try again.');
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadResult = () => {
    if (!result) return;
    
    const download = (data: Uint8Array, name: string) => {
      const blob = new Blob([data], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };

    if (Array.isArray(result)) {
      result.forEach((data, i) => download(data, `processed_part_${i + 1}.pdf`));
    } else {
      download(result, `processed_${title.toLowerCase().replace(/\s+/g, '_')}.pdf`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-zinc-900 mb-4">{title}</h1>
        <p className="text-lg text-zinc-600">{description}</p>
      </div>

      <div className="bg-white rounded-3xl border border-zinc-200 p-8 shadow-sm">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div
                {...getRootProps()}
                className={cn(
                  "border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer",
                  isDragActive ? "border-red-500 bg-red-50" : "border-zinc-200 hover:border-zinc-300 bg-zinc-50"
                )}
              >
                <input {...getInputProps()} />
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4">
                    <Upload className={cn("w-8 h-8", isDragActive ? "text-red-500" : "text-zinc-400")} />
                  </div>
                  <p className="text-lg font-medium text-zinc-900">
                    {isDragActive ? "Drop files here" : "Select PDF files"}
                  </p>
                  <p className="text-sm text-zinc-500 mt-1">or drag and drop them here</p>
                </div>
              </div>

              {files.length > 0 && (
                <div className="mt-8 space-y-3">
                  {files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl border border-zinc-100">
                      <div className="flex items-center gap-3">
                        <File className="w-5 h-5 text-red-500" />
                        <div>
                          <p className="text-sm font-medium text-zinc-900 truncate max-w-[200px] md:max-w-md">
                            {file.name}
                          </p>
                          <p className="text-xs text-zinc-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="p-1 hover:bg-zinc-200 rounded-full transition-colors"
                      >
                        <X className="w-4 h-4 text-zinc-500" />
                      </button>
                    </div>
                  ))}

                  <button
                    onClick={handleProcess}
                    disabled={isProcessing}
                    className="w-full mt-6 bg-red-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-600/20"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      buttonText
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 mb-2">Success!</h2>
              <p className="text-zinc-600 mb-8">Your PDF has been processed and is ready for download.</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={downloadResult}
                  className="bg-zinc-900 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all"
                >
                  <Download className="w-5 h-5" />
                  Download PDF
                </button>
                <button
                  onClick={() => {
                    setResult(null);
                    setFiles([]);
                  }}
                  className="bg-white border border-zinc-200 text-zinc-600 px-8 py-4 rounded-xl font-bold hover:bg-zinc-50 transition-all"
                >
                  Start Over
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm flex items-center gap-2">
            <X className="w-4 h-4" />
            {error}
          </div>
        )}
      </div>
    </div>
  );
};
