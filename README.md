# 🔐 .NET Authentication API with Web UI

A modern, secure authentication system built with .NET 8, featuring JWT tokens, role-based authorization, and an intuitive web interface.

## ✨ Features

- **🔒 Secure Authentication**: JWT tokens with BCrypt password hashing
- **👥 Role-Based Authorization**: Admin and User roles with proper access control
- **🔄 Token Refresh**: Secure refresh token mechanism
- **🌐 Web Interface**: Beautiful, responsive UI for easy interaction
- **📚 API Documentation**: Interactive Swagger documentation
- **🗄️ Database**: SQLite with Entity Framework Core
- **🧪 Automated tests**: Scaffolded (`AuthAPI.Tests.csproj`) — suite not implemented yet
- **🚀 Easy local start**: Batch files for quick startup

## 🚀 Quick Start

### Option 1: Use the Batch File (Recommended)
Double-click `START-API.bat` or run:
```cmd
START-API.bat
```

### Option 2: Manual Start
```cmd
dotnet run --project AuthAPI.csproj
```

### Option 3: Quick Development Start
```cmd
QUICK-START.bat
```

## 🌐 Access Points

Once running, the application is available at:

- **Web Interface**: https://localhost:7001
- **API Endpoints**: https://localhost:7001/api/auth/*
- **Swagger Documentation**: https://localhost:7001/swagger
- **HTTP (redirects to HTTPS)**: http://localhost:5001

## 🎯 Web Interface Features

The web UI provides an intuitive interface for:

### 🏠 Dashboard
- System status monitoring
- Feature overview
- Quick access to all functionality

### 🔐 Authentication
- **User Registration**: Create new accounts with form validation
- **User Login**: Secure login with username/email
- **Profile Management**: View and manage user information
- **Session Management**: Automatic token handling

### 🧪 API Testing
- **Health Check**: Test API connectivity
- **Password Service**: Verify encryption functionality
- **Real-time Results**: Live API testing interface

## 📡 API Endpoints

### Public Endpoints
```
GET  /api/auth/health           - API health check
POST /api/auth/register         - User registration
POST /api/auth/login            - User login
POST /api/auth/refresh          - Refresh access token
POST /api/auth/test-password    - Test password hashing
```

### Protected Endpoints (Require JWT Token)
```
GET  /api/auth/profile          - Get user profile
POST /api/auth/change-password  - Change password
POST /api/auth/revoke           - Revoke refresh token
POST /api/auth/revoke-all       - Revoke all user tokens
```

## 📋 API Usage Examples

### Registration
```bash
curl -X POST https://localhost:7001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "securePassword123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### Login
```bash
curl -X POST https://localhost:7001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "password": "securePassword123"
  }'
```

### Access Protected Endpoint
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  https://localhost:7001/api/auth/profile
```

## 🗄️ Database Schema

The system uses SQLite with the following tables:

- **Users**: User accounts and profile information
- **Roles**: Admin and User roles
- **UserRoles**: Many-to-many relationship between users and roles
- **RefreshTokens**: Secure refresh tokens for extended sessions

## 🛡️ Security Features

### Password Security
- **BCrypt Hashing**: Industry-standard password encryption
- **Salt Generation**: Unique salt for each password
- **Minimum Requirements**: 6+ characters (configurable)

### JWT Security
- **Short-lived Access Tokens**: 15 minutes (development: 60 minutes)
- **Secure Refresh Tokens**: 7 days (development: 30 days)
- **Token Revocation**: Individual and bulk token invalidation
- **Claims-based Authorization**: Role and user information in tokens

### API Security
- **HTTPS Enforcement**: All communication encrypted
- **CORS Configuration**: Proper cross-origin setup
- **Input Validation**: Comprehensive request validation
- **Error Handling**: Secure error responses without data leakage

## 🔧 Configuration

### JWT Settings (appsettings.json)
```json
{
  "JwtSettings": {
    "SecretKey": "Your-Secret-Key-Here",
    "Issuer": "AuthAPI",
    "Audience": "AuthAPI-Users",
    "AccessTokenExpirationMinutes": 15,
    "RefreshTokenExpirationDays": 7
  }
}
```

### Database Settings
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=auth.db"
  }
}
```

## 🧪 Testing

### Manual Testing
The web interface includes built-in testing tools:
1. Navigate to https://localhost:7001
2. Try the "Try Authentication" feature
3. Use the API testing section

### Automated tests (coming soon)
`AuthAPI.Tests.csproj` is wired (xUnit, Moq, FluentAssertions, AspNetCore.Mvc.Testing) but there are no test classes yet — `dotnet test` will not exercise the API until those land.

### Smoke script (manual)
With the API already running:
```bash
pwsh ./test-basic.ps1
```
Hits health + password-hash endpoints only. Not a substitute for an automated suite.

## 📁 Project Structure

```
AuthAPI/
├── Controllers/          # API controllers
├── Data/                # Database context
├── DTOs/                # Data transfer objects
├── Mapping/             # AutoMapper profiles
├── Models/              # Entity models
├── Repositories/        # Data access layer
├── Services/            # Business logic
├── wwwroot/             # Web UI files
│   ├── css/            # Stylesheets
│   ├── js/             # JavaScript
│   └── index.html      # Main web interface
├── Migrations/          # EF Core migrations
├── Program.cs           # Application startup
├── START-API.bat        # Easy startup script
└── QUICK-START.bat      # Development startup
```

## 🌟 Key Technologies

- **.NET 8**: Latest .NET framework
- **Entity Framework Core**: ORM for database operations
- **SQLite**: Lightweight database for development
- **JWT Bearer**: Token-based authentication
- **BCrypt.NET**: Password hashing
- **AutoMapper**: Object mapping
- **Swagger/OpenAPI**: API documentation
- **FluentValidation**: Input validation

## 🚀 Development

### Prerequisites
- .NET 8 SDK
- Any modern browser
- Optional: Visual Studio or VS Code

### Setup for Development
1. Clone or download the project
2. Open terminal in project directory
3. Run `START-API.bat`
4. Open https://localhost:7001 in your browser

### Building
```bash
dotnet build
```

### Running
```bash
dotnet run --project AuthAPI.csproj
```

## 🎨 Web UI Features

### Modern Design
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Beautiful Animations**: Smooth transitions and hover effects
- **Professional Styling**: Clean, modern interface
- **Keyboard / contrast**: Not WCAG-audited — treat as a demo UI, not a compliance claim

### User Experience
- **Real-time Feedback**: Instant validation and notifications
- **Loading States**: Visual feedback during operations
- **Error Handling**: User-friendly error messages
- **Session Management**: Automatic login persistence

### Developer Tools
- **API Testing**: Built-in testing interface
- **Health Monitoring**: Real-time API status
- **Token Management**: Visual token handling
- **Debug Information**: Helpful development tools

## 🔒 Production Considerations

This project is a learning / portfolio demo. Do **not** treat it as production-ready until the checklist below is actually completed.

### Security Checklist
- [ ] Change default JWT secret key
- [ ] Enable HTTPS certificates
- [ ] Configure production database
- [ ] Set up proper CORS origins
- [ ] Enable rate limiting
- [ ] Configure logging levels
- [ ] Set up monitoring

### Deployment
- Use environment-specific configuration files
- Configure production database connection
- Set up reverse proxy (IIS/Nginx)
- Enable application insights
- Configure automated backups

## 📞 Support

### Getting Help
- Check the Swagger documentation at `/swagger`
- Review the web interface examples
- Test endpoints using the built-in testing tools

### Troubleshooting
- Ensure .NET 8 SDK is installed
- Check that ports 7001 and 5001 are available
- Verify SSL certificate trust (run `dotnet dev-certs https --trust`)
- Check application logs for specific errors

## 🎉 Success!

Your authentication API is now running with:
- ✅ JWT authentication + refresh tokens
- ✅ Web UI for register / login / profile
- ✅ Role-based authorization (Admin / User)
- ✅ Interactive Swagger docs
- ⚠️ Not production-hardened yet — see the checklist above

Visit https://localhost:7001 to start using the system.