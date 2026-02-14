import mammoth from 'mammoth';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Helper: Convert HTML string to PDF blob
const htmlToPdfBlob = async (htmlContent) => {
  return new Promise((resolve, reject) => {
    // Create a hidden container
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.top = '0';
    container.style.width = '800px'; // A4 width approx
    container.style.backgroundColor = 'white';
    container.style.padding = '20px';
    container.innerHTML = htmlContent;
    document.body.appendChild(container);

    html2canvas(container, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      const pdfBlob = pdf.output('blob');
      
      document.body.removeChild(container);
      resolve(pdfBlob);
    }).catch(reject);
  });
};

export const convertWordToPdf = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const arrayBuffer = event.target.result;
        const result = await mammoth.convertToHtml({ arrayBuffer });
        const html = result.value; // The generated HTML
        
        // Basic styling for the PDF
        const styledHtml = `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            ${html}
          </div>
        `;
        
        const pdfBlob = await htmlToPdfBlob(styledHtml);
        resolve(pdfBlob);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
};

export const convertExcelToPdf = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // Convert first sheet to HTML table
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const html = XLSX.utils.sheet_to_html(worksheet);
        
        // Styling for Excel table
        const styledHtml = `
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
          </style>
          <h2>${file.name}</h2>
          ${html}
        `;
        
        const pdfBlob = await htmlToPdfBlob(styledHtml);
        resolve(pdfBlob);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
};

export const convertPowerPointToPdf = async (file) => {
  // Client-side PPTX to PDF is extremely complex.
  // For now, we will return a mock PDF stating limitation or use a basic text extractor if possible.
  // Real implementation requires a backend or a heavy library like pptxjs which renders to canvas.
  
  return new Promise((resolve, reject) => {
     // Create a simple PDF saying it's a placeholder
     const pdf = new jsPDF();
     pdf.text("PowerPoint conversion is limited in client-side mode.", 10, 10);
     pdf.text(`File: ${file.name}`, 10, 20);
     pdf.text("Please use the 'Word to PDF' or 'Image to PDF' tools for best results.", 10, 30);
     resolve(pdf.output('blob'));
  });
};

export const convertHtmlToPdf = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const html = new TextDecoder().decode(event.target.result);
        const pdfBlob = await htmlToPdfBlob(html);
        resolve(pdfBlob);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};
