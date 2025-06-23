from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum

class GenderEnum(str, Enum):
    male = "male"
    female = "female"
    other = "other"

class AptamerTypeEnum(str, Enum):
    DNA = "DNA"
    RNA = "RNA"
    peptide = "peptide"

class RouteEnum(str, Enum):
    intravenous = "intravenous"
    subcutaneous = "subcutaneous"
    intramuscular = "intramuscular"
    oral = "oral"
    topical = "topical"

class BloodTypeEnum(str, Enum):
    A_positive = "A+"
    A_negative = "A-"
    B_positive = "B+"
    B_negative = "B-"
    AB_positive = "AB+"
    AB_negative = "AB-"
    O_positive = "O+"
    O_negative = "O-"

class GeneticMarker(BaseModel):
    gene: str
    variant: str
    significance: Optional[str] = None
    impact: Optional[str] = None

class MedicalCondition(BaseModel):
    condition: str
    diagnosisDate: Optional[datetime] = None
    severity: Optional[str] = None
    status: Optional[str] = None
    notes: Optional[str] = None

class Allergy(BaseModel):
    allergen: str
    reaction: Optional[str] = None
    severity: Optional[str] = None

class Medication(BaseModel):
    name: str
    dosage: Optional[str] = None
    frequency: Optional[str] = None
    startDate: Optional[datetime] = None
    prescribedBy: Optional[str] = None
    indication: Optional[str] = None

class VitalSigns(BaseModel):
    bloodPressure: Optional[Dict[str, Any]] = None
    heartRate: Optional[Dict[str, Any]] = None
    temperature: Optional[Dict[str, Any]] = None
    oxygenSaturation: Optional[Dict[str, Any]] = None

class LabResult(BaseModel):
    testName: str
    value: float
    unit: str
    referenceRange: Optional[str] = None
    status: Optional[str] = None
    testDate: Optional[datetime] = None

class RiskFactor(BaseModel):
    factor: str
    level: str
    notes: Optional[str] = None

class PatientData(BaseModel):
    age: int = Field(..., ge=0, le=150)
    weight: float = Field(..., gt=0)
    height: float = Field(..., gt=0)
    gender: GenderEnum
    bloodType: Optional[BloodTypeEnum] = None
    geneticMarkers: List[GeneticMarker] = []
    medicalHistory: List[MedicalCondition] = []
    allergies: List[Allergy] = []
    currentMedications: List[Medication] = []
    vitalSigns: Optional[VitalSigns] = None
    labResults: List[LabResult] = []
    riskFactors: List[RiskFactor] = []

class AptamerInfo(BaseModel):
    type: AptamerTypeEnum
    sequence: Optional[str] = None
    targetProtein: str

class TreatmentInfo(BaseModel):
    route: RouteEnum

class DosagePredictionRequest(BaseModel):
    patient: PatientData
    aptamer: AptamerInfo
    treatment: TreatmentInfo

class DosageRecommendation(BaseModel):
    amount: float = Field(..., gt=0)
    unit: str

class DurationRecommendation(BaseModel):
    value: int = Field(..., gt=0)
    unit: str

class Factor(BaseModel):
    name: str
    impact: str
    weight: float

class DosagePredictionResponse(BaseModel):
    algorithm: str
    version: str
    dosage: DosageRecommendation
    frequency: str
    duration: Optional[DurationRecommendation] = None
    confidence: float = Field(..., ge=0, le=1)
    factors: List[Factor] = []
    aptamerName: Optional[str] = None
    warnings: List[str] = []
    recommendations: List[str] = []

class GeneticAnalysisRequest(BaseModel):
    patient: PatientData
    aptamer: AptamerInfo

class GeneticCompatibility(BaseModel):
    gene: str
    variant: str
    compatibility: str
    impact: str
    description: str

class GeneticAnalysisResponse(BaseModel):
    compatibility_score: float = Field(..., ge=0, le=1)
    risk_level: str
    genetic_factors: List[GeneticCompatibility]
    recommendations: List[str]
    warnings: List[str]
