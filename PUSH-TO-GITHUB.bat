@echo off
title Push to GitHub - CosmonautJones
color 0A
echo.
echo ========================================
echo    Push to GitHub - CosmonautJones
echo ========================================
echo.

echo Before running this script, make sure you:
echo 1. Created a repository on GitHub.com
echo 2. Named it something like 'dotnet-auth-api'
echo 3. Did NOT initialize with README or .gitignore
echo.

set /p REPO_NAME="Enter your GitHub repository name (e.g., dotnet-auth-api): "

if "%REPO_NAME%"=="" (
    echo ERROR: Repository name cannot be empty
    pause
    exit /b 1
)

echo.
echo Setting up GitHub remote...
git remote add origin https://github.com/CosmonautJones/%REPO_NAME%.git

echo.
echo Renaming branch to main...
git branch -M main

echo.
echo Pushing to GitHub...
git push -u origin main

if %ERRORLEVEL% neq 0 (
    echo.
    echo ========================================
    echo    PUSH FAILED!
    echo ========================================
    echo.
    echo Possible reasons:
    echo - Repository doesn't exist on GitHub
    echo - You need to authenticate with GitHub
    echo - Network connection issues
    echo.
    echo Solutions:
    echo 1. Make sure the repository exists at:
    echo    https://github.com/CosmonautJones/%REPO_NAME%
    echo.
    echo 2. If authentication failed, try:
    echo    - Using GitHub Desktop
    echo    - Setting up SSH keys
    echo    - Using GitHub CLI: gh auth login
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo    SUCCESS! 🎉
echo ========================================
echo.
echo Your repository is now available at:
echo https://github.com/CosmonautJones/%REPO_NAME%
echo.
echo You can now:
echo - Share the GitHub URL
echo - Clone on other machines
echo - Set up CI/CD with GitHub Actions
echo - Collaborate with others
echo.
pause