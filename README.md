# MetLife Health Risk Assessment - Frontend

A modern Angular 17 application providing a comprehensive user interface for the Health Risk Assessment backend API.

## Features

### 🔐 Authentication
- User registration and login
- JWT token-based authentication
- Protected routes with auth guards
- Automatic token refresh handling

### 🏠 Dashboard
- Personal health assessment overview
- Risk score visualization with interactive gauges
- Assessment history and trends
- Quick action cards for common tasks

### 📋 Health Assessment Form
- Multi-step guided assessment process
- Form validation and error handling
- Real-time progress tracking
- Comprehensive health data collection including:
  - Basic information (age, gender, height, weight)
  - Lifestyle factors (smoking, exercise, diet, sleep)
  - Health metrics (blood pressure, cholesterol, blood sugar)
  - Family history and hereditary diseases
  - Medical history and current conditions

### 📊 Results Visualization
- Interactive risk gauge charts
- Detailed breakdown of specific risks (heart disease, diabetes, cancer)
- Personalized health recommendations
- Printable and downloadable reports
- Risk trend analysis over time

### 🎨 Modern UI/UX
- Bootstrap 5.3 responsive design
- Font Awesome icons
- Smooth animations and transitions
- Mobile-first responsive layout
- Accessibility features

## Technical Stack

- **Framework**: Angular 17 (Standalone Components)
- **Language**: TypeScript 5.2
- **UI Framework**: Bootstrap 5.3
- **Icons**: Font Awesome 6
- **HTTP Client**: Angular HttpClient with interceptors
- **Forms**: Reactive Forms with validation
- **Routing**: Angular Router with guards
- **Build Tool**: Angular CLI with Webpack
- **Styling**: SCSS

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── dashboard/
│   │   ├── home/
│   │   └── assessment/
│   │       ├── assessment-form/
│   │       └── assessment-results/
│   ├── services/
│   │   ├── auth.service.ts
│   │   └── health-assessment.service.ts
│   ├── models/
│   │   └── types.ts
│   ├── guards/
│   │   └── auth.guard.ts
│   ├── interceptors/
│   │   └── auth.interceptor.ts
│   ├── app.component.ts
│   ├── app.routes.ts
│   └── main.ts
├── styles.scss
├── index.html
└── assets/
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Angular CLI 17
- Backend API running on localhost:8080

### Installation

1. **Clone the repository and navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx @angular/cli serve --proxy-config proxy.conf.json
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

### Backend API Configuration

The frontend is configured to proxy API requests to the backend running on `localhost:8080`. The proxy configuration is in `proxy.conf.json`:

```json
{
  "/api/*": {
    "target": "http://localhost:8080",
    "secure": false,
    "changeOrigin": true,
    "logLevel": "debug"
  }
}
```

## API Integration

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Assessment Endpoints
- `GET /api/assessments` - Get all assessments
- `GET /api/assessments/{id}` - Get specific assessment
- `GET /api/assessments/user/{userId}` - Get user's assessments
- `POST /api/assessments` - Create new assessment
- `PUT /api/assessments/{id}` - Update assessment
- `DELETE /api/assessments/{id}` - Delete assessment

## Key Components

### AppComponent
Main application shell with navigation, authentication status, and routing outlet.

### AuthService
Handles user authentication, token management, and user session state.

### HealthAssessmentService
Manages all health assessment operations including CRUD operations and form data utilities.

### AuthGuard
Route protection ensuring only authenticated users can access protected routes.

### AssessmentFormComponent
Multi-step form component with comprehensive validation and user experience features:
- 5-step wizard interface
- Real-time validation
- Progress tracking
- Conditional logic for hereditary diseases

### AssessmentResultsComponent
Comprehensive results display with:
- Interactive risk visualization
- Detailed health profile
- Personalized recommendations
- Export capabilities

### DashboardComponent
User dashboard featuring:
- Assessment statistics
- Recent assessments
- Quick actions
- Health journey tracking

## Form Validation

The application implements comprehensive form validation:

### Registration Form
- Username: Required, minimum 3 characters
- Email: Required, valid email format
- Password: Required, minimum 6 characters
- Confirm Password: Required, must match password

### Assessment Form
- **Step 1 (Basic Info)**: Age (1-120), Gender, Height (50-300cm), Weight (20-500kg)
- **Step 2 (Lifestyle)**: All fields required with predefined options
- **Step 3 (Health Metrics)**: Blood pressure, cholesterol, blood sugar levels
- **Step 4 (Medical History)**: Optional fields for detailed medical information
- **Step 5 (Review)**: Final validation before submission

## Styling and Theming

### Color Scheme
- Primary: #007bff (Bootstrap Blue)
- Success: #28a745 (Green)
- Warning: #ffc107 (Yellow)
- Danger: #dc3545 (Red)

### Custom SCSS Features
- Gradient backgrounds for hero sections
- Card hover effects with smooth transitions
- Custom form styling with focus states
- Responsive design patterns
- Print-friendly styles for reports

## Security Features

### Authentication Security
- JWT token storage in localStorage
- Automatic token injection via HTTP interceptors
- Token expiration checking
- Secure logout functionality

### Form Security
- Input validation and sanitization
- CSRF protection through Angular's built-in features
- Secure HTTP-only communication with backend

## Performance Optimizations

### Bundle Optimization
- Standalone components for better tree-shaking
- Lazy loading potential for future route modules
- Optimized bundle sizes with Angular CLI

### User Experience
- Loading states for all async operations
- Error handling with user-friendly messages
- Smooth animations and transitions
- Responsive design for all device sizes

## Testing Strategy

### Unit Testing
- Component testing with Angular Testing Utilities
- Service testing with HTTP mocking
- Form validation testing

### E2E Testing
- User flow testing for complete assessment process
- Authentication flow testing
- Cross-browser compatibility testing

## Deployment

### Build for Production
```bash
npm run build
```

### Environment Configuration
Configure environment-specific settings in `src/environments/`:
- API endpoint URLs
- Feature flags
- Analytics configuration

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Accessibility

- ARIA labels for screen readers
- Keyboard navigation support
- High contrast mode compatibility
- Semantic HTML structure

## Future Enhancements

### Planned Features
- Dark mode theme
- Multi-language support (i18n)
- Progressive Web App (PWA) capabilities
- Advanced data visualization charts
- Health trend analysis
- Integration with health devices
- Social sharing of results
- Healthcare provider sharing

### Technical Improvements
- State management with NgRx
- Advanced caching strategies
- Offline functionality
- Push notifications
- Advanced analytics

## Contributing

1. Follow Angular style guide
2. Use conventional commit messages
3. Add unit tests for new features
4. Update documentation
5. Ensure accessibility compliance

## License

This project is licensed under the MIT License.

## Support

For technical support or questions:
- Create an issue in the repository
- Contact the development team
- Check the API documentation

---

Built with ❤️ using Angular 17 and Bootstrap 5