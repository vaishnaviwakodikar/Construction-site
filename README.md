# FieldOps — Construction Field Management App

> A responsive React.js web application for construction site daily progress reporting and project management.

![FieldOps Preview](https://via.placeholder.com/1200x600/0D0D0D/F4640A?text=FieldOps+Construction+Field+Management)

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **React** | 18.3.1 | UI framework |
| **Vite** | 5.4.8 | Build tool |
| **React Router v6** | 6.26.0 | Client-side routing |
| **Tailwind CSS** | 3.4.13 | Utility-first styling |
| **react-hot-toast** | 2.4.1 | Toast notifications |
| **Axios** | 1.7.2 | HTTP client (installed, mock data used) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm 9+

### Clone & Run

```bash
# Clone the repository
git clone https://github.com/your-username/construction-fieldops.git
cd construction-fieldops

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will open at **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🔑 Demo Credentials

| Field | Value |
|---|---|
| Email | `test@test.com` |
| Password | `123456` |

---

## 📱 Screens & Features

### 1. Login Screen (`/login`)
- Email + password fields with real-time validation
- Show/hide password toggle
- Mock authentication (test@test.com / 123456)
- Shake animation + descriptive error on failed login
- Simulated network delay (800ms) for realism
- Redirects to Project List on success

### 2. Project List Screen (`/projects`)
- 5 hard-coded projects with realistic data (Maharashtra, India)
- Status badges: Active (green), On Hold (amber), Completed (sky blue)
- Progress bars per project
- Search by project name or location
- Filter buttons by status (All / Active / On Hold / Completed)
- Stats summary row (counts per status)
- Floating "New DPR" action button
- Click any project card → opens DPR form pre-filled with that project

### 3. DPR Form Screen (`/dpr`)
- Pre-selects project if navigated from Project List
- 4 sections with step indicators:
  1. **Project Details** — project dropdown + date picker (capped at today)
  2. **Site Conditions** — weather grid (emoji tiles) + worker count with ± buttons
  3. **Work Description** — textarea with character counter (max 1000)
  4. **Site Photos** — up to 3 image uploads with live previews and delete
- Full validation with field-level error messages
- Success toast on submission → redirects to Project List

### Dark Mode 🌙
- Toggle in the navbar (sun/moon icon)
- Persisted to `localStorage`

---

## 🏗 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation with dark mode toggle
│   └── ProtectedRoute.jsx  # Route guard for authenticated pages
├── context/
│   └── AuthContext.jsx     # Global auth + dark mode state
├── constants/
│   └── projects.js         # Project data, status config, weather options
├── pages/
│   ├── LoginPage.jsx       # Login screen
│   ├── ProjectListPage.jsx # Project list with search + filter
│   └── DPRFormPage.jsx     # Daily Progress Report form
├── utils/
│   └── validation.js       # Form validation + date formatting helpers
├── App.jsx                 # Router setup
├── main.jsx                # Entry point
└── index.css               # Tailwind + Google Fonts import
```

---

## ✅ Features Implemented

- [x] Login screen with mock auth (test@test.com / 123456)
- [x] Error handling on failed login with shake animation
- [x] Protected routes (redirect to login if not authenticated)
- [x] Project list with 5 hard-coded projects
- [x] Status badges with color coding
- [x] Search by name/location
- [x] **Bonus:** Filter by status
- [x] DPR form with all required fields
- [x] Date picker (capped at today)
- [x] Weather selection as visual emoji grid
- [x] Worker count with ± increment buttons
- [x] Textarea with 1000-char counter
- [x] Photo upload with live thumbnail previews (up to 3)
- [x] Full client-side validation with descriptive errors
- [x] Success toast on DPR submission
- [x] Back navigation from DPR to Project List
- [x] **Bonus:** Dark mode toggle (persisted to localStorage)
- [x] **Bonus:** Animated transitions (slide-up, fade-in, shake)
- [x] Responsive design (375px mobile → 768px tablet → 1280px desktop)
- [x] No horizontal scroll on any screen size
- [x] Session persistence (stays logged in on page refresh)

## ❌ Not Implemented / Known Limitations

- No real backend / API (all data is mock / in-memory)
- DPR submissions are not persisted — resetting on page reload
- No user registration flow
- No pagination on project list
- Photos are held in memory (object URLs) — not uploaded anywhere
- No real-time updates or WebSocket support

---

## 🎨 Design Decisions

- **Aesthetic**: Industrial / utilitarian dark theme with orange accents — feels native to construction context
- **Typography**: Bebas Neue (display headings) + DM Sans (body) — bold and legible
- **Color palette**: `#0D0D0D` dark, `#F4640A` orange accent, `#F5F1EB` cream light
- **Mobile-first**: All layouts start from 375px and scale up with Tailwind breakpoints

---

## 📄 License

MIT
