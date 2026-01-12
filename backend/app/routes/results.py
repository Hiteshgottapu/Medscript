"""
Results route for retrieving prescription data.
Fetches prescription by ID and returns structured data.
"""
from fastapi import APIRouter, HTTPException
from bson import ObjectId
from bson.errors import InvalidId

from app.db.mongo import prescriptions_collection
from app.models.prescription import PrescriptionResponse

router = APIRouter()


@router.get("/results/{prescription_id}")
async def get_prescription_results(prescription_id: str):
    """
    Retrieve prescription data by ID.
    
    Args:
        prescription_id: MongoDB ObjectId as string
        
    Returns:
        Complete prescription data including extracted medicines and validation alerts
        
    Raises:
        404: If prescription not found
        400: If prescription_id format is invalid
    """
    try:
        # Validate and convert prescription_id to ObjectId
        try:
            object_id = ObjectId(prescription_id)
        except InvalidId:
            raise HTTPException(
                status_code=400,
                detail="Invalid prescription ID format"
            )
        
        # Fetch prescription from MongoDB
        prescription = prescriptions_collection.find_one({"_id": object_id})
        
        if not prescription:
            raise HTTPException(
                status_code=404,
                detail="Prescription not found"
            )
        
        # Convert ObjectId to string for JSON serialization
        prescription["prescription_id"] = str(prescription.pop("_id"))
        
        # Return structured response
        return prescription
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to retrieve prescription: {str(e)}"
        )
