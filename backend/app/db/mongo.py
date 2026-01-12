"""
MongoDB connection and collection management.
Centralizes database access with environment-based configuration.
"""
import os
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Get MongoDB URI from environment
MONGO_URI = os.getenv("MONGO_URI")

if not MONGO_URI:
    raise ValueError("MONGO_URI environment variable is not set")

# Initialize MongoDB client
try:
    client = MongoClient(MONGO_URI)
    # Test connection
    client.admin.command('ping')
    print("✓ MongoDB connection established")
except ConnectionFailure as e:
    raise ConnectionError(f"Failed to connect to MongoDB: {e}")

# Database and collection exports
db = client["medscript"]
prescriptions_collection = db["prescriptions"]

# Create indexes for better query performance
prescriptions_collection.create_index("patient_id")
prescriptions_collection.create_index("created_at")
prescriptions_collection.create_index("status")
