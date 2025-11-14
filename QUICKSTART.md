# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Node.js
1. Go to https://nodejs.org/
2. Download and install the LTS version
3. Restart your terminal after installation

### Step 2: Install PostgreSQL
1. Go to https://www.postgresql.org/download/windows/
2. Download and run the installer
3. During installation:
   - Remember the password you set for the `postgres` user
   - Use the default port `5432`
4. PostgreSQL should start automatically after installation

### Step 3: Setup the Project

Open PowerShell in the project directory and run:

```powershell
# Navigate to project
cd "C:\Users\St.Columba's Acc PC\Workspace\st_columba_school_portal"

# Install dependencies
npm install

# Create environment file
Copy-Item .env.example .env
```

### Step 4: Configure Database

Edit the `.env` file (use Notepad or any text editor):

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/st_columba_school"
NEXTAUTH_SECRET="your-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

Replace `YOUR_PASSWORD` with the PostgreSQL password you set during installation.

### Step 5: Initialize Database

```powershell
# Generate Prisma client
npx prisma generate

# Create database schema
npx prisma db push

# Seed with sample data
npx prisma db seed
```

### Step 6: Start the Server

```powershell
npm run dev
```

Or use the automated startup script:

```powershell
.\start.ps1
```

### Step 7: Login

Open http://localhost:3000 in your browser and login with:

**Admin Account:**
- Email: `admin@stcolumba.edu`
- Password: `password123`

**Teacher Account:**
- Email: `teacher@stcolumba.edu`
- Password: `password123`

**Parent Account:**
- Email: `parent@stcolumba.edu`
- Password: `password123`

**Student Account:**
- Email: `student@stcolumba.edu`
- Password: `password123`

## 🎯 What You'll See

### As a Student:
- Dashboard with your latest grades
- Report cards with interactive performance graphs
- Assignment list
- School calendar
- Messaging system

### As a Teacher:
- Dashboard with class overview
- Student management
- Create assignments
- Generate report cards
- View class performance

### As a Parent:
- Dashboard showing all your children
- Each child's report cards and grades
- Assignment tracking
- Communication with teachers

### As an Admin:
- System overview with statistics
- User management
- Announcement creation
- Calendar management
- System settings

## 📊 Report Cards Feature

The report card includes ALL required fields:
- ✅ Student Name
- ✅ Admission Number
- ✅ Per-class Performance Graph (interactive bar chart)
- ✅ Mean Grade (Overall)
- ✅ Total Marks
- ✅ Mean Marks
- ✅ Grade (for each subject)
- ✅ Position (class ranking)
- ✅ Grade Key (comprehensive grading scale)
- ✅ Class Teacher Remarks
- ✅ Head Teacher Remarks

### Viewing Report Cards:

**As a Student:**
1. Login with student credentials
2. Click "Report Cards" in the sidebar
3. Click on any report to view details
4. Use Print or Download PDF buttons

**As a Parent:**
1. Login with parent credentials
2. See all children on dashboard
3. Click "View Reports" for any child
4. Click on any report to view details

## 🔧 Troubleshooting

### "Port 3000 is already in use"
```powershell
npm run dev -- -p 3001
```

### "Database connection failed"
1. Check if PostgreSQL is running (Services → postgresql)
2. Verify the password in `.env` file
3. Make sure the database URL format is correct

### "Module not found" errors
```powershell
npm install
```

### Reset Database
```powershell
npx prisma db push --force-reset
npx prisma db seed
```

## 📖 Next Steps

1. **Customize**: Edit the school name, colors, and branding
2. **Add Users**: Use the admin panel to add real users
3. **Generate Reports**: Create actual student reports
4. **Configure**: Adjust settings in the admin panel
5. **Deploy**: Follow the README for production deployment

## 🆘 Need Help?

- Check the full [README.md](./README.md) for detailed documentation
- Review the [SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md) for step-by-step setup
- Check database with: `npx prisma studio`

## ✨ Features at a Glance

| Feature | Student | Teacher | Parent | Admin |
|---------|---------|---------|--------|-------|
| View Reports | ✅ | ✅ | ✅ | ✅ |
| Create Reports | ❌ | ✅ | ❌ | ✅ |
| Manage Users | ❌ | ❌ | ❌ | ✅ |
| View Calendar | ✅ | ✅ | ✅ | ✅ |
| Create Events | ❌ | ❌ | ❌ | ✅ |
| Messaging | ✅ | ✅ | ✅ | ✅ |
| Announcements | View | View | View | Create |

## 🎨 Key Pages

- `/` - Home page
- `/login` - Login page
- `/student` - Student dashboard
- `/student/reports` - Report cards list
- `/student/reports/[id]` - Detailed report with graph
- `/student/calendar` - School calendar
- `/teacher` - Teacher dashboard
- `/parent` - Parent dashboard
- `/admin` - Admin dashboard

---

🎓 **St. Columba's Presbyterian School Portal**

Built with ❤️ using Next.js, TypeScript, and PostgreSQL
