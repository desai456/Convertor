import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File } from 'lucide-react';
import clsx from 'clsx';

const DropZone = ({ onFileSelect, acceptedFormats, className, multiple = false }) => {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length > 0) {
      if (multiple) {
        onFileSelect(acceptedFiles); // Pass all files
      } else {
        onFileSelect([acceptedFiles[0]]); // Wrap in array for consistency
      }
    }
  }, [onFileSelect, multiple]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedFormats, 
    multiple
  });

  return (
    <div
      {...getRootProps()}
      className={clsx(
        "relative group cursor-pointer flex flex-col items-center justify-center w-full min-h-[350px] border-2 border-dashed rounded-3xl transition-all duration-300",
        isDragActive ? "border-primary bg-red-50/50 scale-[1.01]" : "border-gray-200 bg-gray-50 hover:border-primary/50 hover:bg-white",
        className
      )}
    >
      <input {...getInputProps()} />
      
      <div className="flex flex-col items-center p-8 text-center space-y-6">
        <div className={clsx(
          "w-24 h-24 rounded-3xl flex items-center justify-center transition-colors duration-300 shadow-xl shadow-gray-200/50",
          isDragActive ? "bg-primary text-white scale-110" : "bg-white text-primary group-hover:bg-primary group-hover:text-white"
        )}>
          {isDragActive ? <File className="w-12 h-12 animate-bounce" /> : <Upload className="w-10 h-10" />}
        </div>
        
        <div className="space-y-3">
          <h3 className="text-3xl font-bold text-gray-900">
            {isDragActive ? "Drop file here" : "Choose file or drag & drop"}
          </h3>
          <p className="text-gray-500 text-lg">
            Wait for the magic to happen. No file size limits.
          </p>
        </div>

        <button className="px-10 py-4 bg-primary hover:bg-red-600 text-white text-lg font-bold rounded-2xl transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-[1.02]">
          Select File
        </button>
      </div>
    </div>
  );
};

export default DropZone;
