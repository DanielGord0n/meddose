import numpy as np
import pandas as pd
from typing import Dict, List, Any
import logging
from app.models.schemas import (
    DosagePredictionRequest, 
    DosagePredictionResponse, 
    DosageRecommendation, 
    DurationRecommendation,
    Factor
)

logger = logging.getLogger(__name__)

class DosagePredictor:
    """
    Machine Learning service for predicting optimal aptamer dosages
    This is a prototype implementation with mock ML models
    """
    
    def __init__(self):
        self.algorithm = "AptamerML-Ensemble-v1.0"
        self.version = "1.0.0"
        self.model_loaded = True
        logger.info("DosagePredictor initialized")
    
    async def predict(self, request: DosagePredictionRequest) -> DosagePredictionResponse:
        """
        Predict optimal dosage based on patient data and aptamer properties
        """
        try:
            # Extract features from request
            features = self._extract_features(request)
            
            # Calculate base dosage using patient characteristics
            base_dosage = self._calculate_base_dosage(features)
            
            # Apply genetic adjustments
            genetic_adjustment = self._calculate_genetic_adjustment(features)
            
            # Apply medical history adjustments
            medical_adjustment = self._calculate_medical_adjustment(features)
            
            # Apply aptamer-specific adjustments
            aptamer_adjustment = self._calculate_aptamer_adjustment(features)
            
            # Calculate final dosage
            final_dosage = base_dosage * genetic_adjustment * medical_adjustment * aptamer_adjustment
            
            # Determine dosage unit based on route and aptamer type
            dosage_unit = self._determine_dosage_unit(
                request.treatment.route, 
                request.aptamer.type,
                request.patient.weight
            )
            
            # Generate frequency recommendation
            frequency = self._determine_frequency(features)
            
            # Generate duration recommendation
            duration = self._determine_duration(features)
            
            # Calculate confidence score
            confidence = self._calculate_confidence(features)
            
            # Generate factors that influenced the prediction
            factors = self._generate_factors(
                genetic_adjustment, 
                medical_adjustment, 
                aptamer_adjustment
            )
            
            # Generate warnings and recommendations
            warnings = self._generate_warnings(features)
            recommendations = self._generate_recommendations(features)
            
            return DosagePredictionResponse(
                algorithm=self.algorithm,
                version=self.version,
                dosage=DosageRecommendation(
                    amount=round(final_dosage, 2),
                    unit=dosage_unit
                ),
                frequency=frequency,
                duration=duration,
                confidence=confidence,
                factors=factors,
                aptamerName=f"{request.aptamer.type} Aptamer for {request.aptamer.targetProtein}",
                warnings=warnings,
                recommendations=recommendations
            )
            
        except Exception as e:
            logger.error(f"Error in dosage prediction: {str(e)}")
            raise
    
    def _extract_features(self, request: DosagePredictionRequest) -> Dict[str, Any]:
        """Extract and normalize features from the request"""
        patient = request.patient
        aptamer = request.aptamer
        treatment = request.treatment
        
        # Calculate BMI
        height_m = patient.height / 100
        bmi = patient.weight / (height_m ** 2)
        
        # Count significant genetic markers
        significant_markers = len([
            marker for marker in patient.geneticMarkers 
            if marker.significance in ['pathogenic', 'likely_pathogenic']
        ])
        
        # Count active medical conditions
        active_conditions = len([
            condition for condition in patient.medicalHistory 
            if condition.status == 'active'
        ])
        
        # Count current medications
        medication_count = len(patient.currentMedications)
        
        # Count severe allergies
        severe_allergies = len([
            allergy for allergy in patient.allergies 
            if allergy.severity == 'severe'
        ])
        
        return {
            'age': patient.age,
            'weight': patient.weight,
            'height': patient.height,
            'bmi': bmi,
            'gender': patient.gender.value,
            'significant_genetic_markers': significant_markers,
            'active_medical_conditions': active_conditions,
            'medication_count': medication_count,
            'severe_allergies': severe_allergies,
            'aptamer_type': aptamer.type.value,
            'route': treatment.route.value,
            'target_protein': aptamer.targetProtein
        }
    
    def _calculate_base_dosage(self, features: Dict[str, Any]) -> float:
        """Calculate base dosage using patient characteristics"""
        # Base calculation using weight-based dosing
        weight = features['weight']
        age = features['age']
        
        # Standard mg/kg dosing with age adjustments
        if age < 18:
            base_dose_per_kg = 0.8  # Pediatric dose
        elif age > 65:
            base_dose_per_kg = 0.6  # Geriatric dose
        else:
            base_dose_per_kg = 1.0  # Adult dose
        
        # BMI adjustment
        bmi = features['bmi']
        if bmi > 30:  # Obese
            bmi_adjustment = 1.2
        elif bmi < 18.5:  # Underweight
            bmi_adjustment = 0.8
        else:
            bmi_adjustment = 1.0
        
        return weight * base_dose_per_kg * bmi_adjustment
    
    def _calculate_genetic_adjustment(self, features: Dict[str, Any]) -> float:
        """Calculate dosage adjustment based on genetic factors"""
        significant_markers = features['significant_genetic_markers']
        
        # More genetic risk factors = lower initial dose
        if significant_markers == 0:
            return 1.0
        elif significant_markers <= 2:
            return 0.9
        elif significant_markers <= 4:
            return 0.8
        else:
            return 0.7
    
    def _calculate_medical_adjustment(self, features: Dict[str, Any]) -> float:
        """Calculate dosage adjustment based on medical history"""
        active_conditions = features['active_medical_conditions']
        medication_count = features['medication_count']
        severe_allergies = features['severe_allergies']
        
        # Start with base adjustment
        adjustment = 1.0
        
        # Active medical conditions
        if active_conditions > 0:
            adjustment *= (1.0 - (active_conditions * 0.05))  # 5% reduction per condition
        
        # Drug interactions (more medications = more caution)
        if medication_count > 0:
            adjustment *= (1.0 - (medication_count * 0.02))  # 2% reduction per medication
        
        # Severe allergies
        if severe_allergies > 0:
            adjustment *= 0.85  # 15% reduction for allergy history
        
        return max(adjustment, 0.5)  # Don't go below 50% of base dose
    
    def _calculate_aptamer_adjustment(self, features: Dict[str, Any]) -> float:
        """Calculate dosage adjustment based on aptamer properties"""
        aptamer_type = features['aptamer_type']
        route = features['route']
        
        # Aptamer type adjustments
        type_adjustments = {
            'DNA': 1.0,
            'RNA': 0.9,  # RNA aptamers may be less stable
            'peptide': 1.1   # Peptide aptamers may need higher doses
        }
        
        # Route adjustments
        route_adjustments = {
            'intravenous': 1.0,
            'subcutaneous': 1.2,
            'intramuscular': 1.1,
            'oral': 2.0,  # Much higher dose needed for oral bioavailability
            'topical': 1.5
        }
        
        type_adj = type_adjustments.get(aptamer_type, 1.0)
        route_adj = route_adjustments.get(route, 1.0)
        
        return type_adj * route_adj
    
    def _determine_dosage_unit(self, route: str, aptamer_type: str, weight: float) -> str:
        """Determine appropriate dosage unit"""
        if route == 'oral':
            return 'mg'
        elif weight < 10:  # Pediatric
            return 'μg/kg'
        else:
            return 'mg/kg' if route in ['intravenous', 'subcutaneous', 'intramuscular'] else 'mg'
    
    def _determine_frequency(self, features: Dict[str, Any]) -> str:
        """Determine dosing frequency"""
        aptamer_type = features['aptamer_type']
        route = features['route']
        age = features['age']
        
        # Base frequency on aptamer half-life and route
        if route == 'intravenous':
            if aptamer_type == 'RNA':
                return 'every 8 hours'  # RNA less stable
            else:
                return 'every 12 hours'
        elif route in ['subcutaneous', 'intramuscular']:
            return 'once daily'
        elif route == 'oral':
            return 'twice daily'
        else:  # topical
            return 'every 6 hours'
    
    def _determine_duration(self, features: Dict[str, Any]) -> DurationRecommendation:
        """Determine treatment duration"""
        active_conditions = features['active_medical_conditions']
        
        # Duration based on condition severity
        if active_conditions <= 1:
            return DurationRecommendation(value=7, unit='days')
        elif active_conditions <= 3:
            return DurationRecommendation(value=14, unit='days')
        else:
            return DurationRecommendation(value=3, unit='weeks')
    
    def _calculate_confidence(self, features: Dict[str, Any]) -> float:
        """Calculate prediction confidence score"""
        confidence = 0.9  # Base confidence
        
        # Reduce confidence for complex cases
        if features['significant_genetic_markers'] > 3:
            confidence -= 0.1
        
        if features['active_medical_conditions'] > 3:
            confidence -= 0.1
        
        if features['medication_count'] > 5:
            confidence -= 0.05
        
        if features['age'] < 18 or features['age'] > 75:
            confidence -= 0.05
        
        return max(confidence, 0.5)
    
    def _generate_factors(self, genetic_adj: float, medical_adj: float, aptamer_adj: float) -> List[Factor]:
        """Generate factors that influenced the prediction"""
        factors = []
        
        if genetic_adj < 1.0:
            factors.append(Factor(
                name="Genetic Risk Factors",
                impact="decrease",
                weight=abs(1.0 - genetic_adj)
            ))
        
        if medical_adj < 1.0:
            factors.append(Factor(
                name="Medical Comorbidities",
                impact="decrease",
                weight=abs(1.0 - medical_adj)
            ))
        
        if aptamer_adj > 1.0:
            factors.append(Factor(
                name="Route of Administration",
                impact="increase",
                weight=aptamer_adj - 1.0
            ))
        
        return factors
    
    def _generate_warnings(self, features: Dict[str, Any]) -> List[str]:
        """Generate safety warnings"""
        warnings = []
        
        if features['severe_allergies'] > 0:
            warnings.append("Patient has history of severe allergic reactions - monitor closely")
        
        if features['significant_genetic_markers'] > 3:
            warnings.append("Multiple significant genetic variants detected - consider pharmacogenetic consultation")
        
        if features['medication_count'] > 5:
            warnings.append("Patient on multiple medications - check for drug interactions")
        
        if features['age'] > 75:
            warnings.append("Elderly patient - monitor for enhanced sensitivity")
        
        return warnings
    
    def _generate_recommendations(self, features: Dict[str, Any]) -> List[str]:
        """Generate clinical recommendations"""
        recommendations = []
        
        recommendations.append("Monitor patient for therapeutic response and adverse effects")
        recommendations.append("Consider dose adjustment based on clinical response")
        
        if features['route'] == 'oral':
            recommendations.append("Take with food to improve absorption")
        
        if features['aptamer_type'] == 'RNA':
            recommendations.append("Store medication in refrigerator to maintain stability")
        
        return recommendations
