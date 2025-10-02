export interface User {
  id: number;
  username: string;
  email: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  token_type: string;
  user_id: number;
  email: string;
  username: string;
  message: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  token_type: string;
  user_id: number;
  email: string;
  username: string;
  message: string;
}

export interface HealthRiskAssessmentRequest {
  age: number;
  sex: string;
  height: number;
  weight: number;
  bmi: number;
  hereditary_diseases: string[];
  number_of_dependents: number;
  is_smoker: boolean;
  city: string;
  blood_pressure: string;
  has_diabetes: string;
  regular_exercise: string;
  job_title: string;
  userId: number;
}

// Keep the original interface for form handling
export interface HealthRiskAssessmentFormData {
  age: number;
  gender: string;
  height: number;
  weight: number;
  smokingStatus: string;
  alcoholConsumption: string;
  exerciseFrequency: string;
  dietQuality: string;
  sleepHours: number;
  stressLevel: string;
  bloodPressure: string;
  cholesterolLevel: string;
  bloodSugarLevel: string;
  familyHistoryHeartDisease: boolean;
  familyHistoryDiabetes: boolean;
  familyHistoryCancer: boolean;
  hereditaryDiseases: string[];
  chronicConditions: string;
  currentMedications: string;
  previousSurgeries: string;
  allergies: string;
  vaccinationStatus: string;
  mentalHealthStatus: string;
  userId: number;
}

export interface HealthRiskAssessmentResponse {
  id: number;
  age: number;
  sex: string;
  weight: number;
  height: number;
  bmi: number;
  hereditary_diseases: string[];
  number_of_dependents: number;
  is_smoker: boolean;
  city: string;
  blood_pressure: string;
  has_diabetes: string;
  regular_exercise: string;
  job_title: string;
  risk_score: number;
  risk_category: string;
  created_at: string;
  updated_at: string;
  score: number;
  suggestions: string[];

  // Computed fields for backward compatibility
  overallRiskScore?: number;
  heartDiseaseRisk?: number;
  diabetesRisk?: number;
  cancerRisk?: number;
  riskCategory: string;
  assessmentDate?: string;
  
  // Legacy fields for form display compatibility
  gender?: string;
  smokingStatus?: string;
  alcoholConsumption?: string;
  exerciseFrequency?: string;
  dietQuality?: string;
  sleepHours?: number;
  stressLevel?: string;
  bloodPressure?: string;
  cholesterolLevel?: string;
  bloodSugarLevel?: string;
  familyHistoryHeartDisease?: boolean;
  familyHistoryDiabetes?: boolean;
  familyHistoryCancer?: boolean;
  hereditaryDiseases?: string[];
  chronicConditions?: string;
  currentMedications?: string;
  previousSurgeries?: string;
  allergies?: string;
  vaccinationStatus?: string;
  mentalHealthStatus?: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  status: number;
}