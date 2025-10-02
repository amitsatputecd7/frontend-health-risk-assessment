import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HealthAssessmentService } from '../../services/health-assessment.service';
import { AuthService } from '../../services/auth.service';
import { HealthRiskAssessmentResponse, User } from '../../models/types';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container-fluid py-4">
      <!-- Welcome Section -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="dashboard-card">
            <div class="d-flex justify-content-between align-items-center">
              <div>
                <h1 class="display-6 fw-bold mb-2">
                  Welcome back, {{ currentUser?.username }}! 
                  <i class="fas fa-wave-hand text-warning"></i>
                </h1>
                <p class="lead text-muted mb-0">
                  Here's an overview of your health assessment journey.
                </p>
              </div>
              <div>
                <button class="btn btn-primary btn-lg" routerLink="/assessment">
                  <i class="fas fa-plus me-2"></i>
                  New Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Statistics Cards -->
      <div class="row mb-4">
        <div class="col-md-3">
          <div class="stat-card bg-primary">
            <h3>{{ assessments.length }}</h3>
            <p><i class="fas fa-clipboard-list me-2"></i>Total Assessments</p>
          </div>
        </div>
        
        <div class="col-md-3">
          <div class="stat-card bg-success">
            <h3>{{ getAverageRiskScore() }}%</h3>
            <p><i class="fas fa-chart-line me-2"></i>Average Risk Score</p>
          </div>
        </div>
        
        <div class="col-md-3">
          <div class="stat-card bg-warning">
            <h3>{{ getLatestRiskCategory() }}</h3>
            <p><i class="fas fa-shield-alt me-2"></i>Latest Risk Level</p>
          </div>
        </div>
        
        <div class="col-md-3">
          <div class="stat-card bg-info">
            <h3>{{ getDaysFromLastAssessment() }}</h3>
            <p><i class="fas fa-calendar me-2"></i>Days Since Last</p>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="isLoading" class="text-center py-5">
        <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;"></div>
        <p class="mt-3 text-muted">Loading your health data...</p>
      </div>

      <!-- Error State -->
      <div *ngIf="errorMessage && !isLoading" class="alert alert-danger">
        <i class="fas fa-exclamation-triangle me-2"></i>
        {{ errorMessage }}
        <button class="btn btn-outline-danger btn-sm ms-3" (click)="loadAssessments()">
          <i class="fas fa-redo me-1"></i>Retry
        </button>
      </div>

      <!-- Recent Assessments -->
      <div class="row" *ngIf="!isLoading && !errorMessage">
        <div class="col-12">
          <div class="dashboard-card">
            <div class="d-flex justify-content-between align-items-center mb-4">
              <h3 class="fw-bold mb-0">
                <i class="fas fa-history me-2 text-primary"></i>
                Recent Health Assessments
              </h3>
              <small class="text-muted" *ngIf="assessments.length > 0">
                Last updated: {{ getLastAssessmentDate() | date:'medium' }}
              </small>
            </div>

            <!-- Empty State -->
            <div *ngIf="assessments.length === 0" class="text-center py-5">
              <i class="fas fa-clipboard-list display-1 text-muted mb-4"></i>
              <h4 class="mb-3">No Assessments Yet</h4>
              <p class="text-muted mb-4">
                Start your health journey by completing your first risk assessment.
              </p>
              <button class="btn btn-primary btn-lg" routerLink="/assessment">
                <i class="fas fa-rocket me-2"></i>
                Take Your First Assessment
              </button>
            </div>

            <!-- Assessments List -->
            <div *ngIf="assessments.length > 0">
              <div 
                *ngFor="let assessment of assessments; let i = index" 
                class="assessment-item"
                style="cursor: pointer;"
                (click)="viewAssessment(assessment.id)"
              >
                <div class="row align-items-center">
                  <div class="col-md-2">
                    <div class="text-center">
                      <div 
                        class="display-6 fw-bold mb-1"
                        [class]="'text-' + getRiskScoreColor(getAssessmentRiskScore(assessment))"
                      >
                        {{ getAssessmentRiskScore(assessment) }}%
                      </div>
                      <span 
                        class="badge"
                        [class]="'bg-' + getRiskCategoryColor(assessment.riskCategory)"
                      >
                        {{ assessment.riskCategory }} Risk
                      </span>
                    </div>
                  </div>
                  
                  <div class="col-md-6">
                    <h5 class="mb-2 fw-bold">
                      Health Assessment #{{ assessments.length - i }}
                    </h5>
                    <p class="text-muted mb-2">
                      <i class="fas fa-calendar me-2"></i>
                      {{ getAssessmentDate(assessment) | date:'fullDate' }}
                    </p>
                    <div class="d-flex gap-3 text-sm">
                      <span class="text-muted">
                        <i class="fas fa-heart me-1 text-danger"></i>
                        Heart: {{ getHeartDiseaseRisk(assessment) }}%
                      </span>
                      <span class="text-muted">
                        <i class="fas fa-tint me-1 text-primary"></i>
                        Diabetes: {{ assessment.diabetesRisk }}%
                      </span>
                      <span class="text-muted">
                        <i class="fas fa-ribbon me-1 text-warning"></i>
                        Cancer: {{ assessment.cancerRisk }}%
                      </span>
                    </div>
                  </div>
                  
                  <div class="col-md-4">
                    <div class="text-end">
                      <button 
                        class="btn btn-outline-primary btn-sm me-2"
                        (click)="viewAssessment(assessment.id); $event.stopPropagation()"
                      >
                        <i class="fas fa-eye me-1"></i>
                        View Details
                      </button>
                      <button 
                        class="btn btn-outline-secondary btn-sm"
                        (click)="downloadReport(assessment); $event.stopPropagation()"
                      >
                        <i class="fas fa-download me-1"></i>
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              <!-- Show More Button -->
              <div class="text-center mt-4" *ngIf="assessments.length >= 5">
                <button class="btn btn-outline-primary">
                  <i class="fas fa-chevron-down me-2"></i>
                  Load More Assessments
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="row mt-4" *ngIf="!isLoading && !errorMessage">
        <div class="col-12">
          <div class="dashboard-card">
            <h3 class="fw-bold mb-4">
              <i class="fas fa-bolt me-2 text-warning"></i>
              Quick Actions
            </h3>
            <div class="row">
              <div class="col-md-3 mb-3">
                <div class="card h-100 text-center border-0 bg-light">
                  <div class="card-body">
                    <i class="fas fa-clipboard-check display-4 text-primary mb-3"></i>
                    <h5>New Assessment</h5>
                    <p class="text-muted">Complete a comprehensive health risk evaluation</p>
                    <button class="btn btn-primary" routerLink="/assessment">
                      Get Started
                    </button>
                  </div>
                </div>
              </div>
              
              <div class="col-md-3 mb-3">
                <div class="card h-100 text-center border-0 bg-light">
                  <div class="card-body">
                    <i class="fas fa-chart-line display-4 text-success mb-3"></i>
                    <h5>View Trends</h5>
                    <p class="text-muted">Track your health improvements over time</p>
                    <button class="btn btn-success" disabled>
                      Coming Soon
                    </button>
                  </div>
                </div>
              </div>
              
              <div class="col-md-3 mb-3">
                <div class="card h-100 text-center border-0 bg-light">
                  <div class="card-body">
                    <i class="fas fa-user-md display-4 text-info mb-3"></i>
                    <h5>Health Tips</h5>
                    <p class="text-muted">Get personalized health recommendations</p>
                    <button class="btn btn-info" disabled>
                      Coming Soon
                    </button>
                  </div>
                </div>
              </div>
              
              <div class="col-md-3 mb-3">
                <div class="card h-100 text-center border-0 bg-light">
                  <div class="card-body">
                    <i class="fas fa-share-alt display-4 text-warning mb-3"></i>
                    <h5>Share Results</h5>
                    <p class="text-muted">Share your progress with healthcare providers</p>
                    <button class="btn btn-warning" disabled>
                      Coming Soon
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-card {
      background: white;
      border-radius: 15px;
      padding: 30px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
    }
    
    .stat-card {
      text-align: center;
      padding: 25px;
      border-radius: 12px;
      color: white;
      margin-bottom: 20px;
    }
    
    .stat-card h3 {
      margin: 0;
      font-size: 2.5rem;
      font-weight: bold;
    }
    
    .stat-card p {
      margin: 5px 0 0 0;
      font-size: 1.1rem;
      opacity: 0.9;
    }
    
    .assessment-item {
      background: white;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 15px;
      border-left: 4px solid #007bff;
      transition: all 0.3s ease;
      border: 1px solid #e9ecef;
    }
    
    .assessment-item:hover {
      transform: translateX(5px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      border-left-color: #0056b3;
    }
    
    .text-sm {
      font-size: 0.875rem;
    }
    
    .bg-light .card-body {
      transition: all 0.3s ease;
    }
    
    .bg-light:hover .card-body {
      background-color: #f8f9fa;
      transform: translateY(-2px);
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  assessments: HealthRiskAssessmentResponse[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(
    private healthService: HealthAssessmentService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    this.loadAssessments();
  }

  loadAssessments() {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.healthService.getUserAssessments().subscribe({
      next: (assessments) => {
        this.assessments = assessments.sort((a, b) => 
          new Date(this.getAssessmentDate(b)).getTime() - new Date(this.getAssessmentDate(a)).getTime()
        );
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading assessments:', error);
        this.errorMessage = 'Failed to load your assessments. Please try again.';
        this.isLoading = false;
      }
    });
  }

  getAverageRiskScore(): number {
    if (this.assessments.length === 0) return 0;
    const sum = this.assessments.reduce((acc, assessment) => acc + this.getAssessmentRiskScore(assessment), 0);
    return Math.round(sum / this.assessments.length);
  }

  getLatestRiskCategory(): string {
    if (this.assessments.length === 0) return 'N/A';
    return this.assessments[0].riskCategory || 'Unknown';
  }

  getDaysFromLastAssessment(): string {
    if (this.assessments.length === 0) return 'N/A';
    const lastDate = new Date(this.getAssessmentDate(this.assessments[0]));
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - lastDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays.toString();
  }

  getLastAssessmentDate(): Date | null {
    if (this.assessments.length === 0) return null;
    return new Date(this.getAssessmentDate(this.assessments[0]));
  }

  getRiskScoreColor(score: number): string {
    return this.healthService.getRiskScoreColor(score);
  }

  getRiskCategoryColor(category: string): string {
    return this.healthService.getRiskCategoryColor(category);
  }

  // Helper methods to work with new backend response format
  getAssessmentRiskScore(assessment: any): number {
    return assessment?.risk_score || assessment?.score || 0;
  }

  getAssessmentDate(assessment: any): string {
    return assessment?.created_at || assessment?.assessmentDate || new Date().toISOString();
  }

  getHeartDiseaseRisk(assessment: any): number {
    // Simple approximation based on overall risk and factors
    const baseRisk = this.getAssessmentRiskScore(assessment);
    let adjustment = 0;
    if (assessment?.is_smoker) adjustment += 10;
    if (assessment?.blood_pressure === 'HIGH') adjustment += 15;
    return Math.min(100, Math.max(0, baseRisk + adjustment));
  }

  viewAssessment(id: number) {
    // Navigate to assessment results
    window.location.href = `/assessment/results/${id}`;
  }

  downloadReport(assessment: HealthRiskAssessmentResponse) {
    // TODO: Implement report download functionality
    console.log('Download report for assessment:', assessment.id);
    // For now, show an alert
    alert('Download functionality will be implemented soon!');
  }
}