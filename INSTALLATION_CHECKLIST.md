# Installation Checklist

## ✅ Pre-Installation Requirements

### System Requirements
- [ ] Windows 10 or later
- [ ] At least 4GB RAM
- [ ] At least 500MB free disk space
- [ ] Internet connection for downloads

### Software to Install
- [ ] **Node.js** (v18 or higher)
  - Download from: https://nodejs.org/
  - Choose LTS (Long Term Support) version
  - Verify: `node --version`

- [ ] **PostgreSQL** (v14 or higher)
  - Download from: https://postgresql.org/download/windows/
  - Remember your postgres password!
  - Verify: Check Services → PostgreSQL running

---

## 📦 Installation Steps

### Step 1: Verify Node.js Installation
```powershell
node --version
npm --version
```
- [ ] Node version shows v18.x.x or higher
- [ ] NPM version shows 9.x.x or higher

### Step 2: Verify PostgreSQL Installation
```powershell
# Check if PostgreSQL service is running
Get-Service -Name postgresql*
```
- [ ] Service status shows "Running"
- [ ] You know the postgres user password

### Step 3: Navigate to Project Directory
```powershell
cd "C:\Users\St.Columba's Acc PC\Workspace\st_columba_school_portal"
```
- [ ] Directory exists
- [ ] All project files present

### Step 4: Install Dependencies
```powershell
npm install
```
**Wait for completion (may take 2-5 minutes)**
- [ ] No error messages
- [ ] node_modules folder created
- [ ] package-lock.json created

### Step 5: Setup Environment File
```powershell
# Copy the example file
Copy-Item .env.example .env

# Edit the .env file
notepad .env
```

**Configure these values:**
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/st_columba_school"
NEXTAUTH_SECRET="your-super-secret-key-change-in-production-12345678"
NEXTAUTH_URL="http://localhost:3000"
```

- [ ] Replace YOUR_PASSWORD with your PostgreSQL password
- [ ] Keep quotes around the values
- [ ] Save and close the file

### Step 6: Generate Prisma Client
```powershell
npx prisma generate
```
- [ ] Completes without errors
- [ ] Shows "Generated Prisma Client"

### Step 7: Create Database Schema
```powershell
npx prisma db push
```
- [ ] Connects to database successfully
- [ ] Creates all tables
- [ ] Shows "Database is now in sync"

### Step 8: Seed Database with Sample Data
```powershell
npx prisma db seed
```
**You should see:**
- [ ] ✓ Admin user created
- [ ] ✓ Teacher user created
- [ ] ✓ Class created
- [ ] ✓ Subjects created
- [ ] ✓ Parent user created
- [ ] ✓ Student user created
- [ ] ✓ Report created
- [ ] ✓ Grades created
- [ ] ✓ Assignment created
- [ ] ✓ Events created
- [ ] ✓ Announcement created
- [ ] ✅ Database seeded successfully!

### Step 9: Start Development Server
```powershell
npm run dev
```
- [ ] Server starts without errors
- [ ] Shows "Ready on http://localhost:3000"
- [ ] No error messages in console

---

## 🧪 Testing the Installation

### Test 1: Access Home Page
1. Open browser: http://localhost:3000
2. Check:
   - [ ] Page loads successfully
   - [ ] School name displays
   - [ ] Login button visible
   - [ ] No console errors

### Test 2: Login as Student
1. Click "Login" button
2. Enter credentials:
   - Email: `student@stcolumba.edu`
   - Password: `password123`
3. Click "Sign In"
4. Check:
   - [ ] Redirects to student dashboard
   - [ ] Student name displays
   - [ ] Stats cards show
   - [ ] No errors

### Test 3: View Report Card
1. Click "Report Cards" in sidebar
2. Check:
   - [ ] Report list shows
   - [ ] Click on a report
   - [ ] Report opens with all fields
   - [ ] Performance graph displays
   - [ ] Print button works

### Test 4: Login as Other Roles
Test each role:

**Teacher:**
- [ ] Email: `teacher@stcolumba.edu`
- [ ] Password: `password123`
- [ ] Dashboard loads correctly

**Parent:**
- [ ] Email: `parent@stcolumba.edu`
- [ ] Password: `password123`
- [ ] Can see child information

**Admin:**
- [ ] Email: `admin@stcolumba.edu`
- [ ] Password: `password123`
- [ ] Admin dashboard accessible

---

## 🔧 Troubleshooting

### Issue: "npm: command not found"
**Solution:**
1. Node.js not installed or not in PATH
2. Reinstall Node.js
3. Restart PowerShell
4. Try again

- [ ] Fixed

### Issue: "Database connection failed"
**Solution:**
1. Check PostgreSQL is running:
   ```powershell
   Get-Service -Name postgresql*
   ```
2. Verify password in .env file
3. Check database URL format
4. Try:
   ```powershell
   npx prisma db push
   ```

- [ ] Fixed

### Issue: "Port 3000 already in use"
**Solution:**
1. Another app is using port 3000
2. Stop other app, OR
3. Use different port:
   ```powershell
   npm run dev -- -p 3001
   ```
4. Access at http://localhost:3001

- [ ] Fixed

### Issue: "Module not found" errors
**Solution:**
1. Delete node_modules:
   ```powershell
   Remove-Item -Recurse -Force node_modules
   ```
2. Clear npm cache:
   ```powershell
   npm cache clean --force
   ```
3. Reinstall:
   ```powershell
   npm install
   ```

- [ ] Fixed

### Issue: Prisma errors
**Solution:**
1. Regenerate Prisma client:
   ```powershell
   npx prisma generate
   ```
2. Reset database:
   ```powershell
   npx prisma db push --force-reset
   npx prisma db seed
   ```

- [ ] Fixed

---

## 📊 Verification Checklist

### Database Verification
Open Prisma Studio to verify data:
```powershell
npx prisma studio
```

Check tables exist:
- [ ] User (should have 4 users)
- [ ] Student (should have 1 student)
- [ ] Teacher (should have 1 teacher)
- [ ] Parent (should have 1 parent)
- [ ] Class (should have 1 class)
- [ ] Subject (should have 3 subjects)
- [ ] Report (should have 1 report)
- [ ] Grade (should have 3 grades)
- [ ] Assignment (should have 1 assignment)
- [ ] Event (should have 2 events)
- [ ] Announcement (should have 1 announcement)

### Feature Verification
- [ ] Login works for all roles
- [ ] Student can view report card
- [ ] Report card shows performance graph
- [ ] All report fields present
- [ ] Navigation works
- [ ] Logout works
- [ ] Pages are responsive
- [ ] Print button works

---

## 🎉 Success Criteria

### Installation is successful if:
- ✅ All dependencies installed
- ✅ Database created and seeded
- ✅ Development server starts
- ✅ Home page loads
- ✅ Login works for all roles
- ✅ Report cards display correctly
- ✅ Performance graph shows
- ✅ All navigation works
- ✅ No console errors

---

## 📝 Post-Installation

### Recommended Next Steps:
1. [ ] Read the README.md
2. [ ] Review FEATURES.md
3. [ ] Test all user roles
4. [ ] Customize school information
5. [ ] Add real users
6. [ ] Create actual classes
7. [ ] Generate real reports

### Optional: View Database GUI
```powershell
npx prisma studio
```
- Opens at http://localhost:5555
- Browse and edit data visually

---

## 🔐 Security Checklist

Before deploying to production:
- [ ] Change NEXTAUTH_SECRET in .env
- [ ] Use strong database password
- [ ] Update default user passwords
- [ ] Enable HTTPS
- [ ] Set up backup system
- [ ] Configure firewall
- [ ] Enable rate limiting
- [ ] Set up monitoring

---

## 📞 Support

If you encounter issues:

1. **Check Logs**
   - Look at terminal output
   - Check browser console (F12)

2. **Review Documentation**
   - README.md
   - SETUP_INSTRUCTIONS.md
   - QUICKSTART.md

3. **Common Issues**
   - Database connection → Check PostgreSQL
   - Port conflicts → Use different port
   - Module errors → Reinstall dependencies

4. **Database Issues**
   - Reset: `npx prisma db push --force-reset`
   - Reseed: `npx prisma db seed`

---

## ✅ Final Verification

Before considering installation complete:

### Functional Tests
- [ ] Can login as admin
- [ ] Can login as teacher
- [ ] Can login as parent
- [ ] Can login as student
- [ ] Student report card displays
- [ ] Performance graph shows
- [ ] All menu items work
- [ ] Can logout successfully

### Visual Tests
- [ ] Pages look correct
- [ ] No layout issues
- [ ] Icons display properly
- [ ] Colors are correct
- [ ] Responsive on mobile
- [ ] Print layout works

### Data Tests
- [ ] User data present
- [ ] Report data shows
- [ ] Grades display
- [ ] Events show on calendar
- [ ] Announcements visible

---

## 🎓 Installation Complete!

If all checks pass:
- ✅ Installation successful
- ✅ System is functional
- ✅ Ready to use
- ✅ Ready for customization

**Next:** Customize the system with your actual school data!

---

**Date Installed:** ___________________

**Installed By:** ___________________

**Notes:** 
_________________________________
_________________________________
_________________________________
