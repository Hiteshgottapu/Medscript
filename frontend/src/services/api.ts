/**
 * API Service for MedScript Backend
 * Handles all communication with FastAPI backend
 */

const API_BASE_URL = 'http://localhost:8000/api';

export interface PrescriptionUploadData {
    file: File;
    patient_id: string;
    patient_name: string;
    mobile_number: string;
    doctor_name: string;
    date: string;
}

export interface Medicine {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
}

export interface ValidationAlert {
    type: string;
    message: string;
    severity: 'low' | 'medium' | 'high';
}

export interface PrescriptionResponse {
    prescription_id: string;
    patient_id: string;
    patient_name: string;
    mobile_number: string;
    doctor_name: string;
    date: string;
    file: {
        filename: string;
        local_path: string;
    };
    status: string;
    extracted_data: {
        medicines: Medicine[];
    };
    validation_alerts: ValidationAlert[];
    created_at: string;
    updated_at: string;
}

/**
 * Upload prescription and process it
 */
export async function uploadPrescription(data: PrescriptionUploadData): Promise<{ prescription_id: string }> {
    const formData = new FormData();
    formData.append('file', data.file);
    formData.append('patient_id', data.patient_id);
    formData.append('patient_name', data.patient_name);
    formData.append('mobile_number', data.mobile_number);
    formData.append('doctor_name', data.doctor_name);
    formData.append('date', data.date);

    const response = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Upload failed');
    }

    return response.json();
}

/**
 * Get prescription results by ID
 */
export async function getPrescriptionResults(prescriptionId: string): Promise<PrescriptionResponse> {
    const response = await fetch(`${API_BASE_URL}/results/${prescriptionId}`);

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Failed to fetch results');
    }

    return response.json();
}
