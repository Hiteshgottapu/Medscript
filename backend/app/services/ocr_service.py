"""
OCR service for extracting text from prescription images.
Uses Tesseract OCR with image preprocessing for better accuracy.
"""
import pytesseract
from PIL import Image, ImageEnhance, ImageFilter
import os


def extract_text(file_path: str) -> str:
    """
    Extract text from prescription image using OCR.
    
    Args:
        file_path: Absolute path to the image file
        
    Returns:
        Extracted text as string
        
    Raises:
        FileNotFoundError: If image file doesn't exist
        Exception: If OCR processing fails
    """
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"Image file not found: {file_path}")
    
    try:
        # Open and preprocess image
        image = Image.open(file_path)
        
        # Convert to grayscale
        image = image.convert('L')
        
        # Enhance contrast
        enhancer = ImageEnhance.Contrast(image)
        image = enhancer.enhance(2.0)
        
        # Apply slight sharpening
        image = image.filter(ImageFilter.SHARPEN)
        
        # Perform OCR
        text = pytesseract.image_to_string(image, lang='eng')
        
        return text.strip()
        
    except Exception as e:
        raise Exception(f"OCR processing failed: {str(e)}")
