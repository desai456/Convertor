import sys
import os

print("Checking imports...")
try:
    import main
    print("SUCCESS: main.py imported")
except Exception as e:
    print(f"FAIL: main.py import failed: {e}")
    sys.exit(1)

try:
    import pdf_ops
    print("SUCCESS: pdf_ops.py imported")
except Exception as e:
    print(f"FAIL: pdf_ops.py import failed: {e}")
    sys.exit(1)

try:
    import doc_ops
    print("SUCCESS: doc_ops.py imported")
except Exception as e:
    print(f"FAIL: doc_ops.py import failed: {e}")
    sys.exit(1)

try:
    import image_ops
    print("SUCCESS: image_ops.py imported")
except Exception as e:
    print(f"FAIL: image_ops.py import failed: {e}")
    sys.exit(1)

try:
    import media_ops
    print("SUCCESS: media_ops.py imported")
except Exception as e:
    print(f"FAIL: media_ops.py import failed: {e}")
    sys.exit(1)

try:
    import ebook_ops
    print("SUCCESS: ebook_ops.py imported")
except Exception as e:
    print(f"FAIL: ebook_ops.py import failed: {e}")
    sys.exit(1)

print("\nAll modules imported successfully. Logic syntax check passed.")
