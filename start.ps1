# St. Columba's School Portal - Startup Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "St. Columba's Presbyterian School Portal" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js is installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if PostgreSQL is accessible
Write-Host "Checking PostgreSQL connection..." -ForegroundColor Yellow

# Check if .env file exists
if (-Not (Test-Path ".env")) {
    Write-Host "✗ .env file not found!" -ForegroundColor Red
    Write-Host "Creating .env file from template..." -ForegroundColor Yellow
    
    if (Test-Path ".env.example") {
        Copy-Item ".env.example" ".env"
        Write-Host "✓ .env file created" -ForegroundColor Green
        Write-Host "⚠ Please edit .env file and set your DATABASE_URL" -ForegroundColor Yellow
        Write-Host "⚠ Then run this script again" -ForegroundColor Yellow
        exit 0
    } else {
        Write-Host "✗ .env.example not found!" -ForegroundColor Red
        exit 1
    }
}

Write-Host "✓ .env file exists" -ForegroundColor Green

# Check if node_modules exists
if (-Not (Test-Path "node_modules")) {
    Write-Host ""
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Dependencies installed" -ForegroundColor Green
    } else {
        Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
        exit 1
    }
}

# Check if Prisma client is generated
Write-Host ""
Write-Host "Generating Prisma client..." -ForegroundColor Yellow
npx prisma generate
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Prisma client generated" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to generate Prisma client" -ForegroundColor Red
    exit 1
}

# Ask if user wants to setup database
Write-Host ""
$setupDb = Read-Host "Do you want to setup/reset the database? (y/N)"
if ($setupDb -eq "y" -or $setupDb -eq "Y") {
    Write-Host "Setting up database..." -ForegroundColor Yellow
    npx prisma db push --force-reset
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Database schema created" -ForegroundColor Green
        
        Write-Host "Seeding database with sample data..." -ForegroundColor Yellow
        npx prisma db seed
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✓ Database seeded" -ForegroundColor Green
        } else {
            Write-Host "✗ Failed to seed database" -ForegroundColor Red
            Write-Host "You can run 'npx prisma db seed' manually later" -ForegroundColor Yellow
        }
    } else {
        Write-Host "✗ Failed to setup database" -ForegroundColor Red
        Write-Host "Please check your DATABASE_URL in .env file" -ForegroundColor Yellow
        exit 1
    }
}

# Start the development server
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting development server..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "🚀 Application will be available at: http://localhost:3000" -ForegroundColor Green
Write-Host ""
Write-Host "📧 Default Login Credentials:" -ForegroundColor Yellow
Write-Host "   Admin:   admin@stcolumba.edu / password123" -ForegroundColor White
Write-Host "   Teacher: teacher@stcolumba.edu / password123" -ForegroundColor White
Write-Host "   Parent:  parent@stcolumba.edu / password123" -ForegroundColor White
Write-Host "   Student: student@stcolumba.edu / password123" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

npm run dev
