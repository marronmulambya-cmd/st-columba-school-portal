#!/bin/bash

echo "🎓 St. Columba's School Portal - Replit Setup"
echo "=============================================="
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma Client
echo "🔧 Generating Prisma Client..."
npx prisma generate

# Setup database
echo "🗄️ Setting up database..."
npx prisma db push --accept-data-loss

# Seed database
echo "🌱 Seeding database with sample data..."
npx prisma db seed

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 Starting development server..."
echo "📧 Login Credentials:"
echo "   Admin:   admin@stcolumba.edu / password123"
echo "   Teacher: teacher@stcolumba.edu / password123"
echo "   Parent:  parent@stcolumba.edu / password123"
echo "   Student: student@stcolumba.edu / password123"
echo ""

npm run dev
