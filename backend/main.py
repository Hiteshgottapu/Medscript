from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.api import router
import uvicorn 
import os

app = FastAPI(title="MedScript API", description="Clinical-grade Prescription Digitization", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow frontend dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix="/api/v1")

@app.get("/")
def read_root():
    return {"status": "active", "system": "MedScript API"}

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000, reload=True)
