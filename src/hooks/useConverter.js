// import { useState } from 'react';
// import { convertImage } from '../utils/imageConverter';
// import { imagesToPdf, mergePdfs, splitPdf, rotatePdf, compressPdf, protectPdf, unlockPdf } from '../utils/pdfConverter';
// import { convertMedia } from '../utils/mediaConverter';
// import { convertImageToText } from '../utils/ocrConverter';
// import { convertWordToPdf, convertExcelToPdf, convertPowerPointToPdf, convertHtmlToPdf } from '../utils/documentConverter';
// import { saveAs } from 'file-saver';

// export const useConverter = () => {
//   const [isConverting, setIsConverting] = useState(false);
//   const [error, setError] = useState(null);
//   const [result, setResult] = useState(null);

//   const convertWithBackend = async (tool, files, options = {}) => {
//     const formData = new FormData();
//     formData.append('toolId', tool.id);
//     files.forEach(file => formData.append('files', file));
    
//     if (options.selectedPages) {
//         formData.append('selectedPages', options.selectedPages);
//     }

//     try {
//       // Python Backend running on port 8000
//       const response = await fetch('http://localhost:8000/api/convert', {
//         method: 'POST',
//         body: formData,
//       });

//       if (!response.ok) {
//           const errorText = await response.text();
//           throw new Error(`Backend Error: ${errorText}`);
//       }

//       const blob = await response.blob();
//       setResult(blob);
//     } catch (err) {
//       console.error(err);
//       throw new Error("Backend conversion failed. Please make sure the server is running.");
//     }
//   };

//   const convert = async (tool, files, options = {}) => {
//     setIsConverting(true);
//     setError(null);
//     setResult(null);

//     try {
//       // Check if we should use backend (e.g. for specific heavy tools or by default)
//       // For now, let's stick to client-side as it is robust, but allow fallback or specific opt-in.
//       // If tool.useBackend is set (we could add this to constants), use it.
      
//       // Client Side Logic
//       let blob;
//       const file = files[0];

//       console.log(`Starting conversion: ${tool.id}`);

//       // 1. Backend-First Tools (Priority)
//       // We route these to the backend immediately because they are better handled there or implemented there.
//       // 1. Backend-First Tools (Priority)
//       // We route almost everything to the backend now as we have a comprehensive backend.
//       // Exceptions: Client-side Image->Image (if simple), OCR (if client-side preferred).
//       // For consistency, let's route ALL file conversions to backend except simple client-side logic we want to keep.
      
//       const clientSideTools = ['image-to-text', 'speech-to-text']; // speech-to-text might be better on backend but let's keep it here if implemented or TODO. actually plan said backend for speech.
      
//       // Actually, let's list what definitely stays on client or go with "If it's in the huge list of backend tools".
//       // Easier: Check category.
//       const backendCategories = ['Organize PDF', 'Optimize PDF', 'Convert to PDF', 'Convert from PDF', 'Edit PDF', 'PDF Security', 'Audio', 'Video', 'Document', 'Ebook', 'Image'];
      
//       if (backendCategories.includes(tool.category) && tool.id !== 'image-to-text') {
//           await convertWithBackend(tool, files, options);
//           setIsConverting(false); 
//           return;
//       }
      
//       // 2. Client-Side Image Conversions
//       if (tool.category === 'Image') {
//         blob = await convertImage(file, tool.to);
//       } 
//       // 3. Client-Side PDF Conversions (Remaining: JPG/PNG to PDF, etc)
//       else if (tool.to === 'pdf') {
//          if (tool.from === 'jpg' || tool.from === 'png') {
//              blob = await imagesToPdf(files);
//          } else if (tool.from === 'pptx') {
//              blob = await convertPowerPointToPdf(file);
//          } else if (tool.from === 'html') {
//              blob = await convertHtmlToPdf(file);
//          }
//       }

//       // 4. Audio/Video
//       else if (tool.category === 'Audio' || tool.category === 'Video') {
//         blob = await convertMedia(file, tool.to);
//       }
//       // 5. OCR
//       else if (tool.category === 'OCR') {
//         blob = await convertImageToText(file);
//       }

//       if (blob) {
//         setResult(blob);
//       } else {
//         throw new Error("Conversion logic for this tool is not implemented yet.");
//       }

//     } catch (err) {
//       console.error(err);
//       setError(err.message || "An error occurred during conversion.");
//     } finally {
//       setIsConverting(false);
//     }
//   };

//   const download = (fileName) => {
//     if (result) {
//       saveAs(result, fileName);
//     }
//   };

//   return { convert, isConverting, error, result, download };
// };

import { useState } from 'react';
import { convertImage } from '../utils/imageConverter';
import { imagesToPdf } from '../utils/pdfConverter';
import { convertMedia } from '../utils/mediaConverter';
import { convertImageToText } from '../utils/ocrConverter';
import { convertPowerPointToPdf, convertHtmlToPdf } from '../utils/documentConverter';
import { saveAs } from 'file-saver';

export const useConverter = () => {
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const convertWithBackend = async (tool, files, options = {}) => {
    const formData = new FormData();
    formData.append('toolId', tool.id);
    files.forEach(file => formData.append('files', file));

    console.log('[useConverter] convertWithBackend called', { toolId: tool.id, options });

    if (options.selectedPages) {
      formData.append('selectedPages', options.selectedPages);
    }
    if (options.compressionLevel !== undefined) {
        formData.append('compressionLevel', options.compressionLevel);
    }
    if (options.password && options.password.length > 0) {
        console.log('[useConverter] Appending password:', '******'); // Masked for security in logs
        formData.append('password', options.password);
    } else {
        console.log('[useConverter] No password to append or empty');
    }
    if (options.rotation) {
        formData.append('rotation', options.rotation);
    }
    
    // Log FormData entries for debugging
    for (var pair of formData.entries()) {
        console.log('[useConverter] FormData:', pair[0] + ', ' + (pair[0] === 'password' ? '******' : pair[1])); 
    }

    const response = await fetch('http://localhost:8000/api/convert', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Backend Error: ${errorText}`);
    }

    const blob = await response.blob();
    setResult(blob);
  };

  const convert = async (tool, files, options = {}) => {
    setIsConverting(true);
    setError(null);
    setResult(null);

    try {
      let blob;
      const file = files[0];

      const backendCategories = [
        'Organize PDF',
        'Optimize PDF',
        'Convert to PDF',
        'Convert from PDF',
        'Edit PDF',
        'PDF Security',
        'Audio',
        'Video',
        'Document',
        'Ebook',
        'Image'
      ];

      if (backendCategories.includes(tool.category) && tool.id !== 'image-to-text') {
        await convertWithBackend(tool, files, options);
        return;
      }

      // Client-side fallbacks
      if (tool.category === 'Image') {
        blob = await convertImage(file, tool.to);
      } else if (tool.to === 'pdf') {
        if (tool.from === 'jpg' || tool.from === 'png') {
          blob = await imagesToPdf(files);
        } else if (tool.from === 'pptx') {
          blob = await convertPowerPointToPdf(file);
        } else if (tool.from === 'html') {
          blob = await convertHtmlToPdf(file);
        }
      } else if (tool.category === 'Audio' || tool.category === 'Video') {
        blob = await convertMedia(file, tool.to);
      } else if (tool.category === 'OCR') {
        blob = await convertImageToText(file);
      }

      if (!blob) {
        throw new Error('Conversion logic not implemented.');
      }

      setResult(blob);

    } catch (err) {
      console.error(err);
      setError(err.message || 'Conversion failed.');
    } finally {
      setIsConverting(false);
    }
  };

  const download = (fileName) => {
    if (result) {
      saveAs(result, fileName);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  return {
    convert,
    isConverting,
    error,
    result,
    download,
    reset
  };
};

