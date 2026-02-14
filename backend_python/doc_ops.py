import io
import os
import tempfile
from pdf2docx import Converter
import pypandoc
from docx import Document
import pandas as pd
from reportlab.pdfgen import canvas

def convert_doc(file, from_format, to_format):
    # Temp file handling
    with tempfile.NamedTemporaryFile(delete=False, suffix=f".{from_format}") as tmp_in:
        tmp_in.write(file.read())
        input_path = tmp_in.name
    
    output_path = input_path.replace(f".{from_format}", f".{to_format}")
    
    try:
        output = None
        
        # --- PDF to Word ---
        if from_format == "pdf" and to_format == "docx":
            # pdf2docx
            cv = Converter(input_path)
            cv.convert(output_path)
            cv.close()
            
        # --- PDF to Excel ---
        elif from_format == "pdf" and to_format == "xlsx":
            # Basic text extraction to Excel
            from pypdf import PdfReader
            import openpyxl
            
            reader = PdfReader(input_path)
            wb = openpyxl.Workbook()
            ws = wb.active
            
            for i, page in enumerate(reader.pages):
                text = page.extract_text()
                # Simple dump: One page = One Row, or just lines
                ws.append([f"Page {i+1} Content:"])
                for line in text.split('\n'):
                    ws.append([line])
                ws.append([]) # spacer
                
            wb.save(output_path)

        # --- PDF to PowerPoint ---
        elif from_format == "pdf" and "ppt" in to_format:
            # Basic text extraction to PPT
            from pypdf import PdfReader
            from pptx import Presentation
            from pptx.util import Inches, Pt
            
            reader = PdfReader(input_path)
            prs = Presentation()
            
            for i, page in enumerate(reader.pages):
                text = page.extract_text()
                slide = prs.slides.add_slide(prs.slide_layouts[1]) # Title and Content
                
                title = slide.shapes.title
                title.text = f"Page {i+1}"
                
                content = slide.placeholders[1]
                content.text = text[:1000] # Limit text per slide
                
            prs.save(output_path)

        # --- Word to PDF ---
        elif from_format in ["docx", "doc"] and to_format == "pdf":
            # ... existing logic ...
            if from_format == 'doc': 
                 # 'doc' handling is tricky on Linux/Headless without LibreOffice. 
                 # We assume generic text fallback for safety if pypandoc fails.
                 pass
                 
            # Try pypandoc first if installed
            try:
                pypandoc.convert_file(input_path, to_format, outputfile=output_path)
            except:
                # Fallback: Text extraction + ReportLab (Very basic)
                try:
                    doc = Document(input_path)
                    full_text = []
                    for para in doc.paragraphs:
                        full_text.append(para.text)
                    text = "\n".join(full_text)
                except:
                     # If docx reading fails, try reading as binary/text fallback? No, just fail gracefully.
                     text = "Could not parse document content."

                c = canvas.Canvas(output_path)
                y = 750
                for line in text.split('\n'):
                    # Simple text wrapping logic needed or it runs off page
                    c.drawString(40, y, line[:100])
                    y -= 12
                    if y < 40:
                        c.showPage()
                        y = 750
                c.save()

        # --- Excel to PDF ---
        elif from_format in ["xlsx", "xls"] and to_format == "pdf":
            # Basic DataFrame dump
            df = pd.read_excel(input_path)
            text = df.to_string()
            
            c = canvas.Canvas(output_path)
            y = 750
            c.setFont("Courier", 8)
            for line in text.split('\n'):
                c.drawString(40, y, line[:120])
                y -= 10
                if y < 40:
                    c.showPage()
                    y = 750
            c.save()

        # --- General via Pandoc (if installed) ---
        else:
             # Try pandoc for anything else (ODT, RTF, HTML, XML, Markdown)
             try:
                 pypandoc.convert_file(input_path, to_format, outputfile=output_path)
             except OSError:
                 # If pandoc missing, check if it's text-based
                 if from_format in ['txt', 'md', 'markdown', 'csv', 'xml', 'html']:
                      # Just read text and save as PDF
                      with open(input_path, 'r', encoding='utf-8', errors='ignore') as f:
                          text = f.read()
                      c = canvas.Canvas(output_path)
                      y = 750
                      c.setFont("Helvetica", 10)
                      for line in text.splitlines():
                          c.drawString(40, y, line[:100])
                          y -= 12
                          if y < 40: c.showPage(); y=750
                      c.save()
                 else:
                      raise Exception("Server dependency (Pandoc) missing for this conversion.")

        if os.path.exists(output_path):
            with open(output_path, "rb") as f:
                output = io.BytesIO(f.read())
            # Cleanup output
            try:
                os.remove(output_path)
            except: pass
            
        return output
        
    except Exception as e:
        print(f"Doc conversion failed: {e}")
        return None
    finally:
        if os.path.exists(input_path): 
            try: os.remove(input_path)
            except: pass
