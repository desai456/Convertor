import io
from PIL import Image
try:
    import pillow_heif
    # Register HEIF opener
    pillow_heif.register_heif_opener()
except ImportError:
    pillow_heif = None
    print("pillow-heif not found. HEIC conversion will fail.")

def convert_image(file, to_format="jpg"):
    try:
        # Load image
        img = Image.open(file)
        
        # Convert to RGB if necessary (e.g. RGBA to JPG)
        if to_format in ['jpg', 'jpeg'] and img.mode in ('RGBA', 'P'):
            img = img.convert('RGB')
            
        output = io.BytesIO()
        
        if to_format.lower() == 'pdf' and (img.format == 'SVG' or file.filename.lower().endswith('.svg')):
            # Pillow doesn't handle SVG well. 
            # If svglib is not available, we might fail. 
            # For now, let's try a reportlab drawing approach if svglib installed, 
            # or raise specific helpful error.
            try:
                from svglib.svglib import svg2rlg
                from reportlab.graphics import renderPDF
                drawing = svg2rlg(file)
                renderPDF.drawToFile(drawing, output)
                output.seek(0)
                return output
            except ImportError:
                 # Fallback: simple text/xml dump if completely stuck? No, that's bad.
                 # Just try Pillow one last time (requires libimagequant/other plugins) or fail
                 pass

        # Mapping formats
        save_format = to_format.upper()
        if save_format == "JPG": save_format = "JPEG"
        
        if img.mode != 'RGB' and save_format in ['JPEG', 'PDF']:
             img = img.convert('RGB')
             
        img.save(output, format=save_format)
        output.seek(0)
        return output
    except Exception as e:
        print(f"Image conversion failed: {e}")
        return None
