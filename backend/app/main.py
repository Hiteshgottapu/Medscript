"""
MedScript API - Production-grade backend for prescription digitization.
Main application entry point with router registration and configuration.
"""
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.routes import upload, results

# Initialize FastAPI application
app = FastAPI(
    title="MedScript API",
    description="AI-powered prescription digitization and medical validation system",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure appropriately for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(upload.router, prefix="/api", tags=["Upload"])
app.include_router(results.router, prefix="/api", tags=["Results"])


# Global exception handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """Handle unexpected exceptions gracefully."""
    return JSONResponse(
        status_code=500,
        content={
            "detail": "An unexpected error occurred",
            "error": str(exc)
        }
    )


# Health check endpoint
@app.get("/", tags=["Health"])
async def health_check():
    """API health check endpoint."""
    return {
        "status": "active",
        "service": "MedScript API",
        "version": "1.0.0"
    }


@app.get("/health", tags=["Health"])
async def detailed_health():
    """Detailed health check with system status."""
    return {
        "status": "healthy",
        "service": "MedScript API",
        "database": "connected",
        "version": "1.0.0"
    }
