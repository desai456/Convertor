import io
import os
import tempfile
import pypandoc

def convert_ebook(file, from_format, to_format):
    with tempfile.NamedTemporaryFile(delete=False, suffix=f".{from_format}") as tmp_in:
        tmp_in.write(file.read())
        input_path = tmp_in.name
        
    output_path = input_path.replace(f".{from_format}", f".{to_format}")
    
    try:
        # Ebook conversions are best handled by Pandoc or Calibre (ebook-convert)
        # We try pandoc first
        try:
             pypandoc.convert_file(input_path, to_format, outputfile=output_path)
        except Exception as e:
             print(f"Pandoc failed: {e}")
             return None

        if os.path.exists(output_path):
            with open(output_path, "rb") as f:
                output = io.BytesIO(f.read())
            os.remove(output_path)
            return output
        return None

    finally:
        if os.path.exists(input_path): os.remove(input_path)
