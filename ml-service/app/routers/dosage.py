from fastapi import APIRouter, HTTPException
from app.models.schemas import DosagePredictionRequest, DosagePredictionResponse
from app.services.dosage_predictor import DosagePredictor
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

# Initialize dosage predictor
dosage_predictor = DosagePredictor()

@router.post("/dosage", response_model=DosagePredictionResponse)
async def predict_dosage(request: DosagePredictionRequest):
    """
    Predict optimal dosage for aptamer therapeutic based on patient data
    """
    try:
        logger.info(f"Received dosage prediction request for patient age {request.patient.age}")
        
        # Validate request
        if request.patient.age < 0 or request.patient.age > 150:
            raise HTTPException(status_code=400, detail="Invalid patient age")
        
        if request.patient.weight <= 0:
            raise HTTPException(status_code=400, detail="Invalid patient weight")
        
        # Generate prediction
        prediction = await dosage_predictor.predict(request)
        
        logger.info(f"Generated dosage prediction: {prediction.dosage.amount} {prediction.dosage.unit}")
        
        return prediction
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in dosage prediction: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail="Internal server error during dosage prediction")

@router.post("/dosage/batch")
async def predict_dosage_batch(requests: list[DosagePredictionRequest]):
    """
    Batch prediction for multiple patients
    """
    try:
        if len(requests) > 100:
            raise HTTPException(status_code=400, detail="Maximum 100 requests per batch")
        
        logger.info(f"Received batch dosage prediction request for {len(requests)} patients")
        
        predictions = []
        for i, request in enumerate(requests):
            try:
                prediction = await dosage_predictor.predict(request)
                predictions.append({
                    "index": i,
                    "success": True,
                    "prediction": prediction
                })
            except Exception as e:
                logger.error(f"Error in batch prediction for request {i}: {str(e)}")
                predictions.append({
                    "index": i,
                    "success": False,
                    "error": str(e)
                })
        
        return {
            "total_requests": len(requests),
            "successful_predictions": len([p for p in predictions if p["success"]]),
            "predictions": predictions
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in batch dosage prediction: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail="Internal server error during batch prediction")
