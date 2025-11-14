# St. Columba's Presbyterian School Portal

A comprehensive school management portal built with Next.js 14, featuring role-based access for Students, Teachers, Parents, and Administrators.

## 🎯 Features

### 🎓 Student Portal
- View detailed report cards with:
  - Student name and admission number
  - Per-class performance graphs
  - Mean grade, total marks, and mean marks
  - Class position
  - Grade key
  - Remarks from class teacher and head teacher
- Access assignments and deadlines
- View school calendar
- Secure messaging with teachers

### 👨‍🏫 Teacher Portal
- Manage classes and students
- Create and grade assignments
- Generate comprehensive report cards
- View class performance analytics
- Communication with parents and students

### 👪 Parent Portal
- View individual children's information
- Access report cards and performance data
- Monitor assignments and due dates
- View school calendar
- Message teachers and staff

### 🔧 Admin Dashboard
- User management (CRUD operations)
- Create and manage announcements
- School-wide calendar management
- System oversight and statistics
- Content management

### 🔔 Realtime Features
- Notifications for new messages
- Assignment reminders
- Grade updates alerts
- School announcements

### 📊 Report Cards Include:
- Student name and admission number
- Interactive performance graph (bar chart)
- Subject-wise grades and marks
- Overall mean grade and mean marks
- Total marks
- Class position
- Comprehensive grade key
- Class teacher remarks
- Head teacher remarks
- Print and PDF export functionality

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Charts**: Recharts
- **UI Components**: Lucide React Icons
- **Notifications**: Sonner

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## 🚀 Installation & Setup

### 1. Install Node.js
Download and install from [nodejs.org](https://nodejs.org/)

### 2. Install PostgreSQL
Download and install from [postgresql.org](https://www.postgresql.org/download/)

### 3. Clone & Install Dependencies

```bash
cd "C:\Users\St.Columba's Acc PC\Workspace\st_columba_school_portal"
npm install
```

### 4. Setup Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/st_columba_school"
NEXTAUTH_SECRET="your-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

Replace `YOUR_PASSWORD` with your PostgreSQL password.

### 5. Initialize Database

```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Default Login Credentials

After seeding the database, use these credentials:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@stcolumba.edu | password123 |
| Teacher | teacher@stcolumba.edu | password123 |
| Parent | parent@stcolumba.edu | password123 |
| Student | student@stcolumba.edu | password123 |

## 📁 Project Structure

```
st_columba_school_portal/
├── app/                          # Next.js app directory
│   ├── (auth)/                  # Authentication routes
│   │   └── login/               # Login page
│   ├── admin/                   # Admin dashboard
│   │   ├── layout.tsx           # Admin layout with navigation
│   │   └── page.tsx             # Admin dashboard home
│   ├── teacher/                 # Teacher portal
│   │   ├── layout.tsx           # Teacher layout
│   │   └── page.tsx             # Teacher dashboard
│   ├── student/                 # Student portal
│   │   ├── reports/             # Report cards
│   │   │   ├── [id]/            # Individual report view
│   │   │   └── page.tsx         # Reports list
│   │   ├── layout.tsx           # Student layout
│   │   └── page.tsx             # Student dashboard
│   ├── parent/                  # Parent portal
│   │   ├── layout.tsx           # Parent layout
│   │   └── page.tsx             # Parent dashboard
│   ├── api/                     # API routes
│   │   └── auth/                # NextAuth API
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
├── components/                   # Reusable components
│   ├── dashboard/               # Dashboard components
│   │   ├── DashboardLayout.tsx  # Main dashboard layout
│   │   ├── Header.tsx           # Dashboard header
│   │   └── Sidebar.tsx          # Navigation sidebar
│   └── reports/                 # Report components
│       └── ReportCard.tsx       # Detailed report card with graph
├── lib/                         # Utility functions
│   ├── prisma.ts                # Prisma client
│   ├── auth.ts                  # NextAuth configuration
│   └── utils.ts                 # Helper functions
├── prisma/                      # Database
│   ├── schema.prisma            # Database schema
│   └── seed.js                  # Seed data
├── types/                       # TypeScript types
│   └── next-auth.d.ts           # NextAuth type extensions
├── public/                      # Static assets
├── .env.example                 # Environment variables template
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── tailwind.config.ts           # Tailwind CSS config
└── next.config.js               # Next.js config
```

## 🎨 Key Components

### Report Card Component
Located at `components/reports/ReportCard.tsx`, this component displays:
- School header with logo
- Student information (name, admission number, class)
- Subject grades table
- Interactive performance graph using Recharts
- Overall performance summary
- Comprehensive grade key
- Teacher remarks sections
- Print-friendly styling

### Dashboard Layout
Located at `components/dashboard/DashboardLayout.tsx`, provides:
- Consistent header across all portals
- Role-specific navigation sidebar
- User profile display
- Logout functionality

## 📊 Database Schema

Key models:
- **User**: Base user with role (ADMIN, TEACHER, STUDENT, PARENT)
- **Student**: Student profiles with admission numbers
- **Teacher**: Teacher profiles with subjects
- **Parent**: Parent profiles linked to students
- **Class**: Class/grade management
- **Subject**: Subject definitions
- **Report**: Student reports with grades and remarks
- **Grade**: Individual subject grades
- **Assignment**: Assignments and deadlines
- **Event**: Calendar events
- **Message**: Internal messaging
- **Notification**: System notifications
- **Announcement**: School announcements

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT-based session management
- Role-based access control
- Protected API routes
- Server-side authentication checks

## 🎯 Role-Based Access

Each role has specific access:

- **Students**: View own reports, assignments, and messages
- **Teachers**: Manage classes, create reports, and assignments
- **Parents**: View children's information and reports
- **Admins**: Full system access and management

## 📱 Responsive Design

The portal is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🖨️ Report Features

Reports can be:
- Viewed online with interactive graphs
- Printed directly from browser
- Downloaded as PDF (implementation ready)
- Shared with parents

## 🚀 Production Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deployment Options

- **Vercel** (Recommended for Next.js)
- **Netlify**
- **AWS/Azure**
- **DigitalOcean**

### Environment Variables for Production

Ensure these are set:
- `DATABASE_URL`: Production database URL
- `NEXTAUTH_SECRET`: Strong random secret
- `NEXTAUTH_URL`: Production URL

## 📝 Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npx prisma studio    # Open Prisma Studio (database GUI)
npx prisma db push   # Push schema changes to database
npx prisma db seed   # Seed database with sample data
```

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env
- Verify postgres user password

### Port Already in Use
```bash
npm run dev -- -p 3001
```

### Module Not Found
```bash
npm install
npm cache clean --force
```

## 📧 Support

For issues or questions:
- Check the documentation
- Review the code comments
- Contact system administrator

## 📄 License

This project is proprietary software for St. Columba's Presbyterian School.

## 🙏 Acknowledgments

Built with modern web technologies:
- Next.js team for the amazing framework
- Prisma team for the excellent ORM
- Tailwind CSS for utility-first styling
- Recharts for beautiful charts

---

© 2024 St. Columba's Presbyterian School. All rights reserved.
