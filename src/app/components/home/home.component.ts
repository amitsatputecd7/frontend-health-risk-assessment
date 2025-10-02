import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="hero-section">
      <div class="container">
        <div class="row">
          <div class="col-lg-8 mx-auto text-center">
            <h1 class="display-4 fw-bold mb-4">
              <i class="fas fa-heartbeat me-3"></i>
              Predictive Health Risk Assessment
            </h1>
            <p class="lead mb-4">
              Take control of your health with our AI-powered risk assessment tool. 
              Get personalized insights and recommendations based on your health profile.
            </p>
            <div class="d-flex justify-content-center flex-wrap gap-3">
              <button class="btn btn-light btn-lg px-4" routerLink="/register">
                <i class="fas fa-user-plus me-2"></i>
                Get Started
              </button>
              <button class="btn btn-outline-light btn-lg px-4" routerLink="/login">
                <i class="fas fa-sign-in-alt me-2"></i>
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <section class="py-5">
      <div class="container">
        <div class="row text-center mb-5">
          <div class="col-lg-8 mx-auto">
            <h2 class="display-5 fw-bold mb-3">Why Choose Our Assessment?</h2>
            <p class="lead text-muted">
              Our comprehensive health risk assessment uses advanced algorithms to analyze 
              multiple health factors and provide you with actionable insights.
            </p>
          </div>
        </div>
        
        <div class="row g-4">
          <div class="col-md-4">
            <div class="card h-100 text-center">
              <div class="card-body p-4">
                <div class="display-6 text-primary mb-3">
                  <i class="fas fa-brain"></i>
                </div>
                <h4 class="card-title">AI-Powered Analysis</h4>
                <p class="card-text text-muted">
                  Advanced machine learning algorithms analyze your health data to 
                  provide accurate risk predictions.
                </p>
              </div>
            </div>
          </div>
          
          <div class="col-md-4">
            <div class="card h-100 text-center">
              <div class="card-body p-4">
                <div class="display-6 text-success mb-3">
                  <i class="fas fa-shield-alt"></i>
                </div>
                <h4 class="card-title">Comprehensive Coverage</h4>
                <p class="card-text text-muted">
                  Assess risks for heart disease, diabetes, cancer, and other major 
                  health conditions in one comprehensive evaluation.
                </p>
              </div>
            </div>
          </div>
          
          <div class="col-md-4">
            <div class="card h-100 text-center">
              <div class="card-body p-4">
                <div class="display-6 text-warning mb-3">
                  <i class="fas fa-lightbulb"></i>
                </div>
                <h4 class="card-title">Personalized Recommendations</h4>
                <p class="card-text text-muted">
                  Receive tailored health suggestions and lifestyle recommendations 
                  based on your unique risk profile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5 bg-light">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6">
            <h2 class="display-6 fw-bold mb-4">How It Works</h2>
            <div class="d-flex mb-4">
              <div class="flex-shrink-0">
                <div class="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" 
                     style="width: 60px; height: 60px;">
                  <span class="fw-bold">1</span>
                </div>
              </div>
              <div class="flex-grow-1 ms-3">
                <h5>Complete Assessment</h5>
                <p class="text-muted mb-0">
                  Fill out a comprehensive health questionnaire covering lifestyle, 
                  medical history, and current health status.
                </p>
              </div>
            </div>
            
            <div class="d-flex mb-4">
              <div class="flex-shrink-0">
                <div class="bg-success text-white rounded-circle d-flex align-items-center justify-content-center" 
                     style="width: 60px; height: 60px;">
                  <span class="fw-bold">2</span>
                </div>
              </div>
              <div class="flex-grow-1 ms-3">
                <h5>AI Analysis</h5>
                <p class="text-muted mb-0">
                  Our advanced algorithms process your data and calculate personalized 
                  risk scores for various health conditions.
                </p>
              </div>
            </div>
            
            <div class="d-flex">
              <div class="flex-shrink-0">
                <div class="bg-warning text-white rounded-circle d-flex align-items-center justify-content-center" 
                     style="width: 60px; height: 60px;">
                  <span class="fw-bold">3</span>
                </div>
              </div>
              <div class="flex-grow-1 ms-3">
                <h5>Get Results</h5>
                <p class="text-muted mb-0">
                  Receive detailed results with risk scores, explanations, and 
                  personalized recommendations for improving your health.
                </p>
              </div>
            </div>
          </div>
          
          <div class="col-lg-6 text-center">
            <div class="bg-white p-5 rounded-3 shadow">
              <i class="fas fa-chart-line display-1 text-primary mb-4"></i>
              <h4 class="mb-3">Track Your Health Journey</h4>
              <p class="text-muted mb-4">
                Monitor your health improvements over time with regular assessments 
                and track your progress towards better health.
              </p>
              <button class="btn btn-primary" routerLink="/register">
                Start Your Assessment
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5">
      <div class="container">
        <div class="row text-center">
          <div class="col-lg-8 mx-auto">
            <h2 class="display-6 fw-bold mb-4">Ready to Take Control of Your Health?</h2>
            <p class="lead text-muted mb-4">
              Join thousands of users who have already discovered their health risks 
              and taken proactive steps towards a healthier future.
            </p>
            <div class="d-flex justify-content-center gap-3">
              <button class="btn btn-primary btn-lg px-5" routerLink="/register">
                <i class="fas fa-rocket me-2"></i>
                Get Started Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 100px 0;
      min-height: 70vh;
      display: flex;
      align-items: center;
    }
    
    .card {
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    
    .card:hover {
      transform: translateY(-10px);
      box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
    }
    
    .display-6 i {
      font-size: 4rem;
    }
    
    .bg-primary.rounded-circle {
      font-size: 1.5rem;
    }
    
    .bg-success.rounded-circle {
      font-size: 1.5rem;
    }
    
    .bg-warning.rounded-circle {
      font-size: 1.5rem;
    }
  `]
})
export class HomeComponent {}