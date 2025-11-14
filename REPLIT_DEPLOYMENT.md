# Deploy to Replit - Step by Step Guide

## 🚀 Run Your School Portal Online (No Installation Needed!)

### What is Replit?
- Free online development environment
- Runs in your browser
- No software installation needed
- Provides free PostgreSQL database
- Instant preview and sharing

---

## 📋 Step-by-Step Instructions

### Step 1: Create Replit Account
1. Go to **https://replit.com**
2. Click **"Sign up"**
3. Sign up with Google, GitHub, or Email (FREE)
4. Confirm your email if required

---

### Step 2: Create a New Repl

#### Option A: Upload Your Code (Easiest)
1. Click **"+ Create Repl"** button
2. Choose **"Import from GitHub"** or **"Upload files"**
3. If uploading:
   - Click **"Upload folder"**
   - Select the entire `st_columba_school_portal` folder
   - Wait for upload to complete

#### Option B: From GitHub (If code is on GitHub)
1. First, I need to help you push code to GitHub
2. Then use **"Import from GitHub"**
3. Paste your repository URL

---

### Step 3: Configure the Repl

After upload:
1. Replit will detect it's a **Next.js** project
2. Click **"Done"** or **"Configure"**
3. Repl name: `st-columba-school-portal`
4. Template will be auto-detected as **Node.js**

---

### Step 4: Add PostgreSQL Database

1. In your Repl, look at the left sidebar
2. Click the **"Tools"** icon (🔧) or find **"Database"**
3. Search for **"PostgreSQL"**
4. Click **"Add PostgreSQL"**
5. Replit will automatically:
   - Install PostgreSQL
   - Create a database
   - Set the `DATABASE_URL` environment variable

---

### Step 5: Set Environment Variables

1. Click the **"Secrets"** tab (🔒) or "Tools" → "Secrets"
2. Add these secrets (one by one):

**Secret 1:**
- Key: `NEXTAUTH_SECRET`
- Value: `st-columba-school-secret-key-2024-production`

**Secret 2:**
- Key: `NEXTAUTH_URL`
- Value: Will be your Repl URL like `https://st-columba-school-portal.your-username.repl.co`
- (You can update this after first run)

**Note:** `DATABASE_URL` is automatically set by Replit when you add PostgreSQL!

---

### Step 6: Install Dependencies

1. Open the **Shell** tab at the bottom
2. Type this command and press Enter:
```bash
npm install
```
3. Wait for it to complete (2-5 minutes)
4. You'll see lots of text - that's normal!

---

### Step 7: Setup Database

In the Shell, run these commands one by one:

```bash
# Generate Prisma Client
npx prisma generate
```
Wait for it to finish, then:

```bash
# Create database tables
npx prisma db push
```
Wait for it to finish, then:

```bash
# Add sample data
npx prisma db seed
```

You should see:
- ✓ Admin user created
- ✓ Teacher user created
- ✓ Student user created
- ✓ Parent user created
- ✅ Database seeded successfully!

---

### Step 8: Run the Application

1. Click the **"Run"** button at the top (green play button ▶️)
2. Replit will:
   - Start the server
   - Show the preview window
   - Display the URL

3. You'll see output like:
```
ready - started server on 0.0.0.0:3000
```

4. Click **"Open in new tab"** to view your portal

---

## 🎓 Login and Test

Once the app is running, login with these credentials:

**Admin:**
- Email: `admin@stcolumba.edu`
- Password: `password123`

**Teacher:**
- Email: `teacher@stcolumba.edu`
- Password: `password123`

**Parent:**
- Email: `parent@stcolumba.edu`
- Password: `password123`

**Student:**
- Email: `student@stcolumba.edu`
- Password: `password123`

---

## 🔧 Troubleshooting

### Issue: "npm install" fails
**Solution:**
1. Click Shell tab
2. Run: `npm cache clean --force`
3. Run: `npm install` again

---

### Issue: "Database connection failed"
**Solution:**
1. Make sure PostgreSQL is added in Tools
2. Check Secrets tab has `DATABASE_URL`
3. In Shell run:
   ```bash
   echo $DATABASE_URL
   ```
   Should show a PostgreSQL connection string
4. If empty, re-add PostgreSQL from Tools

---

### Issue: Prisma errors
**Solution:**
In Shell:
```bash
npx prisma generate
npx prisma db push --force-reset
npx prisma db seed
```

---

### Issue: Port already in use
**Solution:**
1. Stop the running process
2. Click "Run" button again

---

### Issue: "NEXTAUTH_URL" warning
**Solution:**
1. Go to Secrets tab
2. Update `NEXTAUTH_URL` to your actual Repl URL
3. Format: `https://st-columba-school-portal.your-username.repl.co`
4. Restart the app

---

## 📱 Sharing Your Portal

### Get the URL:
1. Your app runs at: `https://your-repl-name.your-username.repl.co`
2. Copy this URL
3. Share with teachers, parents, students

### Keep it Running 24/7:
1. Replit free tier stops after inactivity
2. Upgrade to **Replit Hacker** plan for always-on
3. Or use the "Always On" boost (paid feature)

---

## 🎨 Customization

### Change School Name:
1. Edit `app/page.tsx`
2. Edit `components/dashboard/Header.tsx`
3. Edit `components/reports/ReportCard.tsx`

### Change Colors:
1. Edit `tailwind.config.ts`
2. Modify the color values in the `theme` section

### Add Logo:
1. Add image to `public/` folder
2. Update components to use your logo

---

## 💾 Database Management

### View Database:
In Shell:
```bash
npx prisma studio
```
- Opens database GUI
- Browse and edit data
- Make changes directly

### Backup Database:
Replit provides automatic backups, or export using Prisma Studio

### Reset Database:
In Shell:
```bash
npx prisma db push --force-reset
npx prisma db seed
```

---

## 🚀 Production Deployment

For a real production environment, consider:

### Option 1: Deploy from Replit
1. Click "Deploy" button in Replit
2. Choose deployment type
3. Follow Replit's deployment wizard

### Option 2: Deploy to Vercel
1. Connect your Replit to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

### Option 3: Deploy to Railway
1. Export from Replit
2. Push to GitHub
3. Connect Railway to GitHub
4. Auto-deploy

---

## ✅ Quick Commands Reference

**Install dependencies:**
```bash
npm install
```

**Setup database:**
```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

**Start development server:**
```bash
npm run dev
```

**Open database GUI:**
```bash
npx prisma studio
```

**Reset everything:**
```bash
npm install
npx prisma generate
npx prisma db push --force-reset
npx prisma db seed
npm run dev
```

---

## 📞 Need Help?

### Replit Support:
- Replit Docs: https://docs.replit.com
- Replit Community: https://replit.com/talk
- Replit Support: support@replit.com

### Project Issues:
- Check console for errors
- Review Shell output
- Check environment variables in Secrets

---

## 🎉 Success Checklist

After setup, verify:
- [ ] App runs without errors
- [ ] Can access the URL
- [ ] Login page loads
- [ ] Can login as all roles
- [ ] Student can view report cards
- [ ] Report graphs display
- [ ] All pages are accessible
- [ ] Database has sample data

---

## 🌟 Tips for Best Experience

1. **Keep Replit Tab Open**: Free tier may sleep
2. **Save Regularly**: Replit auto-saves, but be careful
3. **Use Shell**: For running commands
4. **Check Console**: For debugging errors
5. **Environment Variables**: Use Secrets, not .env file
6. **Database**: PostgreSQL is provided by Replit
7. **Preview**: Use the built-in preview pane

---

## 📊 What You Get

✅ **Fully Functional Portal**
- Student portal with report cards
- Teacher portal for management
- Parent portal to view children
- Admin dashboard

✅ **Interactive Features**
- Performance graphs
- Calendar
- Messaging system
- Notifications

✅ **Professional Design**
- Responsive on all devices
- Print-ready reports
- Modern interface

✅ **Sample Data**
- 4 users (one per role)
- 1 class with students
- Sample reports with grades
- Calendar events

---

## 🎓 You're All Set!

Your school portal is now running online, accessible from anywhere!

**Default URL Pattern:**
`https://st-columba-school-portal.your-username.repl.co`

**Share this URL with your school community!**

---

## 💡 Pro Tips

### Faster Startup:
Add this to your Repl's `.replit` file (already done):
```
run = "npm run dev"
```

### Custom Domain:
- Upgrade to Replit Hacker plan
- Add your own domain
- Configure DNS settings

### SSL/HTTPS:
- Replit provides automatic HTTPS
- Your URL is secure by default

---

**🎓 St. Columba's School Portal - Now Running on Replit!**

Enjoy your online school management system! 🚀
