import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HealthAssessmentService } from '../../../services/health-assessment.service';
import { HealthRiskAssessmentResponse } from '../../../models/types';

@Component({
  selector: 'app-assessment-results',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container py-4">
      <!-- Loading State -->
      <div *ngIf="isLoading" class="text-center py-5">
        <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;"></div>
        <p class="mt-3 text-muted">Loading your assessment results...</p>
      </div>

      <!-- Error State -->
      <div *ngIf="errorMessage && !isLoading" class="alert alert-danger">
        <i class="fas fa-exclamation-triangle me-2"></i>
        {{ errorMessage }}
        <button class="btn btn-outline-danger btn-sm ms-3" (click)="loadAssessment()">
          <i class="fas fa-redo me-1"></i>Retry
        </button>
      </div>

      <!-- Results Content -->
      <div *ngIf="assessment && !isLoading && !errorMessage">
        
        <!-- Header -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="text-center">
              <i class="fas fa-chart-pie display-4 text-primary mb-3"></i>
              <h1 class="display-5 fw-bold">Your Health Risk Assessment Results</h1>
              <p class="lead text-muted">
                Assessment completed on {{ getAssessmentDate() | date:'fullDate' }}
              </p>
            </div>
          </div>
        </div>

        <!-- Overall Risk Summary -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="results-summary">
              <div class="row align-items-center">
                <div class="col-md-8">
                  <h2 class="mb-3">
                    <i class="fas fa-shield-alt me-2"></i>
                    Overall Risk Score
                  </h2>
                  <div class="d-flex align-items-center mb-3">
                    <div class="display-1 fw-bold me-4">{{ getOverallRiskScore() }}%</div>
                    <div>
                      <span 
                        class="badge fs-4 px-4 py-2"
                        [class]="'bg-' + getRiskCategoryColor(assessment.riskCategory)"
                      >
                        {{ assessment.riskCategory | uppercase }} RISK
                      </span>
                      <p class="mb-0 mt-2 opacity-75">
                        {{ getRiskDescription(assessment.riskCategory) }}
                      </p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4 text-center">
                  <div class="risk-gauge">
                    <canvas 
                      #riskGauge 
                      width="200" 
                      height="200"
                      style="max-width: 200px; max-height: 200px;"
                    ></canvas>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Specific Risk Breakdown -->
        <div class="row mb-4">
          <div class="col-md-4">
            <div class="card h-100">
              <div class="card-body text-center">
                <i class="fas fa-heart display-4 text-danger mb-3"></i>
                <h4>Heart Disease Risk</h4>
                <div class="display-5 fw-bold text-danger mb-2">
                  {{ getHeartDiseaseRisk() }}%
                </div>
                <div class="progress mb-3">
                  <div 
                    class="progress-bar bg-danger" 
                    [style.width.%]="getHeartDiseaseRisk()"
                  ></div>
                </div>
                <p class="text-muted">
                  {{ getRiskLevelText(getHeartDiseaseRisk()) }}
                </p>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card h-100">
              <div class="card-body text-center">
                <i class="fas fa-tint display-4 text-primary mb-3"></i>
                <h4>Diabetes Risk</h4>
                <div class="display-5 fw-bold text-primary mb-2">
                  {{ getDiabetesRisk() }}%
                </div>
                <div class="progress mb-3">
                  <div 
                    class="progress-bar bg-primary" 
                    [style.width.%]="getDiabetesRisk()"
                  ></div>
                </div>
                <p class="text-muted">
                  {{ getRiskLevelText(getDiabetesRisk()) }}
                </p>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card h-100">
              <div class="card-body text-center">
                <i class="fas fa-ribbon display-4 text-warning mb-3"></i>
                <h4>Cancer Risk</h4>
                <div class="display-5 fw-bold text-warning mb-2">
                  {{ getCancerRisk() }}%
                </div>
                <div class="progress mb-3">
                  <div 
                    class="progress-bar bg-warning" 
                    [style.width.%]="getCancerRisk()"
                  ></div>
                </div>
                <p class="text-muted">
                  {{ getRiskLevelText(getCancerRisk()) }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Health Recommendations -->
        <div class="row mb-4" *ngIf="assessment.suggestions && assessment.suggestions.length > 0">
          <div class="col-12">
            <div class="suggestions-list">
              <h3 class="fw-bold mb-4">
                <i class="fas fa-lightbulb me-2 text-warning"></i>
                Personalized Health Recommendations
              </h3>
              
              <div class="row">
                <div class="col-md-6" *ngFor="let suggestion of assessment.suggestions; let i = index">
                  <div class="suggestion-item">
                    <div class="d-flex">
                      <div class="flex-shrink-0 me-3">
                        <div class="bg-success text-white rounded-circle d-flex align-items-center justify-content-center" 
                             style="width: 30px; height: 30px; font-size: 0.8rem;">
                          {{ i + 1 }}
                        </div>
                      </div>
                      <div class="flex-grow-1">
                        <p class="mb-0">{{ suggestion }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Detailed Health Profile -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="card">
              <div class="card-header">
                <h4 class="mb-0">
                  <i class="fas fa-user-md me-2"></i>
                  Your Health Profile Summary
                </h4>
              </div>
              <div class="card-body">
                <div class="row">
                  <!-- Basic Info -->
                  <div class="col-md-3">
                    <h6 class="text-primary fw-bold">Basic Information</h6>
                    <p><strong>Age:</strong> {{ assessment.age }} years</p>
                    <p><strong>Gender:</strong> {{ assessment.sex }}</p>
                    <p><strong>BMI:</strong> {{ assessment.bmi | number:'1.1-1' }}</p>
                    <p><strong>BMI Category:</strong> {{ getBMICategory() }}</p>
                  </div>

                  <!-- Lifestyle -->
                  <div class="col-md-3">
                    <h6 class="text-success fw-bold">Lifestyle Factors</h6>
                    <p><strong>Smoking:</strong> {{ assessment.is_smoker ? 'Yes' : 'No' }}</p>
                    <p><strong>Exercise:</strong> {{ assessment.regular_exercise }}</p>
                    <p><strong>City:</strong> {{ assessment.city }}</p>
                    <p><strong>Job:</strong> {{ assessment.job_title }}</p>
                  </div>

                  <!-- Health Metrics -->
                  <div class="col-md-3">
                    <h6 class="text-info fw-bold">Health Metrics</h6>
                    <p><strong>Blood Pressure:</strong> {{ assessment.blood_pressure }}</p>
                    <p><strong>Diabetes:</strong> {{ assessment.has_diabetes }}</p>
                    <p><strong>Dependents:</strong> {{ assessment.number_of_dependents }}</p>
                    <p><strong>Risk Score:</strong> {{ assessment.risk_score }}%</p>
                  </div>

                  <!-- Family History -->
                  <div class="col-md-3">
                    <h6 class="text-warning fw-bold">Family History</h6>
                    <p><strong>Hereditary Diseases:</strong></p>
                    <div *ngFor="let disease of assessment.hereditary_diseases">
                      <p class="ms-2">• {{ disease }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="row">
          <div class="col-12 text-center">
            <div class="d-flex justify-content-center gap-3 flex-wrap">
              <button class="btn btn-primary btn-lg" routerLink="/assessment">
                <i class="fas fa-plus me-2"></i>
                Take New Assessment
              </button>
              
              <button class="btn btn-success btn-lg" routerLink="/dashboard">
                <i class="fas fa-tachometer-alt me-2"></i>
                View Dashboard
              </button>
              
              <button class="btn btn-outline-primary btn-lg" (click)="printResults()">
                <i class="fas fa-print me-2"></i>
                Print Results
              </button>
              
              <button class="btn btn-outline-secondary btn-lg" (click)="downloadPDF()">
                <i class="fas fa-download me-2"></i>
                Download PDF
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .results-summary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 40px;
      border-radius: 15px;
      margin-bottom: 30px;
    }
    
    .card {
      border: none;
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
      transition: transform 0.3s ease;
    }
    
    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    }
    
    .suggestions-list {
      background: white;
      padding: 30px;
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
    }
    
    .suggestion-item {
      background: #f8f9fa;
      padding: 15px;
      border-radius: 8px;
      border-left: 4px solid #28a745;
      margin-bottom: 15px;
      transition: all 0.3s ease;
    }
    
    .suggestion-item:hover {
      background: #e9ecef;
      transform: translateX(5px);
    }
    
    .suggestion-item:last-child {
      margin-bottom: 0;
    }
    
    .progress {
      height: 8px;
      border-radius: 4px;
    }
    
    .progress-bar {
      border-radius: 4px;
    }
    
    .risk-gauge canvas {
      filter: drop-shadow(2px 2px 4px rgba(0,0,0,0.2));
    }
    
    .card-header {
      background: linear-gradient(45deg, #f8f9fa, #e9ecef);
      border-bottom: 1px solid #dee2e6;
      border-radius: 15px 15px 0 0 !important;
    }
    
    .btn {
      border-radius: 8px;
      font-weight: 500;
      padding: 12px 24px;
    }
    
    .display-1 {
      text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
    }
    
    @media (max-width: 768px) {
      .results-summary {
        padding: 20px;
        text-align: center;
      }
      
      .display-1 {
        font-size: 3rem;
      }
      
      .suggestions-list {
        padding: 20px;
      }
    }
  `]
})
export class AssessmentResultsComponent implements OnInit {
  assessment: HealthRiskAssessmentResponse | null = null;
  isLoading = true;
  errorMessage = '';
  assessmentId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private healthService: HealthAssessmentService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.assessmentId = +params['id'];
      this.loadAssessment();
    });
  }

  loadAssessment() {
    this.isLoading = true;
    this.errorMessage = '';

    this.healthService.getAssessment(this.assessmentId).subscribe({
      next: (assessment) => {
        this.assessment = assessment;
        this.isLoading = false;
        // Draw risk gauge after view is ready
        setTimeout(() => this.drawRiskGauge(), 100);
      },
      error: (error) => {
        console.error('Error loading assessment:', error);
        this.errorMessage = 'Failed to load assessment results. Please try again.';
        this.isLoading = false;
      }
    });
  }

  getRiskCategoryColor(category: string): string {
    return this.healthService.getRiskCategoryColor(category);
  }

  getRiskDescription(category: string): string {
    switch (category?.toLowerCase()) {
      case 'low':
        return 'Your overall health risk is low. Keep up the good work!';
      case 'medium':
      case 'moderate':
        return 'Your health risk is moderate. Consider following our recommendations.';
      case 'high':
        return 'Your health risk is high. Please consult with a healthcare professional.';
      default:
        return 'Risk assessment completed.';
    }
  }

  getRiskLevelText(score: number): string {
    if (score <= 30) return 'Low Risk';
    if (score <= 60) return 'Moderate Risk';
    return 'High Risk';
  }

  calculateBMI(): number {
    return this.assessment?.bmi || 0;
  }

  getBMICategory(): string {
    const bmi = this.calculateBMI();
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  }

  getHereditaryDiseasesText(): string {
    if (!this.assessment || !this.assessment.hereditary_diseases) return 'None';
    return this.assessment.hereditary_diseases.join(', ');
  }

  // Computed methods to work with backend response format
  getOverallRiskScore(): number {
    return this.assessment?.risk_score || this.assessment?.score || 0;
  }

  getHeartDiseaseRisk(): number {
    // Use overall risk as approximation for heart disease risk
    const baseRisk = this.getOverallRiskScore();
    // Adjust based on factors
    let adjustment = 0;
    if (this.assessment?.is_smoker) adjustment += 10;
    if (this.assessment?.blood_pressure === 'HIGH') adjustment += 15;
    return Math.min(100, Math.max(0, baseRisk + adjustment));
  }

  getDiabetesRisk(): number {
    // Use overall risk as approximation for diabetes risk
    const baseRisk = this.getOverallRiskScore();
    // Adjust based on factors
    let adjustment = 0;
    if (this.assessment?.has_diabetes === 'Yes') adjustment += 20;
    if (this.assessment?.bmi && this.assessment.bmi > 30) adjustment += 10;
    return Math.min(100, Math.max(0, baseRisk + adjustment));
  }

  getCancerRisk(): number {
    // Use overall risk as approximation for cancer risk
    const baseRisk = this.getOverallRiskScore();
    // Adjust based on factors
    let adjustment = 0;
    if (this.assessment?.is_smoker) adjustment += 15;
    if (this.assessment?.hereditary_diseases?.some(d => d.toLowerCase().includes('cancer'))) adjustment += 10;
    return Math.min(100, Math.max(0, baseRisk + adjustment));
  }

  getAssessmentDate(): string {
    return this.assessment?.created_at || new Date().toISOString();
  }

  drawRiskGauge() {
    const canvas = document.querySelector('#riskGauge') as HTMLCanvasElement;
    if (!canvas || !this.assessment) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 80;
    const score = this.getOverallRiskScore();

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = '#e9ecef';
    ctx.lineWidth = 15;
    ctx.stroke();

    // Draw progress arc
    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + (2 * Math.PI * (score / 100));
    
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    
    // Color based on risk level
    if (score <= 30) ctx.strokeStyle = '#28a745';
    else if (score <= 60) ctx.strokeStyle = '#ffc107';
    else ctx.strokeStyle = '#dc3545';
    
    ctx.lineWidth = 15;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Draw score text
    ctx.fillStyle = '#333';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`${score}%`, centerX, centerY + 8);
  }

  printResults() {
    window.print();
  }

  downloadPDF() {
    // TODO: Implement PDF download functionality
    alert('PDF download functionality will be implemented soon!');
  }
}