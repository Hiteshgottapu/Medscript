import random

class OCRService:
    def process_image(self, file_bytes):
        # Mock OCR processing
        # In a real app, this would call AWS Textract, Google Vision, or a custom model
        
        # Simulating processing time
        import time
        time.sleep(1) 
        
        return {
            "doctor": "Dr. Sarah Smith",
            "patient": "John Doe",
            "date": "2024-01-10",
            "medications": [
                {"name": "Amoxicillin", "dosage": "500mg", "frequency": "3x daily", "duration": "7 days"},
                {"name": "Ibuprofen", "dosage": "400mg", "frequency": "As needed", "duration": "3 days"}
            ],
            "confidence": 0.98
        }

ocr_service = OCRService()
