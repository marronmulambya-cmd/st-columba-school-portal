# St. Columba's Presbyterian School Portal - Setup Instructions

## Prerequisites Installation

### Step 1: Install Node.js
1. Download Node.js LTS from: https://nodejs.org/
2. Run the installer and follow the prompts
3. After installation, restart your terminal/PowerShell
4. Verify installation: `node --version` and `npm --version`

### Step 2: Install PostgreSQL (Database)
1. Download PostgreSQL from: https://www.postgresql.org/download/windows/
2. Install with default settings
3. Remember the password you set for the postgres user
4. Default port: 5432

## Project Setup

### Step 3: Navigate to the Project Directory
```powershell
cd "C:\Users\St.Columba's Acc PC\Workspace\st_columba_school_portal"
```

### Step 4: Install Dependencies
```powershell
npm install
```

### Step 5: Setup Environment Variables
Create a `.env` file in the root directory with:
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/st_columba_school"
NEXTAUTH_SECRET="your-secret-key-here-change-this-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

### Step 6: Initialize Database
```powershell
npx prisma generate
npx prisma db push
npx prisma db seed
```

### Step 7: Run Development Server
```powershell
npm run dev
```

Open http://localhost:3000 in your browser

## Default Login Credentials (After Seeding)

### Admin
- Email: admin@stcolumba.edu
- Password: admin123

### Teacher
- Email: teacher@stcolumba.edu
- Password: teacher123

### Parent
- Email: parent@stcolumba.edu
- Password: parent123

### Student
- Email: student@stcolumba.edu
- Password: student123

## Features Access by Role

### Admin Dashboard (/admin)
- User management (Create, Update, Delete users)
- School announcements
- Content management
- System overview

### Teacher Portal (/teacher)
- Class management
- Create/grade assignments
- Generate report cards
- View student performance
- Message parents/students

### Parent Portal (/parent)
- View children's reports
- Check assignments
- View calendar events
- Message teachers

### Student Portal (/student)
- View report cards
- Check assignments
- View calendar
- Message teachers

## Project Structure
```
st_columba_school_portal/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Role-based dashboards
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
├── lib/                   # Utility functions
├── prisma/               # Database schema
├── public/               # Static assets
└── types/                # TypeScript types
```

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env file
- Verify postgres password

### Port Already in Use
- Change port: `npm run dev -- -p 3001`

### Module Not Found
- Run: `npm install`
- Clear cache: `npm cache clean --force`

## Production Deployment

### Build for Production
```powershell
npm run build
npm start
```

### Deploy Options
- Vercel (Recommended for Next.js)
- Netlify
- AWS/Azure
- DigitalOcean

## Support
For issues or questions, contact the system administrator.
