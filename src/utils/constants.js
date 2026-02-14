import { 
  FileText, Image, Music, Video, Book, Shield, Scissors, Layers, Type, Mic, Globe, 
  Settings, PenTool, Lock, Unlock, FileCheck, RefreshCw, Smartphone, Crop, Trash2, Eye, FileOutput,
  FileAudio, Film, Smartphone as Mobile, FileCode, Printer, Keyboard
} from 'lucide-react';

export const TOOLS = [
  // --- Organize PDF ---
  { id: 'merge-pdf', title: 'Merge PDF', category: 'Organize PDF', icon: Layers, description: 'Combine PDFs in the order you want with the easiest PDF merger available.', to: 'pdf' },
  { id: 'split-pdf', title: 'Split PDF', category: 'Organize PDF', icon: Scissors, description: 'Separate one page or a whole set for easy conversion into independent PDF files.', from: 'pdf' },
  { id: 'remove-pages', title: 'Remove Pages', category: 'Organize PDF', icon: Trash2, description: 'Select and remove the PDF pages you don’t need.', from: 'pdf' },
  { id: 'extract-pages', title: 'Extract Pages', category: 'Organize PDF', icon: FileOutput, description: 'Extract pages from your PDF file with high quality.', from: 'pdf' },
  { id: 'organize-pdf', title: 'Organize PDF', category: 'Organize PDF', icon: Layers, description: 'Sort pages of your PDF file however you like. Delete PDF pages or add PDF pages to your document.', from: 'pdf' },
  { id: 'scan-to-pdf', title: 'Scan to PDF', category: 'Organize PDF', icon: Smartphone, description: 'Capture document scans from your mobile device and send them instantly to your browser.', to: 'pdf' },

  // --- Optimize PDF ---
  { id: 'compress-pdf', title: 'Compress PDF', category: 'Optimize PDF', icon: Settings, description: 'Reduce file size while optimizing for maximal PDF quality.', from: 'pdf' },
  { id: 'repair-pdf', title: 'Repair PDF', category: 'Optimize PDF', icon: Settings, description: 'Repair a damaged PDF and recover data from corrupt PDF.', from: 'pdf', comingSoon: true },
  { id: 'ocr-pdf', title: 'OCR PDF', category: 'Optimize PDF', icon: Eye, description: 'Easily convert scanned PDF into searchable and selectable documents.', from: 'pdf', comingSoon: true },

  // --- Convert TO PDF ---
  { id: 'jpg-to-pdf', title: 'JPG to PDF', category: 'Convert to PDF', icon: Image, description: 'Convert JPG images to PDF in seconds.', from: 'jpg', to: 'pdf' },
  { id: 'jpeg-to-pdf', title: 'JPEG to PDF', category: 'Convert to PDF', icon: Image, description: 'Convert JPEG images to PDF.', from: 'jpeg', to: 'pdf' },
  { id: 'png-to-pdf', title: 'PNG to PDF', category: 'Convert to PDF', icon: Image, description: 'Convert PNG images to PDF.', from: 'png', to: 'pdf' },
  { id: 'gif-to-pdf', title: 'GIF to PDF', category: 'Convert to PDF', icon: Image, description: 'Convert GIF images to PDF.', from: 'gif', to: 'pdf' },
  { id: 'bmp-to-pdf', title: 'BMP to PDF', category: 'Convert to PDF', icon: Image, description: 'Convert BMP images to PDF.', from: 'bmp', to: 'pdf' },
  { id: 'tiff-to-pdf', title: 'TIFF to PDF', category: 'Convert to PDF', icon: Image, description: 'Convert TIFF images to PDF.', from: 'tiff', to: 'pdf' },
  { id: 'webp-to-pdf', title: 'WEBP to PDF', category: 'Convert to PDF', icon: Image, description: 'Convert WEBP images to PDF.', from: 'webp', to: 'pdf' },
  { id: 'svg-to-pdf', title: 'SVG to PDF', category: 'Convert to PDF', icon: Image, description: 'Convert SVG images to PDF.', from: 'svg', to: 'pdf' },
  { id: 'word-to-pdf', title: 'WORD to PDF', category: 'Convert to PDF', icon: FileText, description: 'Make DOC and DOCX files easy to read by converting them to PDF.', from: 'docx', to: 'pdf' },
  { id: 'powerpoint-to-pdf', title: 'POWERPOINT to PDF', category: 'Convert to PDF', icon: FileText, description: 'Make PPT and PPTX slideshows easy to view by converting them to PDF.', from: 'pptx', to: 'pdf' },
  { id: 'excel-to-pdf', title: 'EXCEL to PDF', category: 'Convert to PDF', icon: FileText, description: 'Make EXCEL spreadsheets easy to read by converting them to PDF.', from: 'xlsx', to: 'pdf' },
  { id: 'html-to-pdf', title: 'HTML to PDF', category: 'Convert to PDF', icon: Globe, description: 'Convert webpages in HTML to PDF.', from: 'html', to: 'pdf' },
  { id: 'xml-to-pdf', title: 'XML to PDF', category: 'Convert to PDF', icon: FileCode, description: 'Convert XML files to PDF.', from: 'xml', to: 'pdf' },
  { id: 'markdown-to-pdf', title: 'Markdown to PDF', category: 'Convert to PDF', icon: FileText, description: 'Convert Markdown (MD) files to PDF.', from: 'md', to: 'pdf' },
  { id: 'epub-to-pdf', title: 'EPUB to PDF', category: 'Convert to PDF', icon: Book, description: 'Convert EPUB ebooks to PDF.', from: 'epub', to: 'pdf' },
  { id: 'mobi-to-pdf', title: 'MOBI to PDF', category: 'Convert to PDF', icon: Book, description: 'Convert MOBI ebooks to PDF.', from: 'mobi', to: 'pdf' },
  { id: 'txt-to-pdf', title: 'TXT to PDF', category: 'Convert to PDF', icon: FileText, description: 'Convert TXT files to PDF.', from: 'txt', to: 'pdf' },
  { id: 'rtf-to-pdf', title: 'RTF to PDF', category: 'Convert to PDF', icon: FileText, description: 'Convert RTF files to PDF.', from: 'rtf', to: 'pdf' },
  { id: 'csv-to-pdf', title: 'CSV to PDF', category: 'Convert to PDF', icon: FileText, description: 'Convert CSV files to PDF.', from: 'csv', to: 'pdf' },
  { id: 'odt-to-pdf', title: 'ODT to PDF', category: 'Convert to PDF', icon: FileText, description: 'Convert ODT files to PDF.', from: 'odt', to: 'pdf' },
  { id: 'ods-to-pdf', title: 'ODS to PDF', category: 'Convert to PDF', icon: FileText, description: 'Convert ODS files to PDF.', from: 'ods', to: 'pdf' },
  { id: 'odp-to-pdf', title: 'ODP to PDF', category: 'Convert to PDF', icon: FileText, description: 'Convert ODP files to PDF.', from: 'odp', to: 'pdf' },

  // --- Convert FROM PDF ---
  { id: 'pdf-to-jpg', title: 'PDF to JPG', category: 'Convert from PDF', icon: Image, description: 'Convert each PDF page into a JPG or extract all images contained in a PDF.', from: 'pdf', to: 'jpg' },
  { id: 'pdf-to-png', title: 'PDF to PNG', category: 'Convert from PDF', icon: Image, description: 'Convert PDF to PNG.', from: 'pdf', to: 'png' },
  { id: 'pdf-to-tiff', title: 'PDF to TIFF', category: 'Convert from PDF', icon: Image, description: 'Convert PDF to TIFF.', from: 'pdf', to: 'tiff' },
  { id: 'pdf-to-webp', title: 'PDF to WEBP', category: 'Convert from PDF', icon: Image, description: 'Convert PDF to WEBP.', from: 'pdf', to: 'webp' },
  { id: 'pdf-to-word', title: 'PDF to WORD', category: 'Convert from PDF', icon: FileText, description: 'Easily convert your PDF files into easy to edit DOC and DOCX documents.', from: 'pdf', to: 'docx' },
  { id: 'pdf-to-powerpoint', title: 'PDF to POWERPOINT', category: 'Convert from PDF', icon: FileText, description: 'Turn your PDF files into easy to edit PPT and PPTX slideshows.', from: 'pdf', to: 'pptx' },
  { id: 'pdf-to-excel', title: 'PDF to EXCEL', category: 'Convert from PDF', icon: FileText, description: 'Pull data straight from PDFs into Excel spreadsheets in a few short seconds.', from: 'pdf', to: 'xlsx' },
  { id: 'pdf-to-txt', title: 'PDF to TXT', category: 'Convert from PDF', icon: FileText, description: 'Convert PDF to simple text file.', from: 'pdf', to: 'txt' },
  { id: 'pdf-to-rtf', title: 'PDF to RTF', category: 'Convert from PDF', icon: FileText, description: 'Convert PDF to RTF.', from: 'pdf', to: 'rtf' },
  { id: 'pdf-to-csv', title: 'PDF to CSV', category: 'Convert from PDF', icon: FileText, description: 'Convert PDF to CSV.', from: 'pdf', to: 'csv' },
  { id: 'pdf-to-html', title: 'PDF to HTML', category: 'Convert from PDF', icon: Globe, description: 'Convert PDF to HTML.', from: 'pdf', to: 'html' },
  { id: 'pdf-to-xml', title: 'PDF to XML', category: 'Convert from PDF', icon: FileCode, description: 'Convert PDF to XML.', from: 'pdf', to: 'xml' },
  { id: 'pdf-to-epub', title: 'PDF to EPUB', category: 'Convert from PDF', icon: Book, description: 'Convert PDF to EPUB.', from: 'pdf', to: 'epub' },
  { id: 'pdf-to-mobi', title: 'PDF to MOBI', category: 'Convert from PDF', icon: Book, description: 'Convert PDF to MOBI.', from: 'pdf', to: 'mobi' },
  { id: 'pdf-to-pdfa', title: 'PDF to PDF/A', category: 'Convert from PDF', icon: FileCheck, description: 'Transform your PDF to PDF/A, the ISO-standardized version of PDF for long-term archiving.', from: 'pdf', to: 'pdf' },

  // --- Image Conversions ---
  { id: 'jpg-to-png', title: 'JPG to PNG', category: 'Image', icon: Image, description: 'Convert JPG to PNG.', from: 'jpg', to: 'png' },
  { id: 'png-to-jpg', title: 'PNG to JPG', category: 'Image', icon: Image, description: 'Convert PNG to JPG.', from: 'png', to: 'jpg' },
  { id: 'webp-to-jpg', title: 'WEBP to JPG', category: 'Image', icon: Image, description: 'Convert WEBP to JPG.', from: 'webp', to: 'jpg' },
  { id: 'jpg-to-webp', title: 'JPG to WEBP', category: 'Image', icon: Image, description: 'Convert JPG to WEBP.', from: 'jpg', to: 'webp' },
  { id: 'tiff-to-jpg', title: 'TIFF to JPG', category: 'Image', icon: Image, description: 'Convert TIFF to JPG.', from: 'tiff', to: 'jpg' },
  { id: 'bmp-to-png', title: 'BMP to PNG', category: 'Image', icon: Image, description: 'Convert BMP to PNG.', from: 'bmp', to: 'png' },
  { id: 'heic-to-jpg', title: 'HEIC to JPG', category: 'Image', icon: Image, description: 'Convert HEIC (iPhone) photos to JPG.', from: 'heic', to: 'jpg' },
  { id: 'heic-to-png', title: 'HEIC to PNG', category: 'Image', icon: Image, description: 'Convert HEIC to PNG.', from: 'heic', to: 'png' },
  { id: 'raw-to-jpg', title: 'RAW to JPG', category: 'Image', icon: Image, description: 'Convert RAW camera images to JPG.', from: 'raw', to: 'jpg' },
  { id: 'gif-to-mp4', title: 'GIF to MP4', category: 'Image', icon: Film, description: 'Convert GIF animation to MP4 video.', from: 'gif', to: 'mp4' },

  // --- Document Conversions ---
  { id: 'doc-to-docx', title: 'DOC to DOCX', category: 'Document', icon: FileText, description: 'Convert old DOC to new DOCX.', from: 'doc', to: 'docx' },
  { id: 'docx-to-doc', title: 'DOCX to DOC', category: 'Document', icon: FileText, description: 'Convert DOCX to old DOC.', from: 'docx', to: 'doc' },
  { id: 'xls-to-xlsx', title: 'XLS to XLSX', category: 'Document', icon: FileText, description: 'Convert old XLS to new XLSX.', from: 'xls', to: 'xlsx' },
  { id: 'xlsx-to-xls', title: 'XLSX to XLS', category: 'Document', icon: FileText, description: 'Convert XLSX to old XLS.', from: 'xlsx', to: 'xls' },
  { id: 'ppt-to-pptx', title: 'PPT to PPTX', category: 'Document', icon: FileText, description: 'Convert old PPT to new PPTX.', from: 'ppt', to: 'pptx' },
  { id: 'pptx-to-ppt', title: 'PPTX to PPT', category: 'Document', icon: FileText, description: 'Convert PPTX to old PPT.', from: 'pptx', to: 'ppt' },
  { id: 'odt-to-docx', title: 'ODT to DOCX', category: 'Document', icon: FileText, description: 'Convert OpenOffice ODT to DOCX.', from: 'odt', to: 'docx' },
  { id: 'ods-to-xlsx', title: 'ODS to XLSX', category: 'Document', icon: FileText, description: 'Convert OpenOffice ODS to XLSX.', from: 'ods', to: 'xlsx' },
  { id: 'odp-to-pptx', title: 'ODP to PPTX', category: 'Document', icon: FileText, description: 'Convert OpenOffice ODP to PPTX.', from: 'odp', to: 'pptx' },
  { id: 'txt-to-docx', title: 'TXT to DOCX', category: 'Document', icon: FileText, description: 'Convert TXT to DOCX.', from: 'txt', to: 'docx' },
  { id: 'rtf-to-docx', title: 'RTF to DOCX', category: 'Document', icon: FileText, description: 'Convert RTF to DOCX.', from: 'rtf', to: 'docx' },
  { id: 'html-to-docx', title: 'HTML to DOCX', category: 'Document', icon: FileText, description: 'Convert HTML to DOCX.', from: 'html', to: 'docx' },
  { id: 'markdown-to-docx', title: 'Markdown to DOCX', category: 'Document', icon: FileText, description: 'Convert Markdown to DOCX.', from: 'md', to: 'docx' },

  // --- Audio Conversions ---
  { id: 'mp3-to-wav', title: 'MP3 to WAV', category: 'Audio', icon: FileAudio, description: 'Convert MP3 to WAV.', from: 'mp3', to: 'wav' },
  { id: 'wav-to-mp3', title: 'WAV to MP3', category: 'Audio', icon: FileAudio, description: 'Convert WAV to MP3.', from: 'wav', to: 'mp3' },
  { id: 'aac-to-mp3', title: 'AAC to MP3', category: 'Audio', icon: FileAudio, description: 'Convert AAC to MP3.', from: 'aac', to: 'mp3' },
  { id: 'm4a-to-mp3', title: 'M4A to MP3', category: 'Audio', icon: FileAudio, description: 'Convert M4A to MP3.', from: 'm4a', to: 'mp3' },
  { id: 'flac-to-mp3', title: 'FLAC to MP3', category: 'Audio', icon: FileAudio, description: 'Convert FLAC to MP3.', from: 'flac', to: 'mp3' },
  { id: 'ogg-to-mp3', title: 'OGG to MP3', category: 'Audio', icon: FileAudio, description: 'Convert OGG to MP3.', from: 'ogg', to: 'mp3' },
  { id: 'wma-to-mp3', title: 'WMA to MP3', category: 'Audio', icon: FileAudio, description: 'Convert WMA to MP3.', from: 'wma', to: 'mp3' },
  { id: 'mp4-to-mp3', title: 'MP4 to MP3', category: 'Audio', icon: FileAudio, description: 'Extract audio from MP4 video.', from: 'mp4', to: 'mp3' },

  // --- Video Conversions ---
  { id: 'mp4-to-avi', title: 'MP4 to AVI', category: 'Video', icon: Film, description: 'Convert MP4 to AVI.', from: 'mp4', to: 'avi' },
  { id: 'avi-to-mp4', title: 'AVI to MP4', category: 'Video', icon: Film, description: 'Convert AVI to MP4.', from: 'avi', to: 'mp4' },
  { id: 'mov-to-mp4', title: 'MOV to MP4', category: 'Video', icon: Film, description: 'Convert MOV to MP4.', from: 'mov', to: 'mp4' },
  { id: 'mkv-to-mp4', title: 'MKV to MP4', category: 'Video', icon: Film, description: 'Convert MKV to MP4.', from: 'mkv', to: 'mp4' },
  { id: 'wmv-to-mp4', title: 'WMV to MP4', category: 'Video', icon: Film, description: 'Convert WMV to MP4.', from: 'wmv', to: 'mp4' },
  { id: 'webm-to-mp4', title: 'WEBM to MP4', category: 'Video', icon: Film, description: 'Convert WEBM to MP4.', from: 'webm', to: 'mp4' },
  { id: 'mp4-to-gif', title: 'MP4 to GIF', category: 'Video', icon: Film, description: 'Convert MP4 video to GIF animation.', from: 'mp4', to: 'gif' },
  { id: 'avi-to-mov', title: 'AVI to MOV', category: 'Video', icon: Film, description: 'Convert AVI to MOV.', from: 'avi', to: 'mov' },

  // --- Ebook Conversions ---
  { id: 'epub-to-mobi', title: 'EPUB to MOBI', category: 'Ebook', icon: Book, description: 'Convert EPUB to MOBI.', from: 'epub', to: 'mobi' },
  { id: 'mobi-to-epub', title: 'MOBI to EPUB', category: 'Ebook', icon: Book, description: 'Convert MOBI to EPUB.', from: 'mobi', to: 'epub' },
  { id: 'epub-to-azw3', title: 'EPUB to AZW3', category: 'Ebook', icon: Book, description: 'Convert EPUB to Kindle AZW3.', from: 'epub', to: 'azw3' },
  { id: 'docx-to-epub', title: 'DOCX to EPUB', category: 'Ebook', icon: Book, description: 'Convert DOCX to EPUB.', from: 'docx', to: 'epub' },
  { id: 'html-to-epub', title: 'HTML to EPUB', category: 'Ebook', icon: Book, description: 'Convert HTML to EPUB.', from: 'html', to: 'epub' },

  // --- Edit PDF ---
  { id: 'rotate-pdf', title: 'Rotate PDF', category: 'Edit PDF', icon: RefreshCw, description: 'Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once!', from: 'pdf' },
  { id: 'add-page-numbers', title: 'Page numbers', category: 'Edit PDF', icon: Type, description: 'Add page numbers into PDFs with ease. Choose your positions, dimensions, typography.', from: 'pdf' },
  { id: 'add-watermark', title: 'Add Watermark', category: 'Edit PDF', icon: Type, description: 'Stamp an image or text over your PDF in seconds. Choose the typography, transparency and position.', from: 'pdf' },
  { id: 'edit-pdf', title: 'Edit PDF', category: 'Edit PDF', icon: PenTool, description: 'Add text, images, shapes or freehand annotations to a PDF document.', from: 'pdf', comingSoon: true },
  { id: 'crop-pdf', title: 'Crop PDF', category: 'Edit PDF', icon: Crop, description: 'Crop margins of PDF documents or select specific areas.', from: 'pdf', comingSoon: true },

  // --- PDF Security ---
  { id: 'unlock-pdf', title: 'Unlock PDF', category: 'PDF Security', icon: Unlock, description: 'Remove PDF password security, giving you the freedom to use your PDFs as you want.', from: 'pdf', comingSoon: true },
  { id: 'protect-pdf', title: 'Protect PDF', category: 'PDF Security', icon: Lock, description: 'Protect PDF files with a password. Encrypt PDF documents to prevent unauthorized access.', from: 'pdf', comingSoon: true },
  { id: 'sign-pdf', title: 'Sign PDF', category: 'PDF Security', icon: PenTool, description: 'Sign yourself or request electronic signatures from others.', from: 'pdf', comingSoon: true },
  { id: 'redact-pdf', title: 'Redact PDF', category: 'PDF Security', icon: Shield, description: 'Redact text and graphics to permanently remove sensitive information from a PDF.', from: 'pdf', comingSoon: true },
  { id: 'compare-pdf', title: 'Compare PDF', category: 'PDF Security', icon: Layers, description: 'Show a side-by-side document comparison and easily spot changes between different file versions.', from: 'pdf', comingSoon: true },

  // --- Special ---
  { id: 'image-to-text', title: 'Image to Text (OCR)', category: 'OCR', icon: Eye, description: 'Extract text from images using OCR.', from: 'image', to: 'txt' },
  { id: 'speech-to-text', title: 'Speech to Text', category: 'Audio', icon: Mic, description: 'Convert audio to text.', from: 'audio', to: 'txt' },
];

export const CATEGORIES = [
  'All Tools', 
  'Organize PDF', 
  'Optimize PDF', 
  'Convert to PDF', 
  'Convert from PDF', 
  'Image',
  'Document',
  'Audio',
  'Video',
  'Ebook',
  'OCR',
  'Edit PDF', 
  'PDF Security'
];
