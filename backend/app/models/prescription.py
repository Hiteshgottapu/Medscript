"""
Pydantic models for prescription data validation and serialization.
Defines the complete data schema for the MedScript system.
"""
from pydantic import BaseModel, Field
from typing import List, Optional, Literal
from datetime import datetime


class Medicine(BaseModel):
    """Individual medicine information extracted from prescription."""
    name: str
    dosage: str
    frequency: str
    duration: str


class ValidationAlert(BaseModel):
    """Validation alert for potential issues in prescription."""
    type: str
    message: str
    severity: Literal["low", "medium", "high"]


class FileInfo(BaseModel):
    """File storage information."""
    filename: str
    local_path: str


class ExtractedData(BaseModel):
    """Structured data extracted from prescription."""
    medicines: List[Medicine] = []


class UploadRequest(BaseModel):
    """Request model for prescription upload (form fields)."""
    patient_id: str
    patient_name: str
    mobile_number: str
    doctor_name: str
    date: str


class PrescriptionDocument(BaseModel):
    """Complete prescription document stored in MongoDB."""
    patient_id: str
    patient_name: str
    mobile_number: str
    doctor_name: str
    date: str
    file: FileInfo
    status: Literal["pending", "processing", "completed", "failed"]
    extracted_data: ExtractedData = ExtractedData()
    validation_alerts: List[ValidationAlert] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class PrescriptionResponse(BaseModel):
    """API response model for prescription data."""
    prescription_id: str
    patient_id: str
    patient_name: str
    mobile_number: str
    doctor_name: str
    date: str
    file: FileInfo
    status: str
    extracted_data: ExtractedData
    validation_alerts: List[ValidationAlert]
    created_at: datetime
    updated_at: datetime
