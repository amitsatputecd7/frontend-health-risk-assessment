import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule } from '@angular/router';
import { AuthService } from './services/auth.service';
import { User } from './models/types';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule],
  template: `
    <div class="app-container">
      <nav class="navbar navbar-expand-lg navbar-light bg-white">
        <div class="container">
          <a class="navbar-brand" routerLink="/">
            <i class="fas fa-heartbeat me-2"></i>
            MetLife Health Risk Assessment
          </a>
          
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
          </button>
          
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav me-auto">
              <li class="nav-item">
                <a class="nav-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
                  <i class="fas fa-home me-1"></i>Home
                </a>
              </li>
              <li class="nav-item" *ngIf="!isLoggedIn">
                <a class="nav-link" routerLink="/login" routerLinkActive="active">
                  <i class="fas fa-sign-in-alt me-1"></i>Login
                </a>
              </li>
              <li class="nav-item" *ngIf="!isLoggedIn">
                <a class="nav-link" routerLink="/register" routerLinkActive="active">
                  <i class="fas fa-user-plus me-1"></i>Register
                </a>
              </li>
              <li class="nav-item" *ngIf="isLoggedIn">
                <a class="nav-link" routerLink="/dashboard" routerLinkActive="active">
                  <i class="fas fa-tachometer-alt me-1"></i>Dashboard
                </a>
              </li>
              <li class="nav-item" *ngIf="isLoggedIn">
                <a class="nav-link" routerLink="/assessment" routerLinkActive="active">
                  <i class="fas fa-clipboard-list me-1"></i>New Assessment
                </a>
              </li>
            </ul>
            
            <ul class="navbar-nav" *ngIf="isLoggedIn">
              <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown">
                  <i class="fas fa-user me-1"></i>{{username}}
                </a>
                <ul class="dropdown-menu">
                  <li><a class="dropdown-item" href="#"><i class="fas fa-user-cog me-2"></i>Profile</a></li>
                  <li><hr class="dropdown-divider"></li>
                  <li><a class="dropdown-item" (click)="logout()" style="cursor: pointer;">
                    <i class="fas fa-sign-out-alt me-2"></i>Logout
                  </a></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main class="main-content">
        <router-outlet></router-outlet>
      </main>

      <footer class="footer bg-dark text-light py-4 mt-5">
        <div class="container">
          <div class="row">
            <div class="col-md-6">
              <h5><i class="fas fa-heartbeat me-2"></i>MetLife Health Risk Assessment</h5>
              <p class="mb-0">Empowering healthier lives through predictive analytics.</p>
            </div>
            <div class="col-md-6 text-md-end">
              <p class="mb-0">&copy; 2024 MetLife. All rights reserved.</p>
              <small class="text-muted">Powered by AI-driven health insights</small>
            </div>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    
    .main-content {
      flex: 1;
    }
    
    .navbar-brand {
      font-weight: bold;
      font-size: 1.3rem;
    }
    
    .nav-link {
      font-weight: 500;
    }
    
    .footer {
      margin-top: auto;
    }
    
    .navbar-nav .nav-link.active {
      color: #007bff !important;
      font-weight: 600;
    }
  `]
})
export class AppComponent implements OnInit {
  title = 'MetLife Health Risk Assessment';
  isLoggedIn = false;
  username = '';

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.checkAuthStatus();
  }

  checkAuthStatus() {
    this.authService.currentUser$.subscribe((user: User | null) => {
      this.isLoggedIn = !!user;
      this.username = user?.username || '';
    });
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.isLoggedIn = false;
    this.username = '';
    // Navigate to home or login page
    window.location.href = '/';
  }
}