import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import DropZone from '../components/converter/DropZone';
import PageSelector from '../components/converter/PageSelector';
import { TOOLS } from '../utils/constants';
import { useConverter } from '../hooks/useConverter';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, FileType, CheckCircle, Download, AlertCircle, Loader2, ArrowUp, ArrowDown, Trash2, Split, Layers, Ban, Lock, RotateCw, RefreshCw, RotateCcw } from 'lucide-react';

const MIME_TYPES = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', bmp: 'image/bmp', tiff: 'image/tiff', webp: 'image/webp', svg: 'image/svg+xml', heic: 'image/heic', raw: 'image/x-adobe-dng', image: 'image/*',
  pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', odt: 'application/vnd.oasis.opendocument.text', ods: 'application/vnd.oasis.opendocument.spreadsheet', odp: 'application/vnd.oasis.opendocument.presentation', rtf: 'application/rtf', html: 'text/html', md: 'text/markdown', csv: 'text/csv', xml: 'application/xml', txt: 'text/plain',
  mp3: 'audio/mpeg', wav: 'audio/wav', aac: 'audio/aac', m4a: 'audio/mp4', flac: 'audio/x-flac', ogg: 'audio/ogg', wma: 'audio/x-ms-wma', audio: 'audio/*',
  mp4: 'video/mp4', avi: 'video/x-msvideo', mov: 'video/quicktime', mkv: 'video/x-matroska', wmv: 'video/x-ms-wmv', webm: 'video/webm', video: 'video/*',
  epub: 'application/epub+zip', mobi: 'application/x-mobipocket-ebook', azw3: 'application/vnd.amazon.ebook'
};

const getAcceptedFormats = (tool) => {
  if (!tool.from) return undefined;
  
  const formats = {};
  const mimeType = MIME_TYPES[tool.from] || '*/*';
  
  if (['image', 'audio', 'video'].includes(tool.from)) {
    formats[mimeType] = [];
  } else {
    formats[mimeType] = [`.${tool.from}`];
  }
  
  if (tool.id.includes('pdf') || (tool.category && tool.category.includes('PDF'))) {
    formats['application/pdf'] = ['.pdf'];
  }
  
  return formats;
};

const ToolPage = () => {
  const { id } = useParams();
  const tool = TOOLS.find(t => t.id === id);
  const [files, setFiles] = useState([]);
  const [selectedPages, setSelectedPages] = useState(new Set());
  const [splitMethod, setSplitMethod] = useState('all'); // 'all' or 'select' for split-pdf
  const [compressionLevel, setCompressionLevel] = useState(1); // 0: Low, 1: Med, 2: High
  const [rotation, setRotation] = useState(90); // 90, 180, 270
  const [userPassword, setUserPassword] = useState('');
  // const { convert, isConverting, error, result, download } = useConverter();
  const { convert, isConverting, error, result, download, reset } = useConverter();

  
  // Tools that require page selection
  const isPageSelectionTool = ['split-pdf', 'remove-pages', 'extract-pages'].includes(tool?.id);
  // Tools that support multiple files
  const isMultiFile = ['merge-pdf', 'jpg-to-pdf'].includes(tool?.id);

  // Reset state when tool changes
  // useEffect(() => {
  //   setFiles([]);
  //   setResult(null);
  //   setSelectedPages(new Set());
  //   setSplitMethod('all');
  // }, [id]);
  useEffect(() => {
  setFiles([]);
  reset();
  setSelectedPages(new Set());
  setSplitMethod('all');
  setUserPassword('');
  setRotation(90);
}, [id]);


  if (!tool) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-900">
        <h1 className="text-4xl font-bold mb-4">Tool Not Found</h1>
        <p className="text-gray-500 mb-8">The tool you are looking for does not exist or has been moved.</p>
        <Link to="/" className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-red-600 transition-colors">
          Go Back Home
        </Link>
      </div>
    );
  }

  const handleFileSelect = (selectedFiles) => {
    setFiles(selectedFiles);
    
    // Auto-convert for single-file tools that AREN'T page selection tools
    if (!isMultiFile && !isPageSelectionTool) {
        convert(tool, selectedFiles);
    }
  };

  const handleConvert = () => {
    // For page selection tools, we need to pass the selected pages
    let options = {};
    
    if (isPageSelectionTool) {
        if (tool.id === 'split-pdf' && splitMethod === 'all') {
            // No selected pages needed, it implies split ALL
            options.selectedPages = null;
        } else {
            // Convert Set to sorted array string: "0,2,5"
            const pagesArray = Array.from(selectedPages).sort((a, b) => a - b);
            if (pagesArray.length === 0) {
                alert("Please select at least one page.");
                return;
            }
            options.selectedPages = pagesArray.join(',');
        }
    }
    
    if (tool.id === 'compress-pdf') {
        options.compressionLevel = compressionLevel;
    }
    
    if (tool.id === 'protect-pdf' || tool.id === 'unlock-pdf') {
        if (!userPassword) {
            alert("Please enter a password.");
            return;
        }
        options.password = userPassword;
    }
    

    
    if (tool.id === 'rotate-pdf') {
        options.rotation = rotation;
    }
    
    console.log('[ToolPage] userPassword state:', userPassword);
    console.log('[ToolPage] Calling convert with options:', options);
    
    convert(tool, files, options);
  };

  const handleDownload = () => {
    if (files.length > 0) {
      let fileName;
      const originalName = files[0].name.split('.')[0];
      
      if (tool.id === 'merge-pdf') {
        fileName = `merged-${Date.now()}.pdf`;
      } else if (tool.id === 'split-pdf') {
         fileName = splitMethod === 'all' ? `${originalName}-split.zip` : `${originalName}-extracted.pdf`;
      } else {
        const ext = tool.to || 'converted';
        fileName = `${originalName}-converted.${ext}`;
      }
      download(fileName);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <Helmet>
        <title>{tool.title} - Converter Pro</title>
        <meta name="description" content={`Convert ${tool.from} to ${tool.to} online for free. Fast, secure, and no installation required.`} />
      </Helmet>
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12 max-w-5xl">
        <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary mb-8 transition-colors font-medium">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to tools
        </Link>
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">
            {tool.title}
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">{tool.description || `Convert ${tool.from} to ${tool.to} instantly.`}</p>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-12 shadow-xl shadow-gray-200/50 border border-gray-100 min-h-[400px] flex flex-col justify-center transition-all">
          {files.length === 0 ? (
            <DropZone 
              onFileSelect={handleFileSelect} 
              acceptedFormats={getAcceptedFormats(tool)} 
              multiple={isMultiFile}
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center w-full animation-fade-in px-4">
              
              {/* PAGE SELECTION UI */}
              {isPageSelectionTool && !isConverting && !result && files[0].type === 'application/pdf' && (
                  <div className="w-full">
                      {/* Toolkit Actions */}
                      <div className="flex flex-wrap justify-center gap-4 mb-8">
                         {tool.id === 'split-pdf' && (
                             <>
                                <button 
                                    onClick={() => setSplitMethod('all')}
                                    className={`px-6 py-3 rounded-xl border flex items-center space-x-2 transition-all ${splitMethod === 'all' ? 'bg-primary text-white border-primary shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-primary'}`}
                                >
                                    <Layers className="w-5 h-5" />
                                    <span>Split All Pages</span>
                                </button>
                                <button 
                                    onClick={() => setSplitMethod('select')}
                                    className={`px-6 py-3 rounded-xl border flex items-center space-x-2 transition-all ${splitMethod === 'select' ? 'bg-primary text-white border-primary shadow-lg' : 'bg-white text-gray-700 border-gray-200 hover:border-primary'}`}
                                >
                                    <Split className="w-5 h-5" />
                                    <span>Select Pages</span>
                                </button>
                             </>
                         )}
                      </div>

                      {/* Page Selector Component */}
                      {(tool.id !== 'split-pdf' || splitMethod === 'select') && (
                          <div className="mb-8 overflow-hidden rounded-xl border border-gray-200 shadow-inner bg-gray-50 p-4">
                             <PageSelector 
                                file={files[0]} 
                                selectedPages={selectedPages} 
                                onSelectionChange={setSelectedPages}
                                mode={tool.id === 'remove-pages' ? 'remove' : 'select'}
                             />
                          </div>
                      )}

                      <div className="mt-6">
                        <button 
                            onClick={handleConvert}
                            disabled={
                                (tool.id !== 'split-pdf' || splitMethod === 'select') && selectedPages.size === 0
                            }
                            className="px-12 py-4 bg-primary hover:bg-red-600 text-white text-xl font-bold rounded-2xl transition-all shadow-xl shadow-primary/30 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {tool.id === 'split-pdf' && splitMethod === 'all' ? 'Split All Pages' : 
                             tool.id === 'remove-pages' ? 'Remove Selected Pages' : 
                             'Extract Selected Pages'}
                        </button>
                      </div>
                  </div>
              )}

              {/* COMPRESSION LEVEL SLIDER UI */}
              {tool.id === 'compress-pdf' && !isConverting && !result && (
                  <div className="w-full max-w-lg mx-auto mb-10 px-4">
                      <div className="flex justify-between items-end mb-6">
                        <label className="text-xl font-bold text-gray-800">Compression Level</label>
                        <span className="text-primary font-bold bg-primary/10 px-3 py-1 rounded-lg">
                            {compressionLevel === 0 ? 'Low Compression' : compressionLevel === 1 ? 'Good Compression' : 'High Compression'}
                        </span>
                      </div>
                      
                      <div className="relative mb-8 pt-2">
                          <input 
                              type="range" 
                              min="0" 
                              max="2" 
                              step="1"
                              value={compressionLevel} 
                              onChange={(e) => setCompressionLevel(parseInt(e.target.value))}
                              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary hover:accent-red-600 transition-all"
                          />
                          <div className="flex justify-between mt-3 text-sm font-medium text-gray-500 uppercase tracking-wide">
                              <span className={`transition-colors ${compressionLevel === 0 ? 'text-primary font-bold' : ''}`}>Low</span>
                              <span className={`transition-colors ${compressionLevel === 1 ? 'text-primary font-bold' : ''}`}>Good</span>
                              <span className={`transition-colors ${compressionLevel === 2 ? 'text-primary font-bold' : ''}`}>High</span>
                          </div>
                      </div>
                      
                      <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-100 text-blue-800 flex justify-between items-center">
                         <span className="text-sm font-medium opacity-80">Original Size:</span>
                         <span className="text-xl font-bold">{(files[0].size / 1024 / 1024).toFixed(2)} MB</span>
                      </div>
                  </div>
              )}
              
              {(tool.id === 'protect-pdf' || tool.id === 'unlock-pdf') && !isConverting && !result && (
                  <div className="w-full max-w-md mx-auto mb-8">
                      <label className="block text-left text-lg font-bold text-gray-700 mb-2">
                          {tool.id === 'protect-pdf' ? 'Set Password' : 'Enter Password to Unlock'}
                      </label>
                      <div className="relative">
                          <input 
                              type="password" 
                              value={userPassword}
                              placeholder={tool.id === 'protect-pdf' ? "Enter a strong password" : "Enter file password"}
                              className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-lg"
                              onChange={(e) => setUserPassword(e.target.value)}
                          />
                          <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      </div>
                      {tool.id === 'protect-pdf' && (
                          <p className="text-left text-sm text-gray-500 mt-2 ml-1">
                              This password will be required to open the file.
                          </p>
                      )}
                  </div>
              )}
              
              {/* ROTATION UI */}
              {tool.id === 'rotate-pdf' && !isConverting && !result && (
                  <div className="w-full max-w-md mx-auto mb-8">
                      <h3 className="text-lg font-semibold text-gray-700 mb-4 text-left">Rotation Direction</h3>
                      <div className="grid grid-cols-3 gap-4">
                          {[
                              { label: 'Right 90°', val: 90, icon: <RotateCw className="w-6 h-6 mb-2" /> },
                              { label: '180°', val: 180, icon: <RefreshCw className="w-6 h-6 mb-2" /> },
                              { label: 'Left 90°', val: 270, icon: <RotateCcw className="w-6 h-6 mb-2" /> }
                          ].map((opt) => (
                              <button
                                  key={opt.val}
                                  onClick={() => setRotation(opt.val)}
                                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center justify-center ${
                                      rotation === opt.val 
                                      ? 'border-primary bg-primary/5 text-primary ring-2 ring-primary/20' 
                                      : 'border-gray-200 text-gray-500 hover:border-primary/50 hover:text-primary hover:bg-white'
                                  }`}
                              >
                                  {opt.icon}
                                  <span className="font-bold text-sm">{opt.label}</span>
                              </button>
                          ))}
                      </div>
                  </div>
              )}

              {/* Multi-file Reordering (Existing Logic) */}
              {isMultiFile && !isConverting && !result && (
                <div className="w-full max-w-3xl mb-8">
                    {/* ... Existing reordering code kept simple for brevity, logic flows to button ... */}
                     <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-gray-700">Selected Files ({files.length})</h3>
                        <button 
                            onClick={() => setFiles([])}
                            className="text-sm text-red-500 hover:text-red-700 font-medium"
                        >
                            Clear All
                        </button>
                     </div>
                     
                     <div className="space-y-3 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {files.map((f, i) => (
                            <div key={`${f.name}-${i}`} className="flex items-center justify-between p-3 bg-gray-50 hover:bg-white border boundary-transparent hover:border-gray-200 rounded-xl transition-all shadow-sm group">
                                <div className="flex items-center overflow-hidden mr-4">
                                    <span className="flex-shrink-0 w-8 h-8 bg-gray-200 text-gray-500 rounded-lg flex items-center justify-center font-mono text-xs mr-3 font-bold group-hover:bg-primary group-hover:text-white transition-colors">
                                        {i + 1}
                                    </span>
                                    <div className="flex flex-col overflow-hidden">
                                        <span className="truncate font-medium text-gray-700 text-sm sm:text-base">{f.name}</span>
                                        <span className="text-xs text-gray-400">{(f.size/1024/1024).toFixed(2)} MB</span>
                                    </div>
                                </div>
                                
                                <div className="flex items-center space-x-1 flex-shrink-0">
                                    <button 
                                        onClick={() => {
                                            if (i === 0) return;
                                            const newFiles = [...files];
                                            [newFiles[i - 1], newFiles[i]] = [newFiles[i], newFiles[i - 1]];
                                            setFiles(newFiles);
                                        }}
                                        disabled={i === 0}
                                        className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg disabled:opacity-0 transition-all"
                                        title="Move Up"
                                    >
                                        <ArrowUp className="w-4 h-4" />
                                    </button>
                                    <button 
                                        onClick={() => {
                                            if (i === files.length - 1) return;
                                            const newFiles = [...files];
                                            [newFiles[i + 1], newFiles[i]] = [newFiles[i], newFiles[i + 1]];
                                            setFiles(newFiles);
                                        }}
                                        disabled={i === files.length - 1}
                                        className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg disabled:opacity-0 transition-all"
                                        title="Move Down"
                                    >
                                        <ArrowDown className="w-4 h-4" />
                                    </button>
                                    <div className="w-px h-4 bg-gray-300 mx-1"></div>
                                    <button 
                                        onClick={() => {
                                            const newFiles = files.filter((_, idx) => idx !== i);
                                            setFiles(newFiles);
                                        }}
                                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                        title="Remove"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                     </div>
                     
                     <div className="flex justify-center">
                        <button 
                            onClick={handleConvert} 
                            className="px-12 py-4 bg-primary hover:bg-red-600 text-white text-xl font-bold rounded-2xl transition-all shadow-xl shadow-primary/30 hover:scale-[1.02]"
                        >
                            {tool.title} Now
                        </button>
                     </div>
                </div>
              )}

              {/* Standard Single File View (Non-selection tools) */}
              {(!isMultiFile && !isPageSelectionTool && !isConverting && !result) && (
                  <div className="text-center">
                    <p>Ready to convert {files[0].name}</p>
                  </div>
              )}

              {/* ... Progress & Result ... */}
              {isConverting && (
                <div className="w-full max-w-md space-y-4 mx-auto mt-8">
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary animate-progress w-full origin-left"></div>
                  </div>
                  <div className="flex items-center justify-center text-gray-500 space-x-2">
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                    <span>Processing...</span>
                  </div>
                </div>
              )}

              {error && (
                <div className="flex items-center space-x-2 text-red-600 bg-red-50 px-6 py-4 rounded-xl border border-red-100 mx-auto mt-8">
                  <AlertCircle className="w-5 h-5" />
                  <span>{error}</span>
                  <button onClick={() => setFiles([])} className="ml-4 underline hover:text-red-800 font-medium">Try again</button>
                </div>
              )}

              {result && !isConverting && (
                <div className="space-y-6 animate-slide-up mt-8">
                  <div className="flex items-center justify-center space-x-2 text-green-700 bg-green-50 px-6 py-3 rounded-full border border-green-100 inline-flex shadow-sm">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">Success!</span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                      <button 
                        onClick={handleDownload}
                        className="flex items-center justify-center space-x-2 px-8 py-4 bg-primary hover:bg-red-600 text-white rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg shadow-primary/30"
                      >
                        <Download className="w-5 h-5" />
                        <span>Download File</span>
                      </button>
                  </div>
                  
                  <button 
                    // onClick={() => { setFiles([]); setSelectedPages(new Set()); setResult(null); }} 
                    onClick={() => {
  setFiles([]);
  setSelectedPages(new Set());
  setUserPassword('');
  reset();
}}

                    className="mt-6 text-sm text-gray-500 hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-0.5"
                  >
                    Convert another file
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Info Section */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
           {/* ... Info cards ... */}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ToolPage;
