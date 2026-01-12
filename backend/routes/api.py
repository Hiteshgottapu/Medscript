from fastapi import APIRouter, File, UploadFile
from services.ocr import ocr_service

router = APIRouter()

@router.post("/process-prescription")
async def process_prescription(file: UploadFile = File(...)):
    # Read file
    content = await file.read()
    
    # Process
    result = ocr_service.process_image(content)
    
    # Analyze/Mock Validation
    alerts = []
    if "Ibuprofen" in [m["name"] for m in result["medications"]]:
        alerts.append({"severity": "warning", "message": "Interaction risk: Ibuprofen may affect other meds."})
    
    return {
        "status": "success",
        "data": result,
        "alerts": alerts
    }
