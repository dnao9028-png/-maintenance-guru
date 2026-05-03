# 🛡️ Maintenance Guru — Smart Security Website

A full-stack production-ready Next.js website for a Dubai smart security company with Firebase backend and CMS admin dashboard.

---

## 🗂️ Project Structure

```
maintenance-guru/
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata)
│   ├── page.tsx            # Main landing page (ISR)
│   ├── globals.css         # Global styles + animations
│   └── admin/
│       ├── layout.tsx      # Admin layout
│       └── page.tsx        # Full admin CMS dashboard
├── components/
│   ├── Navbar.tsx          # Sticky transparent navbar
│   ├── Hero.tsx            # Animated particle hero
│   ├── Services.tsx        # 3D tilt service cards
│   ├── Packages.tsx        # CCTV package pricing
│   ├── WhyUs.tsx           # Stats + reasons
│   ├── Networking.tsx      # WiFi/network section
│   ├── HowItWorks.tsx      # 3-step process
│   ├── ContactForm.tsx     # Firebase lead form
│   └── Footer.tsx          # Site footer
├── lib/
│   ├── firebase.ts         # Firebase initialization
│   └── firestore.ts        # Database layer (leads + CMS)
├── firestore.rules         # Firestore security rules
├── firebase.json           # Firebase CLI config
├── .env.local.example      # Environment variable template
└── README.md
```

---

## 🔥 Step 1: Firebase Setup

### 1.1 — Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click **Add Project** → Name it `maintenance-guru`
3. Disable Google Analytics (optional) → Create project

### 1.2 — Enable Firestore
1. Sidebar → **Build → Firestore Database**
2. Click **Create Database**
3. Select **Start in test mode** (we'll tighten rules after)
4. Choose region: `eur3` (EU) or `us-central1`

### 1.3 — Enable Authentication
1. Sidebar → **Build → Authentication**
2. Click **Get Started**
3. Go to **Sign-in method** tab
4. Enable **Email/Password**

### 1.4 — Create Admin User
1. Authentication → **Users** tab
2. Click **Add User**
3. Enter your email and a strong password
4. Note down these credentials — this is your admin login

### 1.5 — Get Firebase Config
1. Project Settings (gear icon) → **Your Apps**
2. Click **Add app** → Web (`</>`)
3. Register app (name: `maintenance-guru-web`)
4. Copy the `firebaseConfig` object — you need these values

### 1.6 — Deploy Firestore Rules
Option A — Firebase Console:
1. Firestore → **Rules** tab
2. Replace content with the content from `firestore.rules`
3. Click **Publish**

Option B — Firebase CLI:
```bash
npm install -g firebase-tools
firebase login
firebase init firestore   # Select your project
firebase deploy --only firestore:rules
```

---

## ⚙️ Step 2: Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Create .env.local from template
cp .env.local.example .env.local

# 3. Fill in your Firebase values
nano .env.local
```

Your `.env.local` should look like:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=maintenance-guru.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=maintenance-guru
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=maintenance-guru.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

```bash
# 4. Run development server
npm run dev
# → Open http://localhost:3000
# → Admin panel at http://localhost:3000/admin
```

---

## 🚀 Step 3: Deploy to Vercel

### 3.1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Maintenance Guru website"

# Create a new repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/maintenance-guru.git
git push -u origin main
```

### 3.2 — Import to Vercel
1. Go to [vercel.com](https://vercel.com) → Sign in
2. Click **Add New → Project**
3. Import your GitHub repository
4. Framework: **Next.js** (auto-detected)
5. Root Directory: `.` (project root)

### 3.3 — Add Environment Variables
In Vercel dashboard → **Environment Variables**, add ALL variables from your `.env.local`:

| Key | Value |
|-----|-------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Your value |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Your value |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Your value |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Your value |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Your value |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Your value |

### 3.4 — Deploy
Click **Deploy** → Wait ~2 minutes → Your site is live! 🎉

**Your URLs will be:**
- Website: `https://maintenance-guru.vercel.app`
- Admin: `https://maintenance-guru.vercel.app/admin`

---

## 🛡️ Security Checklist (Production)

### Firestore Rules (already in `firestore.rules`)
```
- /leads: public write (form), admin-only read/update/delete
- /cms: public read (for ISR), admin-only write
```

### Admin Access
- Admin panel is password-protected via Firebase Auth
- URL: `/admin` — share only with authorized staff

### Firebase Console → App Check (Optional advanced)
- Enable App Check with reCAPTCHA for extra bot protection on form submissions

---

## 📱 Features

| Feature | Status |
|---------|--------|
| Hero with particle animation | ✅ |
| 3D tilt service cards | ✅ |
| CCTV package pricing | ✅ |
| Animated counters | ✅ |
| Contact form → Firebase | ✅ |
| Admin CMS dashboard | ✅ |
| Lead management system | ✅ |
| ISR (content updates in 60s) | ✅ |
| Mobile responsive | ✅ |
| SEO optimized | ✅ |
| Dark luxury theme | ✅ |

---

## 🎨 Admin CMS

Access at `/admin` with your Firebase Auth credentials.

**What you can edit without redeploying:**
- Hero headline, subheadline, CTA buttons
- Contact info (phone, email, address)
- Stats counters (projects, clients, experience)
- All services (add/edit/remove)
- CCTV packages (pricing, features, labels)
- Why Choose Us section

**Lead Management:**
- View all form submissions in real-time
- Update lead status: New → Contacted → Closed
- One-click call from the leads table
- Delete old/spam leads

---

## 🔧 Customization

### Change Colors
Edit `app/globals.css` — CSS variables at top:
```css
:root {
  --electric: #00AAFF;    /* Main accent */
  --graphite: #0A0A0F;    /* Background */
  --surface: #0D1117;     /* Card bg */
}
```

### Change Content
Either edit via `/admin` dashboard (recommended) or update `lib/firestore.ts` → `defaultContent`.

### Add New Service Cards
Go to `/admin` → Content → Services → click **Add Service**.

---

## 📞 Contact Details

- Phone: **0547025910**
- Email: **tomc22998@gmail.com**
- Location: **Dubai, UAE**

---

## 🆓 Free Tier Limits

| Service | Free Limit | Your Usage |
|---------|-----------|------------|
| Vercel | 100GB bandwidth/mo | ✅ Well within |
| Firestore reads | 50,000/day | ✅ Well within |
| Firestore writes | 20,000/day | ✅ Well within |
| Firebase Auth | 10,000/mo | ✅ Well within |

---

Built with Next.js 14 + Firebase + Tailwind CSS + Framer Motion
