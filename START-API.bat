@echo off
title Authentication API Launcher
color 0A
echo.
echo ========================================
echo    .NET Authentication API Launcher
echo ========================================
echo.

echo [1/5] Checking .NET SDK...
dotnet --version >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ERROR: .NET SDK not found. Please install .NET 8 SDK.
    pause
    exit /b 1
)
echo ✓ .NET SDK found

echo.
echo [2/5] Restoring packages...
dotnet restore AuthAPI.csproj --verbosity quiet
if %ERRORLEVEL% neq 0 (
    echo ERROR: Failed to restore packages
    pause
    exit /b 1
)
echo ✓ Packages restored

echo.
echo [3/5] Building project...
dotnet build AuthAPI.csproj --configuration Release --verbosity quiet --no-restore
if %ERRORLEVEL% neq 0 (
    echo ERROR: Build failed
    pause
    exit /b 1
)
echo ✓ Build successful

echo.
echo [4/5] Updating database...
dotnet ef database update --project AuthAPI.csproj >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo WARNING: Database update failed (might already be up to date)
) else (
    echo ✓ Database updated
)

echo.
echo [5/5] Starting API server...
echo.
echo ========================================
echo    API Server Starting...
echo ========================================
echo.
echo Available at:
echo   • HTTPS: https://localhost:7001
echo   • HTTP:  http://localhost:5001  
echo   • Swagger: https://localhost:7001
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

dotnet run --project AuthAPI.csproj --configuration Release

echo.
echo Server stopped.
pause