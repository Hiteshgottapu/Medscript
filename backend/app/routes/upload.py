"""
Upload route for prescription processing.
Orchestrates file upload, OCR, parsing, and validation services.
"""
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from datetime import datetime
import os
import uuid

from app.db.mongo import prescriptions_collection
from app.services.ocr_service import extract_text
from app.services.parser_service import parse_prescription
from app.services.validation_service import validate_prescription
from app.models.prescription import PrescriptionDocument, FileInfo, ExtractedData, Medicine, ValidationAlert

router = APIRouter()

# Ensure uploads directory exists
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/upload")
async def upload_prescription(
    file: UploadFile = File(...),
    patient_id: str = Form(...),
    patient_name: str = Form(...),
    mobile_number: str = Form(...),
    doctor_name: str = Form(...),
    date: str = Form(...)
):
    """
    Upload and process a prescription image.
    
    Workflow:
    1. Save uploaded file
    2. Create MongoDB record with status='processing'
    3. Run OCR service
    4. Run parser service
    5. Run validation service
    6. Update MongoDB with results and status='completed'
    
    Returns:
        prescription_id: Unique identifier for the prescription
    """
    try:
        # Generate unique filename
        file_extension = os.path.splitext(file.filename)[1]
        unique_filename = f"{uuid.uuid4()}{file_extension}"
        file_path = os.path.join(UPLOAD_DIR, unique_filename)
        
        # Save file to local storage
        with open(file_path, "wb") as f:
            content = await file.read()
            f.write(content)
        
        # Create initial prescription document
        prescription_doc = {
            "patient_id": patient_id,
            "patient_name": patient_name,
            "mobile_number": mobile_number,
            "doctor_name": doctor_name,
            "date": date,
            "file": {
                "filename": file.filename,
                "local_path": file_path
            },
            "status": "processing",
            "extracted_data": {"medicines": []},
            "validation_alerts": [],
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        
        # Insert into MongoDB
        result = prescriptions_collection.insert_one(prescription_doc)
        prescription_id = str(result.inserted_id)
        
        try:
            # Step 1: OCR Service - Extract text from image
            extracted_text = extract_text(file_path)
            
            # Step 2: Parser Service - Extract structured medicine data
            parsed_data = parse_prescription(extracted_text)
            
            # Step 3: Validation Service - Validate prescription data
            validation_alerts = validate_prescription(parsed_data['medicines'])
            
            # Update MongoDB with results
            prescriptions_collection.update_one(
                {"_id": result.inserted_id},
                {
                    "$set": {
                        "extracted_data": parsed_data,
                        "validation_alerts": validation_alerts,
                        "status": "completed",
                        "updated_at": datetime.utcnow()
                    }
                }
            )
            
        except Exception as processing_error:
            # Update status to failed if processing fails
            prescriptions_collection.update_one(
                {"_id": result.inserted_id},
                {
                    "$set": {
                        "status": "failed",
                        "updated_at": datetime.utcnow()
                    }
                }
            )
            raise HTTPException(
                status_code=500,
                detail=f"Processing failed: {str(processing_error)}"
            )
        
        return {
            "prescription_id": prescription_id,
            "status": "completed",
            "message": "Prescription processed successfully"
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Upload failed: {str(e)}"
        )
