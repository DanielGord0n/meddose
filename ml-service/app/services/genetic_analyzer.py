import numpy as np
from typing import Dict, List, Any
import logging
from app.models.schemas import (
    GeneticAnalysisRequest, 
    GeneticAnalysisResponse, 
    GeneticCompatibility
)

logger = logging.getLogger(__name__)

class GeneticAnalyzer:
    """
    Machine Learning service for analyzing genetic compatibility with aptamer therapeutics
    This is a prototype implementation with mock genetic analysis
    """
    
    def __init__(self):
        self.algorithm = "PharmacogenomicsML-v1.0"
        self.version = "1.0.0"
        self.model_loaded = True
        
        # Known pharmacogenetic variants and their impacts
        self.pharmacogenetic_variants = {
            'CYP2D6': {
                '*1/*1': {'activity': 'normal', 'risk': 'low'},
                '*1/*2': {'activity': 'normal', 'risk': 'low'},
                '*2/*2': {'activity': 'normal', 'risk': 'low'},
                '*1/*4': {'activity': 'intermediate', 'risk': 'medium'},
                '*4/*4': {'activity': 'poor', 'risk': 'high'},
                '*1/*10': {'activity': 'intermediate', 'risk': 'medium'},
                '*10/*10': {'activity': 'poor', 'risk': 'high'}
            },
            'CYP3A4': {
                '*1/*1': {'activity': 'normal', 'risk': 'low'},
                '*1/*22': {'activity': 'decreased', 'risk': 'medium'},
                '*22/*22': {'activity': 'poor', 'risk': 'high'}
            },
            'ABCB1': {
                'CC': {'activity': 'normal', 'risk': 'low'},
                'CT': {'activity': 'intermediate', 'risk': 'medium'},
                'TT': {'activity': 'poor', 'risk': 'high'}
            },
            'UGT1A1': {
                '*1/*1': {'activity': 'normal', 'risk': 'low'},
                '*1/*28': {'activity': 'intermediate', 'risk': 'medium'},
                '*28/*28': {'activity': 'poor', 'risk': 'high'}
            }
        }
        
        logger.info("GeneticAnalyzer initialized")
    
    async def analyze(self, request: GeneticAnalysisRequest) -> GeneticAnalysisResponse:
        """
        Analyze genetic compatibility for aptamer therapeutic
        """
        try:
            # Extract genetic features
            genetic_features = self._extract_genetic_features(request)
            
            # Analyze pharmacogenetic variants
            variant_analyses = self._analyze_pharmacogenetic_variants(request.patient.geneticMarkers)
            
            # Calculate compatibility score
            compatibility_score = self._calculate_compatibility_score(genetic_features, variant_analyses)
            
            # Determine risk level
            risk_level = self._determine_risk_level(compatibility_score, variant_analyses)
            
            # Generate genetic factors
            genetic_factors = self._generate_genetic_factors(variant_analyses)
            
            # Generate recommendations
            recommendations = self._generate_genetic_recommendations(variant_analyses, request)
            
            # Generate warnings
            warnings = self._generate_genetic_warnings(variant_analyses, request)
            
            return GeneticAnalysisResponse(
                compatibility_score=compatibility_score,
                risk_level=risk_level,
                genetic_factors=genetic_factors,
                recommendations=recommendations,
                warnings=warnings
            )
            
        except Exception as e:
            logger.error(f"Error in genetic analysis: {str(e)}")
            raise
    
    def _extract_genetic_features(self, request: GeneticAnalysisRequest) -> Dict[str, Any]:
        """Extract genetic features from the request"""
        patient = request.patient
        aptamer = request.aptamer
        
        # Count variants by significance
        pathogenic_variants = len([
            marker for marker in patient.geneticMarkers 
            if marker.significance == 'pathogenic'
        ])
        
        likely_pathogenic_variants = len([
            marker for marker in patient.geneticMarkers 
            if marker.significance == 'likely_pathogenic'
        ])
        
        # Count variants by impact
        high_impact_variants = len([
            marker for marker in patient.geneticMarkers 
            if marker.impact == 'high'
        ])
        
        # Extract pharmacogenetic genes
        pharmacogenetic_genes = [
            marker.gene for marker in patient.geneticMarkers 
            if marker.gene in ['CYP2D6', 'CYP3A4', 'CYP2C9', 'CYP2C19', 'ABCB1', 'UGT1A1']
        ]
        
        return {
            'total_variants': len(patient.geneticMarkers),
            'pathogenic_variants': pathogenic_variants,
            'likely_pathogenic_variants': likely_pathogenic_variants,
            'high_impact_variants': high_impact_variants,
            'pharmacogenetic_genes': pharmacogenetic_genes,
            'aptamer_type': aptamer.type.value,
            'target_protein': aptamer.targetProtein,
            'patient_age': patient.age,
            'patient_gender': patient.gender.value
        }
    
    def _analyze_pharmacogenetic_variants(self, genetic_markers) -> List[Dict[str, Any]]:
        """Analyze pharmacogenetically relevant variants"""
        variant_analyses = []
        
        for marker in genetic_markers:
            gene = marker.gene
            variant = marker.variant
            
            if gene in self.pharmacogenetic_variants:
                gene_variants = self.pharmacogenetic_variants[gene]
                
                # Look for exact match or similar variant
                variant_info = None
                for known_variant, info in gene_variants.items():
                    if known_variant == variant:
                        variant_info = info
                        break
                
                if not variant_info:
                    # Default to intermediate risk for unknown variants
                    variant_info = {'activity': 'unknown', 'risk': 'medium'}
                
                analysis = {
                    'gene': gene,
                    'variant': variant,
                    'activity': variant_info['activity'],
                    'risk': variant_info['risk'],
                    'significance': marker.significance or 'unknown',
                    'impact': marker.impact or 'unknown'
                }
                
                variant_analyses.append(analysis)
        
        return variant_analyses
    
    def _calculate_compatibility_score(self, genetic_features: Dict[str, Any], variant_analyses: List[Dict[str, Any]]) -> float:
        """Calculate overall genetic compatibility score"""
        base_score = 0.8  # Start with good compatibility
        
        # Adjust for pathogenic variants
        pathogenic_penalty = genetic_features['pathogenic_variants'] * 0.15
        likely_pathogenic_penalty = genetic_features['likely_pathogenic_variants'] * 0.1
        high_impact_penalty = genetic_features['high_impact_variants'] * 0.1
        
        # Adjust for pharmacogenetic variants
        pharmacogenetic_penalty = 0
        for analysis in variant_analyses:
            if analysis['risk'] == 'high':
                pharmacogenetic_penalty += 0.2
            elif analysis['risk'] == 'medium':
                pharmacogenetic_penalty += 0.1
        
        # Calculate final score
        final_score = base_score - pathogenic_penalty - likely_pathogenic_penalty - high_impact_penalty - pharmacogenetic_penalty
        
        return max(min(final_score, 1.0), 0.0)  # Clamp between 0 and 1
    
    def _determine_risk_level(self, compatibility_score: float, variant_analyses: List[Dict[str, Any]]) -> str:
        """Determine overall risk level"""
        high_risk_variants = len([a for a in variant_analyses if a['risk'] == 'high'])
        
        if compatibility_score >= 0.8 and high_risk_variants == 0:
            return 'low'
        elif compatibility_score >= 0.6 and high_risk_variants <= 1:
            return 'medium'
        else:
            return 'high'
    
    def _generate_genetic_factors(self, variant_analyses: List[Dict[str, Any]]) -> List[GeneticCompatibility]:
        """Generate detailed genetic compatibility factors"""
        genetic_factors = []
        
        for analysis in variant_analyses:
            # Generate description based on gene and variant
            description = self._generate_variant_description(analysis)
            
            # Determine compatibility level
            if analysis['risk'] == 'low':
                compatibility = 'compatible'
            elif analysis['risk'] == 'medium':
                compatibility = 'caution'
            else:
                compatibility = 'high_risk'
            
            genetic_factor = GeneticCompatibility(
                gene=analysis['gene'],
                variant=analysis['variant'],
                compatibility=compatibility,
                impact=analysis['risk'],
                description=description
            )
            
            genetic_factors.append(genetic_factor)
        
        return genetic_factors
    
    def _generate_variant_description(self, analysis: Dict[str, Any]) -> str:
        """Generate description for genetic variant"""
        gene = analysis['gene']
        variant = analysis['variant']
        activity = analysis['activity']
        risk = analysis['risk']
        
        descriptions = {
            'CYP2D6': f"CYP2D6 {variant}: {activity} metabolizer activity. May affect drug clearance.",
            'CYP3A4': f"CYP3A4 {variant}: {activity} enzyme activity. Important for drug metabolism.",
            'ABCB1': f"ABCB1 {variant}: Affects drug transport across cell membranes.",
            'UGT1A1': f"UGT1A1 {variant}: {activity} glucuronidation activity. May affect drug elimination."
        }
        
        return descriptions.get(gene, f"{gene} {variant}: Genetic variant with {risk} risk impact.")
    
    def _generate_genetic_recommendations(self, variant_analyses: List[Dict[str, Any]], request: GeneticAnalysisRequest) -> List[str]:
        """Generate genetic-based recommendations"""
        recommendations = []
        
        high_risk_variants = [a for a in variant_analyses if a['risk'] == 'high']
        medium_risk_variants = [a for a in variant_analyses if a['risk'] == 'medium']
        
        if len(high_risk_variants) > 0:
            recommendations.append("Consider alternative therapeutic approach due to high-risk genetic variants")
            recommendations.append("Implement enhanced monitoring protocol")
            
            for variant in high_risk_variants:
                if variant['gene'] in ['CYP2D6', 'CYP3A4']:
                    recommendations.append(f"Consider {variant['gene']} genotype-guided dosing")
        
        if len(medium_risk_variants) > 0:
            recommendations.append("Consider dose adjustment based on genetic profile")
            recommendations.append("Monitor for altered drug response")
        
        if len(variant_analyses) == 0:
            recommendations.append("Standard dosing protocol recommended")
            recommendations.append("Routine monitoring appropriate")
        
        # Aptamer-specific recommendations
        if request.aptamer.type.value == 'RNA':
            recommendations.append("Consider genetic factors affecting RNA stability")
        
        return recommendations
    
    def _generate_genetic_warnings(self, variant_analyses: List[Dict[str, Any]], request: GeneticAnalysisRequest) -> List[str]:
        """Generate genetic-based warnings"""
        warnings = []
        
        high_risk_genes = [a['gene'] for a in variant_analyses if a['risk'] == 'high']
        
        if 'CYP2D6' in high_risk_genes:
            warnings.append("Poor CYP2D6 metabolizer - risk of drug accumulation and toxicity")
        
        if 'ABCB1' in high_risk_genes:
            warnings.append("Altered drug transport - may affect tissue distribution")
        
        if 'UGT1A1' in high_risk_genes:
            warnings.append("Reduced glucuronidation capacity - monitor for drug accumulation")
        
        pathogenic_variants = [a for a in variant_analyses if a['significance'] == 'pathogenic']
        if len(pathogenic_variants) > 0:
            warnings.append("Pathogenic genetic variants detected - exercise extreme caution")
        
        # Age-specific warnings
        if request.patient.age < 18:
            warnings.append("Pediatric patient - genetic effects may be amplified")
        elif request.patient.age > 65:
            warnings.append("Elderly patient - consider age-related changes in gene expression")
        
        return warnings
