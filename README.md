# StudentBase — Students Table App

A full-featured React TypeScript student management application with CRUD operations, search, validation, and CSV export. All data is handled in-memory (no backend required).

---

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- No UI library — fully custom CSS
- No external state management — plain React hooks

---

## Features

- ✅ View all students in a styled table (Name, Email, Age, Actions)
- ✅ Add new student with form validation
- ✅ Edit student with pre-filled form
- ✅ Delete student with confirmation dialog
- ✅ Simulated loading states (600ms delay)
- ✅ Search/filter by name, email, or age
- ✅ Export filtered or full data to CSV
- ✅ Toast notifications for all actions
- ✅ Fully responsive (mobile-friendly)

---

## Step-by-Step Setup

### Step 1 — Prerequisites

Make sure you have installed:
- **Node.js** v18 or higher → https://nodejs.org
- **npm** (comes with Node.js)

Verify with:
```bash
node --version   # should be v18+
npm --version    # should be 9+
```

---

### Step 2 — Get the project

Option A — Clone from GitHub (after you push):
```bash
git clone https://github.com/YOUR_USERNAME/students-table.git
cd students-table
```

Option B — If you already have the folder:
```bash
cd students-table
```

---

### Step 3 — Install dependencies

```bash
npm install
```

This installs React, Vite, TypeScript, and all other packages listed in `package.json`.

---

### Step 4 — Run locally

```bash
npm run dev
```

Open your browser at: **http://localhost:5173**

You should see the StudentBase app with 8 pre-loaded students.

---

### Step 5 — Build for production

```bash
npm run build
```

This creates a `dist/` folder with optimized files ready for deployment.

To preview the production build locally:
```bash
npm run preview
```

---

## Deploy to Vercel (Recommended)

### Option A — Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Run from your project root
vercel

# Follow the prompts:
# - Set up and deploy? → Y
# - Which scope? → your account
# - Link to existing project? → N
# - Project name? → students-table (or any name)
# - In which directory is your code? → ./
# - Want to modify settings? → N

# For production deploy:
vercel --prod
```

### Option B — Deploy via Vercel Dashboard

1. Push your code to GitHub (see below)
2. Go to https://vercel.com and sign in
3. Click **"Add New Project"**
4. Import your GitHub repository
5. Vercel auto-detects Vite — no config needed
6. Click **Deploy**

Your live URL will be something like: `https://students-table.vercel.app`

---

## Deploy to Netlify

### Option A — Netlify CLI

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

### Option B — Netlify Dashboard

1. Go to https://netlify.com
2. Drag and drop the `dist/` folder onto the Netlify dashboard
3. Your site is live instantly

---

## Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# First commit
git commit -m "feat: initial students table app"

# Create repo on GitHub then:
git remote add origin https://github.com/YOUR_USERNAME/students-table.git
git branch -M main
git push -u origin main
```

---

## Project Structure

```
students-table/
├── src/
│   ├── components/
│   │   ├── StudentTable.tsx    # Table with skeleton loading & empty state
│   │   ├── StudentForm.tsx     # Add/Edit modal form with validation
│   │   └── ConfirmDialog.tsx   # Delete confirmation modal
│   ├── hooks/
│   │   └── useStudents.ts      # CRUD logic + simulated loading
│   ├── data/
│   │   └── students.ts         # 8 hard-coded initial students
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   ├── utils/
│   │   ├── validation.ts       # Form validation logic
│   │   └── export.ts           # CSV export utility
│   ├── App.tsx                 # Root component — state orchestration
│   ├── App.css                 # All styles
│   └── main.tsx                # Entry point
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## Validation Rules

| Field | Rules |
|-------|-------|
| Name  | Required, 2–60 characters |
| Email | Required, valid email format (user@domain.tld) |
| Age   | Required, number between 5 and 100 |

Errors appear inline below each field after the user touches (blurs) the field, or on submit attempt.

---

## Optional Backend (Bonus)

To implement a NestJS + PostgreSQL backend:

```bash
npm install -g @nestjs/cli
nest new students-backend
cd students-backend
npm install @nestjs/typeorm typeorm pg class-validator class-transformer
```

Create a `Student` entity, `StudentsModule`, `StudentsController`, and `StudentsService`. Then in the frontend, replace the `useStudents` hook's in-memory operations with `fetch()` calls to your API endpoints:

- `GET    /students`         → list all
- `POST   /students`         → create
- `PATCH  /students/:id`     → update
- `DELETE /students/:id`     → delete

---

## Submission Checklist

- [ ] GitHub repo created and code pushed
- [ ] App deployed to Vercel/Netlify
- [ ] Live URL accessible publicly
- [ ] All CRUD operations work (add, edit, delete, list)
- [ ] Form validation works (try submitting empty or invalid email)
- [ ] Search/filter works
- [ ] Export CSV works
- [ ] (Optional) Backend repo linked
