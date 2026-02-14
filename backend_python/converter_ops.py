import io
from pdf2docx import Converter
import fitz # PyMuPDF
from reportlab.pdfgen import canvas
try:
    import pypandoc
except ImportError:
    pypandoc = None

def pdf_to_word(file):
    # pdf2docx expects a file path. We need to save to temp.
    # It's heavy but works well.
    import tempfile
    import os
    
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp_pdf:
        tmp_pdf.write(file.read())
        tmp_pdf_path = tmp_pdf.name
        
    docx_path = tmp_pdf_path.replace(".pdf", ".docx")
    
    cv = Converter(tmp_pdf_path)
    cv.convert(docx_path)
    cv.close()
    
    with open(docx_path, "rb") as f:
        output = io.BytesIO(f.read())
    
    os.remove(tmp_pdf_path)
    os.remove(docx_path)
    return output

def pdf_to_images(file):
    # Returns a ZIP of images. For now return 1st page as JPG to avoid zip complexity in this snippet
    doc = fitz.open(stream=file.read(), filetype="pdf")
    if doc.page_count < 1:
        raise Exception("Empty PDF")
    
    page = doc.load_page(0)
    pix = page.get_pixmap()
    output = io.BytesIO(pix.tobytes("jpg"))
    return output

def word_to_pdf(file):
    # Without LibreOffice/Word, this is hard.
    # Basic: extract text and print to PDF.
    try:
        from docx import Document
        document = Document(file)
        full_text = []
        for para in document.paragraphs:
            full_text.append(para.text)
        text = "\n".join(full_text)
        
        output = io.BytesIO()
        c = canvas.Canvas(output)
        y = 750
        for line in text.split('\n'):
            c.drawString(40, y, line[:100]) # simple wrap
            y -= 12
            if y < 40:
                c.showPage()
                y = 750
        c.save()
        output.seek(0)
        return output
    except Exception as e:
        # Fallback
        print(f"Word conversion failed: {e}")
        return io.BytesIO(b"Conversion failed or dependencies missing.")

def excel_to_pdf(file):
    # Simple CSV dump to PDF
    import pandas as pd
    try:
        df = pd.read_excel(file)
        text = df.to_string()
        
        output = io.BytesIO()
        c = canvas.Canvas(output)
        y = 750
        for line in text.split('\n'):
            c.setFont("Courier", 8)
            c.drawString(40, y, line[:120])
            y -= 10
            if y < 40:
                c.showPage()
                y = 750
        c.save()
        output.seek(0)
        return output
    except Exception as e:
         return io.BytesIO(b"Excel conversion failed.")
