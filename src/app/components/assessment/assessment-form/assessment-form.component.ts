import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HealthAssessmentService } from '../../../services/health-assessment.service';
import { AuthService } from '../../../services/auth.service';
import { HealthRiskAssessmentRequest, HealthRiskAssessmentFormData } from '../../../models/types';

@Component({
  selector: 'app-assessment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container py-4">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="assessment-form">
            <!-- Header -->
            <div class="text-center mb-5">
              <i class="fas fa-clipboard-list display-4 text-primary mb-3"></i>
              <h1 class="display-5 fw-bold">Health Risk Assessment</h1>
              <p class="lead text-muted">
                Complete this comprehensive assessment to get your personalized health risk analysis.
              </p>
              <div class="progress mb-3" style="height: 8px;">
                <div 
                  class="progress-bar bg-primary" 
                  [style.width.%]="getProgressPercentage()"
                ></div>
              </div>
              <small class="text-muted">Step {{ currentStep }} of {{ totalSteps }}</small>
            </div>

            <form [formGroup]="assessmentForm" (ngSubmit)="onSubmit()">
              
              <!-- Step 1: Basic Information -->
              <div class="form-section" *ngIf="currentStep === 1">
                <h4><i class="fas fa-user me-2"></i>Basic Information</h4>
                
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="age" class="form-label">Age *</label>
                    <input
                      type="number"
                      class="form-control"
                      id="age"
                      formControlName="age"
                      placeholder="Enter your age"
                      min="1"
                      max="120"
                      [class.is-invalid]="isFieldInvalid('age')"
                    >
                    <div class="invalid-feedback">
                      Age is required and must be between 1 and 120
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label for="gender" class="form-label">Gender *</label>
                    <select
                      class="form-select"
                      id="gender"
                      formControlName="gender"
                      [class.is-invalid]="isFieldInvalid('gender')"
                    >
                      <option value="">Select gender</option>
                      <option *ngFor="let option of genderOptions" [value]="option">
                        {{ option }}
                      </option>
                    </select>
                    <div class="invalid-feedback">
                      Please select your gender
                    </div>
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="height" class="form-label">Height (cm) *</label>
                    <input
                      type="number"
                      class="form-control"
                      id="height"
                      formControlName="height"
                      placeholder="Enter height in cm"
                      min="50"
                      max="300"
                      [class.is-invalid]="isFieldInvalid('height')"
                    >
                    <div class="invalid-feedback">
                      Height is required and must be between 50 and 300 cm
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label for="weight" class="form-label">Weight (kg) *</label>
                    <input
                      type="number"
                      class="form-control"
                      id="weight"
                      formControlName="weight"
                      placeholder="Enter weight in kg"
                      min="20"
                      max="500"
                      step="0.1"
                      [class.is-invalid]="isFieldInvalid('weight')"
                    >
                    <div class="invalid-feedback">
                      Weight is required and must be between 20 and 500 kg
                    </div>
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="city" class="form-label">City *</label>
                    <input
                      type="text"
                      class="form-control"
                      id="city"
                      formControlName="city"
                      placeholder="Enter your city"
                      maxlength="100"
                      [class.is-invalid]="isFieldInvalid('city')"
                    >
                    <div class="invalid-feedback">
                      City is required
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label for="jobTitle" class="form-label">Job Title *</label>
                    <input
                      type="text"
                      class="form-control"
                      id="jobTitle"
                      formControlName="jobTitle"
                      placeholder="Enter your job title"
                      maxlength="100"
                      [class.is-invalid]="isFieldInvalid('jobTitle')"
                    >
                    <div class="invalid-feedback">
                      Job title is required
                    </div>
                  </div>
                </div>

                <div class="d-flex justify-content-between mt-4">
                  <div></div>
                  <button type="button" class="btn btn-primary" (click)="nextStep()">
                    Next <i class="fas fa-arrow-right ms-2"></i>
                  </button>
                </div>
              </div>

              <!-- Step 2: Lifestyle -->
              <div class="form-section" *ngIf="currentStep === 2">
                <h4><i class="fas fa-running me-2"></i>Lifestyle Information</h4>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="smokingStatus" class="form-label">Smoking Status *</label>
                    <select
                      class="form-select"
                      id="smokingStatus"
                      formControlName="smokingStatus"
                      [class.is-invalid]="isFieldInvalid('smokingStatus')"
                    >
                      <option value="">Select smoking status</option>
                      <option *ngFor="let option of smokingStatusOptions" [value]="option">
                        {{ option }}
                      </option>
                    </select>
                    <div class="invalid-feedback">
                      Please select your smoking status
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label for="alcoholConsumption" class="form-label">Alcohol Consumption *</label>
                    <select
                      class="form-select"
                      id="alcoholConsumption"
                      formControlName="alcoholConsumption"
                      [class.is-invalid]="isFieldInvalid('alcoholConsumption')"
                    >
                      <option value="">Select alcohol consumption</option>
                      <option *ngFor="let option of alcoholConsumptionOptions" [value]="option">
                        {{ option }}
                      </option>
                    </select>
                    <div class="invalid-feedback">
                      Please select your alcohol consumption level
                    </div>
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="exerciseFrequency" class="form-label">Exercise Frequency *</label>
                    <select
                      class="form-select"
                      id="exerciseFrequency"
                      formControlName="exerciseFrequency"
                      [class.is-invalid]="isFieldInvalid('exerciseFrequency')"
                    >
                      <option value="">Select exercise frequency</option>
                      <option *ngFor="let option of exerciseFrequencyOptions" [value]="option">
                        {{ option }}
                      </option>
                    </select>
                    <div class="invalid-feedback">
                      Please select your exercise frequency
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label for="dietQuality" class="form-label">Diet Quality *</label>
                    <select
                      class="form-select"
                      id="dietQuality"
                      formControlName="dietQuality"
                      [class.is-invalid]="isFieldInvalid('dietQuality')"
                    >
                      <option value="">Select diet quality</option>
                      <option *ngFor="let option of dietQualityOptions" [value]="option">
                        {{ option }}
                      </option>
                    </select>
                    <div class="invalid-feedback">
                      Please select your diet quality
                    </div>
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="sleepHours" class="form-label">Sleep Hours per Night *</label>
                    <input
                      type="number"
                      class="form-control"
                      id="sleepHours"
                      formControlName="sleepHours"
                      placeholder="Hours of sleep"
                      min="1"
                      max="24"
                      [class.is-invalid]="isFieldInvalid('sleepHours')"
                    >
                    <div class="invalid-feedback">
                      Sleep hours is required and must be between 1 and 24
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label for="stressLevel" class="form-label">Stress Level *</label>
                    <select
                      class="form-select"
                      id="stressLevel"
                      formControlName="stressLevel"
                      [class.is-invalid]="isFieldInvalid('stressLevel')"
                    >
                      <option value="">Select stress level</option>
                      <option *ngFor="let option of stressLevelOptions" [value]="option">
                        {{ option }}
                      </option>
                    </select>
                    <div class="invalid-feedback">
                      Please select your stress level
                    </div>
                  </div>
                </div>

                <div class="d-flex justify-content-between mt-4">
                  <button type="button" class="btn btn-outline-secondary" (click)="previousStep()">
                    <i class="fas fa-arrow-left me-2"></i> Previous
                  </button>
                  <button type="button" class="btn btn-primary" (click)="nextStep()">
                    Next <i class="fas fa-arrow-right ms-2"></i>
                  </button>
                </div>
              </div>

              <!-- Step 3: Health Metrics -->
              <div class="form-section" *ngIf="currentStep === 3">
                <h4><i class="fas fa-heartbeat me-2"></i>Health Metrics</h4>

                <div class="row">
                  <div class="col-md-4 mb-3">
                    <label for="bloodPressure" class="form-label">Blood Pressure *</label>
                    <select
                      class="form-select"
                      id="bloodPressure"
                      formControlName="bloodPressure"
                      [class.is-invalid]="isFieldInvalid('bloodPressure')"
                    >
                      <option value="">Select blood pressure</option>
                      <option *ngFor="let option of bloodPressureOptions" [value]="option">
                        {{ option }}
                      </option>
                    </select>
                    <div class="invalid-feedback">
                      Please select your blood pressure status
                    </div>
                  </div>

                  <div class="col-md-4 mb-3">
                    <label for="cholesterolLevel" class="form-label">Cholesterol Level *</label>
                    <select
                      class="form-select"
                      id="cholesterolLevel"
                      formControlName="cholesterolLevel"
                      [class.is-invalid]="isFieldInvalid('cholesterolLevel')"
                    >
                      <option value="">Select cholesterol level</option>
                      <option *ngFor="let option of cholesterolLevelOptions" [value]="option">
                        {{ option }}
                      </option>
                    </select>
                    <div class="invalid-feedback">
                      Please select your cholesterol level
                    </div>
                  </div>

                  <div class="col-md-4 mb-3">
                    <label for="bloodSugarLevel" class="form-label">Blood Sugar Level *</label>
                    <select
                      class="form-select"
                      id="bloodSugarLevel"
                      formControlName="bloodSugarLevel"
                      [class.is-invalid]="isFieldInvalid('bloodSugarLevel')"
                    >
                      <option value="">Select blood sugar level</option>
                      <option *ngFor="let option of bloodSugarLevelOptions" [value]="option">
                        {{ option }}
                      </option>
                    </select>
                    <div class="invalid-feedback">
                      Please select your blood sugar level
                    </div>
                  </div>
                </div>

                <div class="row">
                  <div class="col-12 mb-3">
                    <label class="form-label">Family History</label>
                    <div class="row">
                      <div class="col-md-4">
                        <div class="form-check">
                          <input
                            class="form-check-input"
                            type="checkbox"
                            id="familyHistoryHeartDisease"
                            formControlName="familyHistoryHeartDisease"
                          >
                          <label class="form-check-label" for="familyHistoryHeartDisease">
                            Heart Disease
                          </label>
                        </div>
                      </div>
                      <div class="col-md-4">
                        <div class="form-check">
                          <input
                            class="form-check-input"
                            type="checkbox"
                            id="familyHistoryDiabetes"
                            formControlName="familyHistoryDiabetes"
                          >
                          <label class="form-check-label" for="familyHistoryDiabetes">
                            Diabetes
                          </label>
                        </div>
                      </div>
                      <div class="col-md-4">
                        <div class="form-check">
                          <input
                            class="form-check-input"
                            type="checkbox"
                            id="familyHistoryCancer"
                            formControlName="familyHistoryCancer"
                          >
                          <label class="form-check-label" for="familyHistoryCancer">
                            Cancer
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="mb-3">
                  <label for="hereditaryDiseases" class="form-label">Hereditary Diseases</label>
                  <div class="row">
                    <div class="col-md-6" *ngFor="let disease of hereditaryDiseasesOptions">
                      <div class="form-check">
                        <input
                          class="form-check-input"
                          type="checkbox"
                          [id]="'hereditary_' + disease"
                          [value]="disease"
                          (change)="onHereditaryDiseaseChange($event)"
                          [checked]="selectedHereditaryDiseases.includes(disease)"
                        >
                        <label class="form-check-label" [for]="'hereditary_' + disease">
                          {{ disease }}
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="d-flex justify-content-between mt-4">
                  <button type="button" class="btn btn-outline-secondary" (click)="previousStep()">
                    <i class="fas fa-arrow-left me-2"></i> Previous
                  </button>
                  <button type="button" class="btn btn-primary" (click)="nextStep()">
                    Next <i class="fas fa-arrow-right ms-2"></i>
                  </button>
                </div>
              </div>

              <!-- Step 4: Medical History -->
              <div class="form-section" *ngIf="currentStep === 4">
                <h4><i class="fas fa-notes-medical me-2"></i>Medical History</h4>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="chronicConditions" class="form-label">Chronic Conditions</label>
                    <textarea
                      class="form-control"
                      id="chronicConditions"
                      formControlName="chronicConditions"
                      rows="3"
                      placeholder="Enter any chronic conditions (optional)"
                    ></textarea>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label for="currentMedications" class="form-label">Current Medications</label>
                    <textarea
                      class="form-control"
                      id="currentMedications"
                      formControlName="currentMedications"
                      rows="3"
                      placeholder="Enter current medications (optional)"
                    ></textarea>
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="previousSurgeries" class="form-label">Previous Surgeries</label>
                    <textarea
                      class="form-control"
                      id="previousSurgeries"
                      formControlName="previousSurgeries"
                      rows="3"
                      placeholder="Enter previous surgeries (optional)"
                    ></textarea>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label for="allergies" class="form-label">Allergies</label>
                    <textarea
                      class="form-control"
                      id="allergies"
                      formControlName="allergies"
                      rows="3"
                      placeholder="Enter known allergies (optional)"
                    ></textarea>
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="vaccinationStatus" class="form-label">Vaccination Status</label>
                    <select
                      class="form-select"
                      id="vaccinationStatus"
                      formControlName="vaccinationStatus"
                    >
                      <option value="">Select vaccination status (optional)</option>
                      <option *ngFor="let option of vaccinationStatusOptions" [value]="option">
                        {{ option }}
                      </option>
                    </select>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label for="mentalHealthStatus" class="form-label">Mental Health Status</label>
                    <select
                      class="form-select"
                      id="mentalHealthStatus"
                      formControlName="mentalHealthStatus"
                    >
                      <option value="">Select mental health status (optional)</option>
                      <option *ngFor="let option of mentalHealthStatusOptions" [value]="option">
                        {{ option }}
                      </option>
                    </select>
                  </div>
                </div>

                <div class="d-flex justify-content-between mt-4">
                  <button type="button" class="btn btn-outline-secondary" (click)="previousStep()">
                    <i class="fas fa-arrow-left me-2"></i> Previous
                  </button>
                  <button type="button" class="btn btn-primary" (click)="nextStep()">
                    Review <i class="fas fa-eye ms-2"></i>
                  </button>
                </div>
              </div>

              <!-- Step 5: Review -->
              <div class="form-section" *ngIf="currentStep === 5">
                <h4><i class="fas fa-clipboard-check me-2"></i>Review Your Information</h4>
                
                <div class="alert alert-info">
                  <i class="fas fa-info-circle me-2"></i>
                  Please review your information before submitting. You can go back to edit any section.
                </div>

                <!-- Review sections would go here -->
                <div class="row">
                  <div class="col-md-6">
                    <div class="card mb-3">
                      <div class="card-header">
                        <h6 class="mb-0">Basic Information</h6>
                      </div>
                      <div class="card-body">
                        <p><strong>Age:</strong> {{ assessmentForm.get('age')?.value }}</p>
                        <p><strong>Gender:</strong> {{ assessmentForm.get('gender')?.value }}</p>
                        <p><strong>Height:</strong> {{ assessmentForm.get('height')?.value }} cm</p>
                        <p><strong>Weight:</strong> {{ assessmentForm.get('weight')?.value }} kg</p>
                      </div>
                    </div>
                  </div>
                  
                  <div class="col-md-6">
                    <div class="card mb-3">
                      <div class="card-header">
                        <h6 class="mb-0">Lifestyle</h6>
                      </div>
                      <div class="card-body">
                        <p><strong>Smoking:</strong> {{ assessmentForm.get('smokingStatus')?.value }}</p>
                        <p><strong>Alcohol:</strong> {{ assessmentForm.get('alcoholConsumption')?.value }}</p>
                        <p><strong>Exercise:</strong> {{ assessmentForm.get('exerciseFrequency')?.value }}</p>
                        <p><strong>Diet:</strong> {{ assessmentForm.get('dietQuality')?.value }}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="alert alert-danger" *ngIf="errorMessage">
                  <i class="fas fa-exclamation-triangle me-2"></i>
                  {{ errorMessage }}
                </div>

                <div class="d-flex justify-content-between mt-4">
                  <button type="button" class="btn btn-outline-secondary" (click)="previousStep()">
                    <i class="fas fa-arrow-left me-2"></i> Previous
                  </button>
                  <button
                    type="submit"
                    class="btn btn-success btn-lg"
                    [disabled]="assessmentForm.invalid || isSubmitting"
                  >
                    <span *ngIf="isSubmitting" class="spinner-border spinner-border-sm me-2"></span>
                    <i *ngIf="!isSubmitting" class="fas fa-paper-plane me-2"></i>
                    {{ isSubmitting ? 'Analyzing...' : 'Submit Assessment' }}
                  </button>
                </div>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .assessment-form {
      background: white;
      padding: 40px;
      border-radius: 15px;
      margin: 30px 0;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    }
    
    .form-section {
      margin-bottom: 30px;
      padding-bottom: 20px;
    }
    
    .form-section h4 {
      color: #007bff;
      margin-bottom: 20px;
      font-weight: 600;
      padding-bottom: 10px;
      border-bottom: 2px solid #e9ecef;
    }
    
    .form-control, .form-select {
      border-radius: 8px;
      border: 1px solid #ddd;
      padding: 12px 15px;
    }
    
    .form-control:focus, .form-select:focus {
      border-color: #007bff;
      box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
    }
    
    .form-check-input:checked {
      background-color: #007bff;
      border-color: #007bff;
    }
    
    .card {
      border: none;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    
    .card-header {
      background-color: #f8f9fa;
      border-bottom: 1px solid #e9ecef;
    }
    
    .progress {
      border-radius: 10px;
    }
    
    .progress-bar {
      border-radius: 10px;
    }
  `]
})
export class AssessmentFormComponent implements OnInit {
  assessmentForm!: FormGroup;
  currentStep = 1;
  totalSteps = 5;
  isSubmitting = false;
  errorMessage = '';
  selectedHereditaryDiseases: string[] = [];

  // Form options
  genderOptions: string[] = [];
  smokingStatusOptions: string[] = [];
  alcoholConsumptionOptions: string[] = [];
  exerciseFrequencyOptions: string[] = [];
  dietQualityOptions: string[] = [];
  stressLevelOptions: string[] = [];
  bloodPressureOptions: string[] = [];
  cholesterolLevelOptions: string[] = [];
  bloodSugarLevelOptions: string[] = [];
  vaccinationStatusOptions: string[] = [];
  mentalHealthStatusOptions: string[] = [];
  hereditaryDiseasesOptions: string[] = [];

  constructor(
    private fb: FormBuilder,
    private healthService: HealthAssessmentService,
    private authService: AuthService,
    private router: Router
  ) {
    this.initializeForm();
    this.loadFormOptions();
  }

  ngOnInit() {
    // Set userId from current user
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.assessmentForm.patchValue({ userId: currentUser.id });
    }
  }

  private initializeForm() {
    this.assessmentForm = this.fb.group({
      // Basic Information
      age: ['', [Validators.required, Validators.min(1), Validators.max(120)]],
      gender: ['', Validators.required],
      height: ['', [Validators.required, Validators.min(50), Validators.max(300)]],
      weight: ['', [Validators.required, Validators.min(20), Validators.max(500)]],
      city: ['', Validators.required],
      jobTitle: ['', Validators.required],
      
      // Lifestyle
      smokingStatus: ['', Validators.required],
      alcoholConsumption: ['', Validators.required],
      exerciseFrequency: ['', Validators.required],
      dietQuality: ['', Validators.required],
      sleepHours: ['', [Validators.required, Validators.min(1), Validators.max(24)]],
      stressLevel: ['', Validators.required],
      
      // Health Metrics
      bloodPressure: ['', Validators.required],
      cholesterolLevel: ['', Validators.required],
      bloodSugarLevel: ['', Validators.required],
      familyHistoryHeartDisease: [false],
      familyHistoryDiabetes: [false],
      familyHistoryCancer: [false],
      hereditaryDiseases: [['None']],
      
      // Medical History
      chronicConditions: [''],
      currentMedications: [''],
      previousSurgeries: [''],
      allergies: [''],
      vaccinationStatus: [''],
      mentalHealthStatus: [''],
      
      // System field
      userId: ['']
    });
  }

  private loadFormOptions() {
    this.genderOptions = this.healthService.getGenderOptions();
    this.smokingStatusOptions = this.healthService.getSmokingStatusOptions();
    this.alcoholConsumptionOptions = this.healthService.getAlcoholConsumptionOptions();
    this.exerciseFrequencyOptions = this.healthService.getExerciseFrequencyOptions();
    this.dietQualityOptions = this.healthService.getDietQualityOptions();
    this.stressLevelOptions = this.healthService.getStressLevelOptions();
    this.bloodPressureOptions = this.healthService.getBloodPressureOptions();
    this.cholesterolLevelOptions = this.healthService.getCholesterolLevelOptions();
    this.bloodSugarLevelOptions = this.healthService.getBloodSugarLevelOptions();
    this.vaccinationStatusOptions = this.healthService.getVaccinationStatusOptions();
    this.mentalHealthStatusOptions = this.healthService.getMentalHealthStatusOptions();
    this.hereditaryDiseasesOptions = this.healthService.getHereditaryDiseasesOptions();
  }

  nextStep() {
    if (this.isCurrentStepValid()) {
      this.currentStep++;
    }
  }

  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  private isCurrentStepValid(): boolean {
    const step1Fields = ['age', 'gender', 'height', 'weight', 'city', 'jobTitle'];
    const step2Fields = ['smokingStatus', 'alcoholConsumption', 'exerciseFrequency', 'dietQuality', 'sleepHours', 'stressLevel'];
    const step3Fields = ['bloodPressure', 'cholesterolLevel', 'bloodSugarLevel'];

    let fieldsToCheck: string[] = [];
    
    switch (this.currentStep) {
      case 1:
        fieldsToCheck = step1Fields;
        break;
      case 2:
        fieldsToCheck = step2Fields;
        break;
      case 3:
        fieldsToCheck = step3Fields;
        break;
      case 4:
        // Step 4 has no required fields
        return true;
      default:
        return true;
    }

    return fieldsToCheck.every(field => {
      const control = this.assessmentForm.get(field);
      return control && control.valid;
    });
  }

  getProgressPercentage(): number {
    return (this.currentStep / this.totalSteps) * 100;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.assessmentForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onHereditaryDiseaseChange(event: any) {
    const disease = event.target.value;
    const isChecked = event.target.checked;
    
    if (isChecked) {
      if (disease === 'None') {
        this.selectedHereditaryDiseases = ['None'];
      } else {
        this.selectedHereditaryDiseases = this.selectedHereditaryDiseases.filter(d => d !== 'None');
        this.selectedHereditaryDiseases.push(disease);
      }
    } else {
      this.selectedHereditaryDiseases = this.selectedHereditaryDiseases.filter(d => d !== disease);
      if (this.selectedHereditaryDiseases.length === 0) {
        this.selectedHereditaryDiseases = ['None'];
      }
    }
    
    this.assessmentForm.patchValue({ hereditaryDiseases: this.selectedHereditaryDiseases });
  }

  onSubmit() {
    if (this.assessmentForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = '';

      const formValue = this.assessmentForm.value;
      
      // Transform frontend data to match backend expectations
      const assessmentData: HealthRiskAssessmentRequest = {
        age: formValue.age,
        sex: formValue.gender?.toUpperCase(), // Convert gender to sex and uppercase
        weight: formValue.weight,
        height: formValue.height / 100, // Convert cm to meters
        bmi: this.calculateBMI(formValue.weight, formValue.height / 100),
        hereditary_diseases: this.selectedHereditaryDiseases,
        number_of_dependents: 0, // Default value
        is_smoker: formValue.smokingStatus === 'Current',
        city: formValue.city,
        blood_pressure: this.mapBloodPressure(formValue.bloodPressure),
        has_diabetes: formValue.bloodSugarLevel === 'Diabetic' ? 'Yes' : 'No',
        regular_exercise: formValue.exerciseFrequency !== 'None' ? 'yes' : 'no',
        job_title: formValue.jobTitle,
        userId: formValue.userId
      };

      console.log('Submitting assessment data:', assessmentData);
      
      this.healthService.createAssessment(assessmentData).subscribe({
        next: (response) => {
          this.isSubmitting = false;
          console.log('Assessment created successfully:', response);
          
          // Check if we have a valid response with ID
          if (response && response.id) {
            console.log('Navigating to results page with ID:', response.id);
            
            // Give a small delay to ensure token is still valid
            setTimeout(() => {
              this.router.navigate(['/assessment/results', response.id]).catch(error => {
                console.error('Navigation failed:', error);
                alert(`Assessment submitted successfully! Assessment ID: ${response.id}. You can view it from your dashboard.`);
                this.router.navigate(['/dashboard']);
              });
            }, 100);
          } else {
            console.error('Invalid response - no ID found:', response);
            this.errorMessage = 'Assessment submitted but unable to view results. Please check your dashboard.';
          }
        },
        error: (error) => {
          this.isSubmitting = false;
          console.error('Assessment submission error:', error);
          console.error('Error details:', error.error);
          this.errorMessage = error.error?.message || 'Failed to submit assessment. Please try again.';
        }
      });
    } else {
      this.errorMessage = 'Please fill in all required fields.';
    }
  }

  private calculateBMI(weight: number, heightInMeters: number): number {
    return Math.round((weight / (heightInMeters * heightInMeters)) * 100) / 100;
  }

  private mapBloodPressure(bloodPressure: string): string {
    switch (bloodPressure) {
      case 'Normal':
        return 'NORMAL';
      case 'High':
        return 'HIGH';
      default:
        return 'NORMAL';
    }
  }
}