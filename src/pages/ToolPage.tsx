import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { PDF_TOOLS } from '../data/tools';
import { ToolInterface } from '../components/tools/ToolInterface';
import { 
  mergePDFs, 
  splitPDF, 
  rotatePDF, 
  imagesToPDF, 
  removePages, 
  extractPages 
} from '../lib/pdf';

export const ToolPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const tool = PDF_TOOLS.find(t => t.id === id);

  if (!tool) {
    return <Navigate to="/" />;
  }

  const handleProcess = async (files: File[]) => {
    switch (tool.id) {
      case 'merge-pdf':
        return await mergePDFs(files);
      case 'split-pdf':
        return await splitPDF(files[0]);
      case 'rotate-pdf':
        return await rotatePDF(files[0], 90);
      case 'jpg-to-pdf':
      case 'png-to-pdf':
      case 'bmp-to-pdf':
      case 'tiff-to-pdf':
        return await imagesToPDF(files);
      case 'remove-pages':
        // For demo, we'll just remove the first page
        return await removePages(files[0], [0]);
      case 'extract-pages':
        // For demo, we'll just extract the first page
        return await extractPages(files[0], [0]);
      default:
        // For other tools, we'll just return the original file as a fallback for now
        return new Uint8Array(await files[0].arrayBuffer());
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <ToolInterface
        title={tool.name}
        description={tool.description}
        onProcess={handleProcess}
        multiple={tool.id === 'merge-pdf' || tool.id === 'jpg-to-pdf' || tool.id === 'png-to-pdf'}
      />
      
      {/* SEO Content for the specific tool */}
      <div className="max-w-4xl mx-auto px-4 pb-24">
        <div className="bg-white rounded-3xl border border-zinc-200 p-8 md:p-12 shadow-sm">
          <h2 className="text-2xl font-bold text-zinc-900 mb-6">About {tool.name}</h2>
          <p className="text-zinc-600 mb-8 leading-relaxed">
            {tool.longDescription || tool.description}
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-zinc-900 mb-4">How to use {tool.name}</h3>
              <ol className="space-y-4 text-zinc-600 list-decimal pl-4">
                <li>Upload your PDF files by clicking the upload area or dragging and dropping them.</li>
                <li>Wait for the files to be ready for processing.</li>
                <li>Click the "{tool.name}" button to start the operation.</li>
                <li>Once finished, click the "Download" button to save your new PDF.</li>
              </ol>
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-900 mb-4">Key Features</h3>
              <ul className="space-y-4 text-zinc-600 list-disc pl-4">
                <li>Fast and secure browser-based processing.</li>
                <li>No registration or software installation required.</li>
                <li>High-quality output preserving original formatting.</li>
                <li>Compatible with all modern web browsers.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
