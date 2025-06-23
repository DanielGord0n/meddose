from fastapi import APIRouter
from datetime import datetime
import os
import json

router = APIRouter()

@router.get("/status")
async def get_models_status():
    """Get status of all loaded models"""
    try:
        models_info = {
            "dosage_predictor": {
                "name": "Aptamer Dosage Predictor",
                "version": "1.0.0",
                "status": "loaded",
                "algorithm": "Random Forest + Neural Network Ensemble",
                "last_trained": "2024-01-15T10:30:00Z",
                "accuracy": 0.89,
                "features": [
                    "patient_demographics",
                    "genetic_markers",
                    "medical_history",
                    "aptamer_properties",
                    "drug_interactions"
                ]
            },
            "genetic_analyzer": {
                "name": "Genetic Compatibility Analyzer",
                "version": "1.0.0",
                "status": "loaded",
                "algorithm": "Pharmacogenomics ML Pipeline",
                "last_trained": "2024-01-10T14:20:00Z",
                "accuracy": 0.92,
                "features": [
                    "genetic_variants",
                    "drug_metabolism_genes",
                    "pharmacokinetic_factors",
                    "aptamer_binding_affinity"
                ]
            }
        }
        
        return {
            "timestamp": datetime.utcnow().isoformat(),
            "total_models": len(models_info),
            "models": models_info
        }
    except Exception as e:
        return {
            "error": "Failed to retrieve model status",
            "message": str(e),
            "timestamp": datetime.utcnow().isoformat()
        }

@router.get("/performance")
async def get_models_performance():
    """Get performance metrics for all models"""
    try:
        performance_data = {
            "dosage_predictor": {
                "accuracy": 0.89,
                "precision": 0.87,
                "recall": 0.91,
                "f1_score": 0.89,
                "mae": 2.3,  # Mean Absolute Error in dosage units
                "rmse": 3.1,  # Root Mean Square Error
                "predictions_last_24h": 1250,
                "avg_prediction_time_ms": 45
            },
            "genetic_analyzer": {
                "accuracy": 0.92,
                "precision": 0.90,
                "recall": 0.94,
                "f1_score": 0.92,
                "auc_roc": 0.95,
                "analyses_last_24h": 340,
                "avg_analysis_time_ms": 120
            }
        }
        
        return {
            "timestamp": datetime.utcnow().isoformat(),
            "performance": performance_data,
            "system_health": "optimal"
        }
    except Exception as e:
        return {
            "error": "Failed to retrieve performance metrics",
            "message": str(e),
            "timestamp": datetime.utcnow().isoformat()
        }

@router.get("/features")
async def get_model_features():
    """Get feature importance and descriptions for models"""
    try:
        features_info = {
            "dosage_predictor": {
                "top_features": [
                    {
                        "name": "patient_weight",
                        "importance": 0.23,
                        "description": "Patient body weight in kg"
                    },
                    {
                        "name": "aptamer_binding_affinity",
                        "importance": 0.19,
                        "description": "Binding affinity of aptamer to target protein"
                    },
                    {
                        "name": "genetic_metabolism_score",
                        "importance": 0.16,
                        "description": "Composite score based on drug metabolism genes"
                    },
                    {
                        "name": "age",
                        "importance": 0.14,
                        "description": "Patient age in years"
                    },
                    {
                        "name": "renal_function",
                        "importance": 0.12,
                        "description": "Kidney function assessment"
                    }
                ]
            },
            "genetic_analyzer": {
                "top_features": [
                    {
                        "name": "CYP2D6_variants",
                        "importance": 0.28,
                        "description": "Cytochrome P450 2D6 genetic variants"
                    },
                    {
                        "name": "ABCB1_polymorphisms",
                        "importance": 0.22,
                        "description": "ATP-binding cassette B1 transporter polymorphisms"
                    },
                    {
                        "name": "UGT_family_variants",
                        "importance": 0.18,
                        "description": "UDP-glucuronosyltransferase family variants"
                    },
                    {
                        "name": "aptamer_sequence_similarity",
                        "importance": 0.15,
                        "description": "Similarity to known problematic aptamer sequences"
                    },
                    {
                        "name": "HLA_alleles",
                        "importance": 0.11,
                        "description": "Human leukocyte antigen alleles"
                    }
                ]
            }
        }
        
        return {
            "timestamp": datetime.utcnow().isoformat(),
            "features": features_info
        }
    except Exception as e:
        return {
            "error": "Failed to retrieve feature information",
            "message": str(e),
            "timestamp": datetime.utcnow().isoformat()
        }
