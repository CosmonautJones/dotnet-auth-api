#!/usr/bin/env pwsh

Write-Host "===== Basic API Test Script =====" -ForegroundColor Green
$baseUrl = "http://localhost:5001"
$apiUrl = "$baseUrl/api/auth"

try {
    # Test 1: Health Check
    Write-Host "1. Testing Health Check..." -ForegroundColor Yellow
    $healthResponse = Invoke-RestMethod -Uri "$apiUrl/health" -Method GET
    Write-Host "✓ Health Check: $($healthResponse.message)" -ForegroundColor Green
    
    # Test 2: Password Service
    Write-Host ""
    Write-Host "2. Testing Password Service..." -ForegroundColor Yellow
    $passwordData = @{ password = "TestPassword123!" } | ConvertTo-Json
    $passwordResponse = Invoke-RestMethod -Uri "$apiUrl/test-password" -Method POST -Body $passwordData -ContentType "application/json"
    Write-Host "✓ Password Service: $($passwordResponse.message)" -ForegroundColor Green
    Write-Host "  Hash validation: $($passwordResponse.isValid)" -ForegroundColor Gray
    
    Write-Host ""
    Write-Host "===== Basic Tests Passed! =====" -ForegroundColor Green
    Write-Host ""
    Write-Host "API is running successfully at:" -ForegroundColor Cyan
    Write-Host "  - HTTPS: https://localhost:7001" -ForegroundColor White
    Write-Host "  - HTTP: http://localhost:5001" -ForegroundColor White
    Write-Host "  - Swagger UI: https://localhost:7001" -ForegroundColor White
    Write-Host ""
    Write-Host "Available endpoints:" -ForegroundColor Cyan
    Write-Host "  GET  /api/auth/health" -ForegroundColor White
    Write-Host "  POST /api/auth/test-password" -ForegroundColor White
    
} catch {
    Write-Host ""
    Write-Host "❌ Test Failed:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}