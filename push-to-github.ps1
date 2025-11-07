# PowerShell script to push to GitHub
# Run this script after creating your GitHub repository

Write-Host "=== Philippine Pop Culture - GitHub Push Script ===" -ForegroundColor Cyan
Write-Host ""

# Check if git is installed
try {
    git --version | Out-Null
} catch {
    Write-Host "ERROR: Git is not installed. Please install Git first." -ForegroundColor Red
    exit 1
}

Write-Host "✓ Git is installed" -ForegroundColor Green
Write-Host ""

# Get repository URL from user
$repoUrl = Read-Host "Enter your GitHub repository URL (e.g., https://github.com/username/repo-name.git)"

if ([string]::IsNullOrWhiteSpace($repoUrl)) {
    Write-Host "ERROR: Repository URL cannot be empty." -ForegroundColor Red
    exit 1
}

# Add remote origin
Write-Host "Adding remote origin..." -ForegroundColor Yellow
git remote add origin $repoUrl 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Remote might already exist. Updating..." -ForegroundColor Yellow
    git remote set-url origin $repoUrl
}

# Rename branch to main if needed
Write-Host "Setting up branch..." -ForegroundColor Yellow
git branch -M main 2>$null

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✓ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Go to your repository on GitHub" -ForegroundColor White
    Write-Host "2. Click Settings → Pages" -ForegroundColor White
    Write-Host "3. Select 'main' branch and '/ (root)' folder" -ForegroundColor White
    Write-Host "4. Click Save" -ForegroundColor White
    Write-Host ""
    Write-Host "Your site will be live at: https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "ERROR: Failed to push to GitHub." -ForegroundColor Red
    Write-Host "Make sure:" -ForegroundColor Yellow
    Write-Host "1. You've created the repository on GitHub" -ForegroundColor White
    Write-Host "2. The repository URL is correct" -ForegroundColor White
    Write-Host "3. You're authenticated with GitHub" -ForegroundColor White
}

