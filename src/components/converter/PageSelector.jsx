import React, { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { Check, Loader2 } from 'lucide-react';
// import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
// import 'react-pdf/dist/esm/Page/TextLayer.css';
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Set worker source
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const PageSelector = ({ file, selectedPages, onSelectionChange, mode = 'select' }) => {
  const [numPages, setNumPages] = useState(null);
  const [loading, setLoading] = useState(true);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setLoading(false);
  }

  const togglePage = (pageIndex) => {
    const newSelection = new Set(selectedPages);
    if (newSelection.has(pageIndex)) {
      newSelection.delete(pageIndex);
    } else {
      newSelection.add(pageIndex);
    }
    onSelectionChange(newSelection);
  };

  return (
    <div className="w-full bg-gray-100 rounded-xl p-6 min-h-[300px]">
      <div className="mb-4 flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
        <h3 className="font-semibold text-gray-700">
           {mode === 'remove' ? 'Select pages to remove' : 'Select pages to extract'}
        </h3>
        <span className="text-sm text-gray-500">
            {selectedPages.size} pages selected
        </span>
      </div>

      <div className="flex flex-wrap justify-center gap-4 max-h-[600px] overflow-y-auto p-4 custom-scrollbar">
        <Document
          file={file}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <Loader2 className="w-8 h-8 animate-spin mb-2" />
              <p>Loading PDF...</p>
            </div>
          }
          error={
             <div className="text-red-500 py-10">Failed to load PDF. Please try again.</div>
          }
        >
          {Array.from(new Array(numPages), (el, index) => {
            const isSelected = selectedPages.has(index);
            // Conditional styling based on mode
            // Remove mode: Selected = Red/Crossed out visually (but we just highlight)
            // Extract mode: Selected = Green/Check
            const isRemoveMode = mode === 'remove';
            
            return (
              <div 
                key={`page_${index + 1}`}
                onClick={() => togglePage(index)}
                className={`relative cursor-pointer transition-all duration-200 transform hover:scale-[1.02] shadow-sm hover:shadow-md rounded-lg overflow-hidden border-2 ${
                  isSelected 
                    ? (isRemoveMode ? 'border-red-500 ring-2 ring-red-200' : 'border-primary ring-2 ring-red-100') 
                    : 'border-transparent hover:border-gray-300'
                }`}
              >
                <div className="pointer-events-none">
                     <Page 
                        pageNumber={index + 1} 
                        width={150} 
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                        className="bg-white"
                     />
                </div>
                
                {/* Overlay for selection */}
                <div className={`absolute inset-0 flex items-center justify-center transition-opacity bg-black/5 ${isSelected ? 'opacity-100' : 'opacity-0 hover:opacity-10'}`}>
                    {isSelected && (
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transform scale-100 transition-transform ${isRemoveMode ? 'bg-red-500' : 'bg-primary'}`}>
                            {isRemoveMode ? (
                                <span className="text-2xl font-bold">×</span>
                            ) : (
                                <Check className="w-6 h-6" />
                            )}
                        </div>
                    )}
                </div>
                
                <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm">
                    Page {index + 1}
                </div>
              </div>
            );
          })}
        </Document>
      </div>
    </div>
  );
};

export default PageSelector;
