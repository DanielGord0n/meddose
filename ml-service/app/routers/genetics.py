from fastapi import APIRouter, HTTPException
from app.models.schemas import GeneticAnalysisRequest, GeneticAnalysisResponse
from app.services.genetic_analyzer import GeneticAnalyzer
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

# Initialize genetic analyzer
genetic_analyzer = GeneticAnalyzer()

@router.post("/genetics", response_model=GeneticAnalysisResponse)
async def analyze_genetics(request: GeneticAnalysisRequest):
    """
    Analyze genetic compatibility for aptamer therapeutic
    """
    try:
        logger.info(f"Received genetic analysis request for patient with {len(request.patient.geneticMarkers)} genetic markers")
        
        # Generate analysis
        analysis = await genetic_analyzer.analyze(request)
        
        logger.info(f"Generated genetic analysis with compatibility score: {analysis.compatibility_score}")
        
        return analysis
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in genetic analysis: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail="Internal server error during genetic analysis")

@router.post("/genetics/batch")
async def analyze_genetics_batch(requests: list[GeneticAnalysisRequest]):
    """
    Batch genetic analysis for multiple patients
    """
    try:
        if len(requests) > 50:
            raise HTTPException(status_code=400, detail="Maximum 50 requests per batch")
        
        logger.info(f"Received batch genetic analysis request for {len(requests)} patients")
        
        analyses = []
        for i, request in enumerate(requests):
            try:
                analysis = await genetic_analyzer.analyze(request)
                analyses.append({
                    "index": i,
                    "success": True,
                    "analysis": analysis
                })
            except Exception as e:
                logger.error(f"Error in batch genetic analysis for request {i}: {str(e)}")
                analyses.append({
                    "index": i,
                    "success": False,
                    "error": str(e)
                })
        
        return {
            "total_requests": len(requests),
            "successful_analyses": len([a for a in analyses if a["success"]]),
            "analyses": analyses
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in batch genetic analysis: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail="Internal server error during batch genetic analysis")
