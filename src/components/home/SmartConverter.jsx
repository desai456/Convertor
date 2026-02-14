import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, X, ArrowRight, Loader2, CheckCircle, Download, AlertCircle } from 'lucide-react';
import { TOOLS } from '../../utils/constants';
import { useConverter } from '../../hooks/useConverter';

const SmartConverter = () => {
  const [file, setFile] = useState(null);
  const [suggestedTools, setSuggestedTools] = useState([]);
  const [selectedTool, setSelectedTool] = useState(null);
  const { convert, isConverting, error, result, download } = useConverter();

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length > 0) {
      const droppedFile = acceptedFiles[0];
      setFile(droppedFile);
      
      // Reset states
      setSelectedTool(null);
      
      // Determine extension
      const extension = droppedFile.name.split('.').pop().toLowerCase();
      
      // Find matching tools
      // We explicitly look for tools that convert FROM this extension
      const matches = TOOLS.filter(tool => tool.from === extension);
      
      // Special case: If it's a PDF, we might want to show Organize/Optimize tools too if they don't explicitly have 'from: pdf' (though they should)
      // For now, let's assume constants.js is well defined with 'from' fields.
      
      setSuggestedTools(matches);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false, // For now, simple single file smart convert
    accept: {
      'application/pdf': ['.pdf'],
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    } 
  });

  const handleConvert = () => {
    if (file && selectedTool) {
      convert(selectedTool, [file]);
    }
  };

  const reset = () => {
    setFile(null);
    setSuggestedTools([]);
    setSelectedTool(null);
    // useConverter doesn't have a reset exposed, but converting again resets state usually. 
    // Ideally useConverter should expose a reset, but we can just unmount/remount content relative to it.
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden transition-all duration-300 transform hover:-translate-y-1">
      {/* Header */}
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Smart Converter</span>
      </div>

      <div className="p-6">
        {!file ? (
          <div 
            {...getRootProps()} 
            className={`border-2 border-dashed rounded-2xl h-64 flex flex-col items-center justify-center text-center p-6 cursor-pointer transition-colors ${
              isDragActive ? 'border-primary bg-red-50' : 'border-gray-200 hover:border-primary/50 hover:bg-gray-50'
            }`}
          >
            <input {...getInputProps()} />
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-transform duration-300 ${isDragActive ? 'scale-110 bg-white text-primary shadow-lg' : 'bg-primary/5 text-primary'}`}>
              <Upload className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-gray-900 mb-1">Drop any file here</h3>
            <p className="text-sm text-gray-500">We'll detect the format and suggest tools</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* File Info */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex items-center space-x-3 overflow-hidden">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <File className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left min-w-0">
                  <p className="font-medium text-gray-900 truncate max-w-[150px]">{file.name}</p>
                  <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              <button onClick={reset} className="p-2 hover:bg-white hover:text-red-500 rounded-lg transition-colors text-gray-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Suggestions */}
            {!result && !isConverting && (
              <div className="space-y-3">
                 <p className="text-sm font-medium text-gray-700 text-left">Convert to:</p>
                 <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-1 custom-scrollbar">
                    {suggestedTools.length > 0 ? suggestedTools.map(tool => (
                      <button
                        key={tool.id}
                        onClick={() => setSelectedTool(tool)}
                        className={`text-left px-3 py-2 rounded-lg text-sm border transition-all ${
                          selectedTool?.id === tool.id 
                            ? 'border-primary bg-primary/5 text-primary font-medium ring-1 ring-primary' 
                            : 'border-gray-100 hover:border-blue-200 hover:bg-blue-50 text-gray-600'
                        }`}
                      >
                        {tool.title.replace(' to ', ' → ')}
                      </button>
                    )) : (
                      <p className="col-span-2 text-sm text-gray-400 italic">No tools found for this file type.</p>
                    )}
                 </div>
              </div>
            )}

            {/* Actions */}
            <div className="pt-2">
              {isConverting ? (
                 <button disabled className="w-full py-3 bg-gray-100 text-gray-400 rounded-xl font-medium flex items-center justify-center cursor-not-allowed">
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Converting...
                 </button>
              ) : result ? (
                 <div className="space-y-3">
                    <button 
                      onClick={() => download(`converted-${Date.now()}.${selectedTool.to || 'file'}`)}
                      className="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold shadow-lg shadow-green-500/25 flex items-center justify-center transition-transform hover:scale-[1.02]"
                    >
                      <Download className="w-5 h-5 mr-2" />
                      Download Result
                    </button>
                    <button onClick={reset} className="text-sm text-gray-500 hover:text-primary">
                      Convert another file
                    </button>
                 </div>
              ) : (
                <button 
                  onClick={handleConvert}
                  disabled={!selectedTool}
                  className={`w-full py-3 rounded-xl font-bold flex items-center justify-center transition-all transform ${
                    selectedTool 
                      ? 'bg-primary hover:bg-red-600 text-white shadow-lg shadow-primary/25 hover:scale-[1.02] cursor-pointer' 
                      : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                  }`}
                >
                  Convert Now <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              )}
            </div>

            {error && (
              <div className="flex items-center space-x-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartConverter;
