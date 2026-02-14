import io
from pypdf import PdfReader, PdfWriter
import fitz  # PyMuPDF
import img2pdf
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from PIL import Image
import zipfile

def merge_pdfs(files):
    merger = PdfWriter()
    for file in files:
        merger.append(file)
    output = io.BytesIO()
    merger.write(output)
    output.seek(0)
    return output

def rotate_pdf(file, rotation=90):
    reader = PdfReader(file)
    writer = PdfWriter()
    for page in reader.pages:
        page.rotate(rotation)
        writer.add_page(page)
    output = io.BytesIO()
    writer.write(output)
    output.seek(0)
    return output

def compress_pdf(file, power=1):
    # Power: 0 (Low/Fast), 1 (Recommended), 2 (Extreme)
    try:
        doc = fitz.open(stream=file.read(), filetype="pdf")
        output = io.BytesIO()
        
        g_level = 2
        if power == 0: g_level = 1
        elif power == 1: g_level = 3
        elif power >= 2: g_level = 4
        
        # for extreme, we could also use 'clean=True' which is slower but thoroughly cleans
        doc.save(output, garbage=g_level, deflate=True, clean=(power >= 2))
        output.seek(0)
        return output
    except Exception as e:
        print(f"Compression failed: {e}")
        file.seek(0)
        return io.BytesIO(file.read())

def protect_pdf(file, password):
    if not password:
        raise ValueError("Password is required for protection")
    reader = PdfReader(file)
    writer = PdfWriter()
    writer.append_pages_from_reader(reader)
    writer.encrypt(password)
    output = io.BytesIO()
    writer.write(output)
    output.seek(0)
    return output

def unlock_pdf(file, password):
    reader = PdfReader(file)
    if reader.is_encrypted:
        success = reader.decrypt(password)
        if not success:
            raise ValueError("Incorrect password")
    writer = PdfWriter()
    writer.append_pages_from_reader(reader)
    output = io.BytesIO()
    writer.write(output)
    output.seek(0)
    return output
    
def images_to_pdf(files):
    # img2pdf is efficient but strict on formats. PIL is safer for general use.
    images = []
    for f in files:
        try:
            img = Image.open(f)
            # Handle RGBA/P modes which PDF doesn't support directly usually requires conversion
            if img.mode in ('RGBA', 'P', 'LA'):
                img = img.convert('RGB')
            images.append(img)
        except Exception as e:
            print(f"Skipping invalid image: {e}")
            continue
            
    if not images:
        raise ValueError("No valid images provided")
    
    output = io.BytesIO()
    images[0].save(output, save_all=True, append_images=images[1:], format='PDF')
    output.seek(0)
    return output

def pdf_to_images(file):
    # Returns a ZIP of images if multiple pages, or just JPG if single?
    # For simplicity, ALWAYS return ZIP if page count > 1, else JPG.
    # Update: main.py expects a single stream.
    # Let's return a ZIP always to be safe? Or detect in main? 
    # Current main.py logic: detects header.
    
    doc = fitz.open(stream=file.read(), filetype="pdf")
    if doc.page_count == 1:
        page = doc.load_page(0)
        pix = page.get_pixmap(dpi=150)
        output = io.BytesIO(pix.tobytes("jpg"))
        return output
    else:
        zip_buffer = io.BytesIO()
        with zipfile.ZipFile(zip_buffer, "a", zipfile.ZIP_DEFLATED, False) as zip_file:
            for i in range(doc.page_count):
                page = doc.load_page(i)
                pix = page.get_pixmap(dpi=150)
                img_data = pix.tobytes("jpg")
                zip_file.writestr(f"page_{i+1}.jpg", img_data)
        
        zip_buffer.seek(0)
        return zip_buffer

def add_watermark(file, text="CONFIDENTIAL"):
    # Robust watermark
    reader = PdfReader(file)
    page_0 = reader.pages[0]
    page_width = float(page_0.mediabox.width)
    page_height = float(page_0.mediabox.height)
    
    packet = io.BytesIO()
    can = canvas.Canvas(packet, pagesize=(page_width, page_height))
    can.setFont("Helvetica", 50)
    can.setFillColorRGB(0.5, 0.5, 0.5, 0.3)
    
    # Calculate center
    text_width = can.stringWidth(text, "Helvetica", 50)
    
    can.saveState()
    can.translate(page_width/2, page_height/2)
    can.rotate(45)
    can.drawCentredString(0, 0, text)
    can.restoreState()
    can.save()
    packet.seek(0)
    
    watermark_pdf = PdfReader(packet)
    watermark_page = watermark_pdf.pages[0]
    
    writer = PdfWriter()

    for page in reader.pages:
        page.merge_page(watermark_page)
        writer.add_page(page)
        
    output = io.BytesIO()
    writer.write(output)
    output.seek(0)
    return output

def add_page_numbers(file):
    reader = PdfReader(file)
    writer = PdfWriter()
    
    for i, page in enumerate(reader.pages):
        page_width = float(page.mediabox.width)
        # page_height = float(page.mediabox.height)
        
        packet = io.BytesIO()
        can = canvas.Canvas(packet, pagesize=(page_width, float(page.mediabox.height)))
        can.setFont("Helvetica", 10)
        can.drawString(page_width - 70, 20, f"Page {i+1}")
        can.save()
        packet.seek(0)
        
        num_pdf = PdfReader(packet)
        page.merge_page(num_pdf.pages[0])
        writer.add_page(page)
        
    output = io.BytesIO()
    writer.write(output)
    output.seek(0)
    return output

def split_pdf(file, page_range=None):
    """
    If page_range is provided, extract those into ONE pdf (like extract-pages).
    If None, split ALL pages into INDIVIDUAL pdfs and ZIP them.
    Note: 'extract-pages' tool usually maps to the first case. 
    'split-pdf' tool might imply "split completely" or "split by ranges".
    Our main.py logic handles page_range passing.
    """
    reader = PdfReader(file)
    
    if page_range:
        # Just extract specific pages into one file? 
        # Or split by range? Users usually mean "Extract selected pages into a new PDF".
        # Let's follow that logic.
        writer = PdfWriter()
        for i in page_range:
            if 0 <= i < len(reader.pages):
                writer.add_page(reader.pages[i])
        output = io.BytesIO()
        writer.write(output)
        output.seek(0)
        return output
    else:
        # Zip all pages
        zip_buffer = io.BytesIO()
        with zipfile.ZipFile(zip_buffer, "a", zipfile.ZIP_DEFLATED, False) as zip_file:
            for i, page in enumerate(reader.pages):
                writer = PdfWriter()
                writer.add_page(page)
                
                pdf_bytes = io.BytesIO()
                writer.write(pdf_bytes)
                pdf_bytes.seek(0)
                
                zip_file.writestr(f"page_{i+1}.pdf", pdf_bytes.getvalue())
        
        zip_buffer.seek(0)
        return zip_buffer

def remove_pages(file, pages_to_remove):
    reader = PdfReader(file)
    writer = PdfWriter()
    pages_to_remove_set = set(pages_to_remove)
    
    for i, page in enumerate(reader.pages):
        if i not in pages_to_remove_set:
            writer.add_page(page)
            
    output = io.BytesIO()
    writer.write(output)
    output.seek(0)
    return output

def extract_pages(file, pages_to_extract):
    reader = PdfReader(file)
    writer = PdfWriter()
    
    for i in pages_to_extract:
        if 0 <= i < len(reader.pages):
            writer.add_page(reader.pages[i])
            
    output = io.BytesIO()
    writer.write(output)
    output.seek(0)
    return output

def repair_pdf(file):
    # PyMuPDF repair
    try:
        doc = fitz.open(stream=file.read(), filetype="pdf")
        output = io.BytesIO()
        doc.save(output, garbage=4, deflate=True) 
        output.seek(0)
        return output
    except Exception as e:
        print(f"Repair failed: {e}")
        # Return original if fail?
        file.seek(0)
        return io.BytesIO(file.read())
