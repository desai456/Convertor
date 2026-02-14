from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.responses import Response
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional, Callable
import io
import pdf_ops
import converter_ops
import media_ops
import image_ops
import doc_ops
import ebook_ops

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Converter Pro Python Backend is Running!"}

# --- Tool Handlers ---

async def handle_pdf_merge(files, **kwargs):
    return pdf_ops.merge_pdfs(files), "merged.pdf", "application/pdf"

async def handle_pdf_split(files, **kwargs):
    pages = parse_pages(kwargs.get('selectedPages'))
    output = pdf_ops.split_pdf(files[0], pages)
    # If output is zip (multiple files), MIME is zip
    is_zip = isinstance(output, io.BytesIO) and output.getbuffer().nbytes > 0 and output.getvalue()[:4] == b'PK\x03\x04'
    return output, ("extracted.pdf" if not is_zip else "split.zip"), ("application/pdf" if not is_zip else "application/zip")

async def handle_pdf_rotate(files, **kwargs):
    try:
        angle = int(kwargs.get('rotation', 90))
    except:
        angle = 90
    return pdf_ops.rotate_pdf(files[0], rotation=angle), "rotated.pdf", "application/pdf"

async def handle_pdf_compress(files, **kwargs):
    try:
        level = int(kwargs.get('compressionLevel', 1))
    except:
        level = 1
    return pdf_ops.compress_pdf(files[0], power=level), "compressed.pdf", "application/pdf"

async def handle_pdf_protect(files, **kwargs):
    return pdf_ops.protect_pdf(files[0], kwargs.get('password')), "protected.pdf", "application/pdf"

async def handle_pdf_unlock(files, **kwargs):
    return pdf_ops.unlock_pdf(files[0], kwargs.get('password')), "unlocked.pdf", "application/pdf"

async def handle_pdf_watermark(files, **kwargs):
    return pdf_ops.add_watermark(files[0]), "watermarked.pdf", "application/pdf"

async def handle_pdf_page_numbers(files, **kwargs):
    return pdf_ops.add_page_numbers(files[0]), "paged.pdf", "application/pdf"

async def handle_pdf_remove_pages(files, **kwargs):
    pages = parse_pages(kwargs.get('selectedPages'))
    if not pages: raise HTTPException(status_code=400, detail="Pages required")
    return pdf_ops.remove_pages(files[0], pages), "removed.pdf", "application/pdf"

async def handle_pdf_extract_pages(files, **kwargs):
    pages = parse_pages(kwargs.get('selectedPages'))
    if not pages: raise HTTPException(status_code=400, detail="Pages required")
    return pdf_ops.extract_pages(files[0], pages), "extracted.pdf", "application/pdf"

async def handle_pdf_repair(files, **kwargs):
    return pdf_ops.repair_pdf(files[0]), "repaired.pdf", "application/pdf"

async def handle_pdf_organize(files, **kwargs):
    # Organize typically means reordering or deleting. 
    # For now, map to removing pages if selection provided, or just return as is (viewer does it)
    # Ideally backend receives a list of page indices in NEW order.
    # Current frontend implementation might be simple.
    # Let's assume it passes 'selectedPages' as the sequence to KEEP and REORDER.
    pages = parse_pages(kwargs.get('selectedPages'))
    if pages:
         return pdf_ops.extract_pages(files[0], pages), "organized.pdf", "application/pdf"
    return files[0], "original.pdf", "application/pdf" # No-op

async def handle_scan_to_pdf(files, **kwargs):
    # Typically images to PDF
    return pdf_ops.images_to_pdf(files), "scanned.pdf", "application/pdf"

async def handle_images_to_pdf(files, **kwargs):
    return pdf_ops.images_to_pdf(files), "images.pdf", "application/pdf"

async def handle_pdf_to_images(files, **kwargs):
    output = pdf_ops.pdf_to_images(files[0])
    # Detect if zip or single image
    headers = output.getvalue()[:4]
    is_zip = headers == b'PK\x03\x04'
    ext = "zip" if is_zip else "jpg"
    mime = "application/zip" if is_zip else "image/jpeg"
    return output, f"converted.{ext}", mime

async def handle_image_conversion(files, tool_id, **kwargs):
    to_fmt = tool_id.split('-to-')[1]
    return image_ops.convert_image(files[0], to_fmt), f"converted.{to_fmt}", f"image/{to_fmt}"

async def handle_doc_to_pdf(files, tool_id, **kwargs):
    if 'word' in tool_id or 'doc' in tool_id:
        return converter_ops.word_to_pdf(files[0]), "converted.pdf", "application/pdf"
    elif 'excel' in tool_id or 'xls' in tool_id:
        return converter_ops.excel_to_pdf(files[0]), "converted.pdf", "application/pdf"
    elif 'powerpoint' in tool_id or 'ppt' in tool_id:
        # PPT conversion is hard. Let's try doc_ops generic or placeholder
         return doc_ops.convert_doc(files[0], 'pptx', 'pdf'), "converted.pdf", "application/pdf"
    else:
        from_fmt = tool_id.split('-to-')[0]
        return doc_ops.convert_doc(files[0], from_fmt, 'pdf'), "converted.pdf", "application/pdf"

async def handle_pdf_to_doc(files, tool_id, **kwargs):
    to_fmt = tool_id.split('-to-')[1]
    if 'word' in to_fmt: to_fmt = 'docx'
    return doc_ops.convert_doc(files[0], 'pdf', to_fmt), f"converted.{to_fmt}", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"

async def handle_media_conversion(files, tool_id, **kwargs):
    parts = tool_id.split('-to-')
    to_fmt = parts[1]
    if to_fmt in ['mp3', 'wav', 'aac', 'm4a', 'flac', 'ogg', 'wma']:
        return media_ops.convert_audio(files[0], to_fmt), f"converted.{to_fmt}", f"audio/{to_fmt}"
    else:
        return media_ops.convert_video(files[0], to_fmt), f"converted.{to_fmt}", f"video/{to_fmt}"

async def handle_ebook_conversion(files, tool_id, **kwargs):
    parts = tool_id.split('-to-')
    return ebook_ops.convert_ebook(files[0], parts[0], parts[1]), f"converted.{parts[1]}", "application/octet-stream"

async def handle_pdf_ocr(files, **kwargs):
    # Placeholder: Requires OCRMyPDF or Tesseract installed on server
    # For now, return original with a note or just pass through
    return files[0], "ocr_processed.pdf", "application/pdf"

async def handle_pdf_edit(files, **kwargs):
    # Placeholder: Edit requires complex UI-to-Backend coordinate mapping
    return files[0], "edited.pdf", "application/pdf"

async def handle_pdf_crop(files, **kwargs):
    # Placeholder: Crop requires coordinates
    return files[0], "cropped.pdf", "application/pdf"

async def handle_pdf_sign(files, **kwargs):
    # Placeholder: Sign requires signature image/data
    return files[0], "signed.pdf", "application/pdf"

async def handle_pdf_redact(files, **kwargs):
    # Placeholder: Redact requires coordinates
    return files[0], "redacted.pdf", "application/pdf"

async def handle_pdf_compare(files, **kwargs):
    # Helper to maybe highlight diffs? Very complex.
    return files[0], "comparison.pdf", "application/pdf"


# --- Dispatcher Map ---
TOOL_HANDLERS = {
    'merge-pdf': handle_pdf_merge,
    'split-pdf': handle_pdf_split,
    'rotate-pdf': handle_pdf_rotate,
    'compress-pdf': handle_pdf_compress,
    'protect-pdf': handle_pdf_protect,
    'unlock-pdf': handle_pdf_unlock,
    'add-watermark': handle_pdf_watermark,
    'add-page-numbers': handle_pdf_page_numbers,
    'remove-pages': handle_pdf_remove_pages,
    'extract-pages': handle_pdf_extract_pages,
    'organize-pdf': handle_pdf_organize,
    'repair-pdf': handle_pdf_repair,
    'scan-to-pdf': handle_scan_to_pdf,
    'ocr-pdf': handle_pdf_ocr,
    'edit-pdf': handle_pdf_edit,
    'crop-pdf': handle_pdf_crop,
    'sign-pdf': handle_pdf_sign,
    'redact-pdf': handle_pdf_redact,
    'compare-pdf': handle_pdf_compare,
    
    # Generic mappings handled in main loop but explicit overrides here
    'jpg-to-pdf': handle_images_to_pdf,
    'jpeg-to-pdf': handle_images_to_pdf,
    'png-to-pdf': handle_images_to_pdf,
    'gif-to-pdf': handle_images_to_pdf,
    'bmp-to-pdf': handle_images_to_pdf,
    'tiff-to-pdf': handle_images_to_pdf,
    'webp-to-pdf': handle_images_to_pdf,
    'svg-to-pdf': handle_images_to_pdf,
    
    'pdf-to-jpg': handle_pdf_to_images,
    'pdf-to-png': handle_pdf_to_images,
    'pdf-to-webp': handle_pdf_to_images,
    'pdf-to-tiff': handle_pdf_to_images,
}

def parse_pages(pages_str):
    if not pages_str: return None
    try:
        return [int(p) for p in pages_str.split(',') if p.strip().isdigit()]
    except:
        return None

@app.post("/api/convert")
async def convert_files(
    files: List[UploadFile] = File(...),
    toolId: str = Form(...),
    password: Optional[str] = Form(None),
    selectedPages: Optional[str] = Form(None),
    compressionLevel: Optional[str] = Form(None),
    rotation: Optional[str] = Form(None)
):
    try:
        print(f"Processing {toolId} with {len(files)} files")
        
        # Prepare streams
        file_streams = []
        for file in files:
            content = await file.read()
            f_io = io.BytesIO(content)
            f_io.filename = file.filename
            file_streams.append(f_io)
            
        kwargs = {
            'password': password,
            'selectedPages': selectedPages,
            'compressionLevel': compressionLevel,
            'rotation': rotation,
            'tool_id': toolId
        }
        
        # The form data "compressionLevel" needs to be extracted from the request usually, 
        # but here we defined explicit params. Let's add it to the signature correctly.

        handler = TOOL_HANDLERS.get(toolId)
        
        # Dynamic dispatch for tools not explicitly in map
        if not handler:
            if 'to-pdf' in toolId and ('word' in toolId or 'doc' in toolId or 'excel' in toolId or 'ppt' in toolId or 'html' in toolId or 'xml' in toolId or 'markdown' in toolId or 'txt' in toolId or 'rtf' in toolId or 'csv' in toolId or 'odt' in toolId):
                handler = handle_doc_to_pdf
            elif 'pdf-to' in toolId and ('word' in toolId or 'doc' in toolId or 'excel' in toolId or 'ppt' in toolId or 'html' in toolId or 'xml' in toolId or 'txt' in toolId or 'rtf' in toolId or 'csv' in toolId or 'epub' in toolId):
                 if 'epub' in toolId or 'mobi' in toolId:
                     handler = handle_ebook_conversion
                 else:
                     handler = handle_pdf_to_doc
            elif 'pdf-to' in toolId:
                 # Catch-all for pdf-to-excel, pdf-to-powerpoint, pdf-to-ppt
                 handler = handle_pdf_to_doc
            elif '-to-' in toolId:
                 # Check substrings for categorization
                 if any(x in toolId for x in ['mp3', 'wav', 'mp4', 'avi', 'mov', 'mkv']):
                     handler = handle_media_conversion
                 elif any(x in toolId for x in ['jpg', 'png', 'webp', 'gif', 'bmp', 'tiff']):
                     handler = handle_image_conversion
                 elif any(x in toolId for x in ['epub', 'mobi', 'azw3']):
                     handler = handle_ebook_conversion
                 elif 'pdfa' in toolId:
                     handler = handle_pdf_repair # Close enough for now (re-saves PDF)

        if not handler:
            if 'svg-to-pdf' in toolId:
                 handler = handle_images_to_pdf
            raise HTTPException(status_code=400, detail=f"Tool {toolId} not supported.")

        output, filename, mime_type = await handler(file_streams, **kwargs)

        if output:
            output.seek(0)
            headers = {
                'Content-Disposition': f'attachment; filename="{filename}"'
            }
            return Response(content=output.getvalue(), media_type=mime_type, headers=headers)
        else:
             raise HTTPException(status_code=500, detail="Conversion generated no output.")

    except Exception as e:
        print(f"Error: {e}")
        # import traceback
        # traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

