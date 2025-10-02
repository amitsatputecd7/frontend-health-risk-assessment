import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HealthRiskAssessmentRequest, HealthRiskAssessmentResponse, HealthRiskAssessmentFormData } from '../models/types';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class HealthAssessmentService {
  private baseUrl = '/api/v1/health-risk-assessment';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  createAssessment(assessment: HealthRiskAssessmentRequest): Observable<HealthRiskAssessmentResponse> {
    return this.http.post<HealthRiskAssessmentResponse>(
      this.baseUrl,
      assessment,
      { headers: this.getAuthHeaders() }
    );
  }

  getAssessment(id: number): Observable<HealthRiskAssessmentResponse> {
    return this.http.get<HealthRiskAssessmentResponse>(
      `${this.baseUrl}/${id}`,
      { headers: this.getAuthHeaders() }
    );
  }

  getUserAssessments(): Observable<HealthRiskAssessmentResponse[]> {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      throw new Error('User not authenticated');
    }
    
    return this.http.get<HealthRiskAssessmentResponse[]>(
      `${this.baseUrl}/user/${currentUser.id}`,
      { headers: this.getAuthHeaders() }
    );
  }

  getAllAssessments(): Observable<HealthRiskAssessmentResponse[]> {
    return this.http.get<HealthRiskAssessmentResponse[]>(
      this.baseUrl,
      { headers: this.getAuthHeaders() }
    );
  }

  updateAssessment(id: number, assessment: HealthRiskAssessmentRequest): Observable<HealthRiskAssessmentResponse> {
    return this.http.put<HealthRiskAssessmentResponse>(
      `${this.baseUrl}/${id}`,
      assessment,
      { headers: this.getAuthHeaders() }
    );
  }

  deleteAssessment(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.baseUrl}/${id}`,
      { headers: this.getAuthHeaders() }
    );
  }

  // Utility methods for form data
  getGenderOptions(): string[] {
    return ['Male', 'Female', 'Other'];
  }

  getSmokingStatusOptions(): string[] {
    return ['Never', 'Former', 'Current'];
  }

  getAlcoholConsumptionOptions(): string[] {
    return ['None', 'Light', 'Moderate', 'Heavy'];
  }

  getExerciseFrequencyOptions(): string[] {
    return ['None', 'Light', 'Moderate', 'Heavy'];
  }

  getDietQualityOptions(): string[] {
    return ['Poor', 'Fair', 'Good', 'Excellent'];
  }

  getStressLevelOptions(): string[] {
    return ['Low', 'Moderate', 'High'];
  }

  getBloodPressureOptions(): string[] {
    return ['Normal', 'High'];
  }

  getCholesterolLevelOptions(): string[] {
    return ['Normal', 'High'];
  }

  getBloodSugarLevelOptions(): string[] {
    return ['Normal', 'Prediabetic', 'Diabetic'];
  }

  getVaccinationStatusOptions(): string[] {
    return ['Up-to-date', 'Partially up-to-date', 'Not up-to-date'];
  }

  getMentalHealthStatusOptions(): string[] {
    return ['Good', 'Fair', 'Poor'];
  }

  getHereditaryDiseasesOptions(): string[] {
    return [
      'None',
      'Heart Disease',
      'Diabetes',
      'Cancer',
      'Hypertension',
      'Stroke',
      'Obesity',
      'Mental Health Disorders',
      'Autoimmune Diseases',
      'Other'
    ];
  }

  getRiskCategoryColor(category: string): string {
    switch (category?.toLowerCase()) {
      case 'low':
        return 'success';
      case 'medium':
      case 'moderate':
        return 'warning';
      case 'high':
        return 'danger';
      default:
        return 'secondary';
    }
  }

  getRiskScoreColor(score: number): string {
    if (score <= 30) return 'success';
    if (score <= 60) return 'warning';
    return 'danger';
  }
}