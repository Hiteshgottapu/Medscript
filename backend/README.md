# MedScript Backend

Production-grade backend for AI-powered prescription digitization and medical validation.

## Architecture

```
backend/
├── app/
│   ├── main.py              # FastAPI application entry point
│   ├── routes/              # API endpoints (orchestration only)
│   │   ├── upload.py        # POST /api/upload
│   │   └── results.py       # GET /api/results/{id}
│   ├── services/            # Business logic layer
│   │   ├── ocr_service.py   # OCR text extraction
│   │   ├── parser_service.py # Medicine data parsing
│   │   └── validation_service.py # Prescription validation
│   ├── db/                  # Database layer
│   │   └── mongo.py         # MongoDB connection
│   └── models/              # Data models
│       └── prescription.py  # Pydantic models
├── requirements.txt
└── Dockerfile
```

## Setup

### Prerequisites
- Python 3.11+
- MongoDB instance
- Tesseract OCR installed

### Environment Variables
Create a `.env` file:
```
MONGO_URI=mongodb://localhost:27017/
```

### Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Install Tesseract OCR:
- **Windows**: Download from https://github.com/UB-Mannheim/tesseract/wiki
- **Linux**: `sudo apt-get install tesseract-ocr`
- **macOS**: `brew install tesseract`

3. Run the server:
```bash
cd app
uvicorn main:app --reload
```

## API Endpoints

### POST /api/upload
Upload and process a prescription image.

**Request:**
- Multipart form data
- Fields: `file`, `patient_id`, `patient_name`, `mobile_number`, `doctor_name`, `date`

**Response:**
```json
{
  "prescription_id": "string",
  "status": "completed",
  "message": "Prescription processed successfully"
}
```

### GET /api/results/{prescription_id}
Retrieve processed prescription data.

**Response:**
```json
{
  "prescription_id": "string",
  "patient_id": "string",
  "patient_name": "string",
  "mobile_number": "string",
  "doctor_name": "string",
  "date": "string",
  "file": {
    "filename": "string",
    "local_path": "string"
  },
  "status": "completed",
  "extracted_data": {
    "medicines": [
      {
        "name": "string",
        "dosage": "string",
        "frequency": "string",
        "duration": "string"
      }
    ]
  },
  "validation_alerts": [
    {
      "type": "string",
      "message": "string",
      "severity": "low|medium|high"
    }
  ],
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

## Docker

Build and run with Docker:
```bash
docker build -t medscript-backend .
docker run -p 8000:8000 -e MONGO_URI=your_mongo_uri medscript-backend
```

## Design Principles

- **Separation of Concerns**: Routes orchestrate, services process, database manages data
- **Type Safety**: Pydantic models throughout
- **Error Handling**: Graceful failures with proper HTTP status codes
- **Healthcare Awareness**: Validation rules for medical safety
- **Production Ready**: Clean code, no hardcoded values, proper logging
