# Preproute Test Management Application

A 5-page frontend application for managing tests, built as part of the Preproute Frontend Developer assignment.

## 🚀 Live Demo
[https://relaxed-meerkat-871000.netlify.app](https://relaxed-meerkat-871000.netlify.app)

## 📁 GitHub Repository
[https://github.com/devvaish21/preproute-task](https://github.com/devvaish21/preproute-task)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 + TypeScript | UI framework with type safety |
| Vite | Fast build tool and dev server |
| React Router v6 | Client-side routing |
| Zustand | Global state management |
| Axios | HTTP client with interceptors |
| React Hook Form | Performant form management |
| Tailwind CSS | Utility-first styling |

---

## 📄 Application Flow

### Page 1 — Login
- Split layout with illustration and login form
- userId and password fields with validation
- JWT token stored in localStorage on success
- Redirects to dashboard on successful login
- Error handling for failed login attempts

### Page 2 — Dashboard
- Displays all tests in a table layout
- Shows test name, subject, type, status, created date
- Edit, View actions per test
- "Create New Test" button

### Page 3 — Create / Edit Test
- Test type tabs: Chapter Wise, PYQ, Mock Test
- Subject dropdown fetched from API
- Topics multi-select (loads based on selected subject)
- Sub-topics multi-select (loads based on selected topics)
- Difficulty level radio buttons (Easy, Medium, Difficult)
- Marking scheme: Wrong Answer, Unattempted, Correct Answer
- Number of questions and Total Marks fields
- Save as Draft and Next: Add Questions buttons

### Page 4 — Add Questions
- Displays test summary at top
- Question list panel on the left showing progress
- MCQ form with 4 options, correct option selector
- Optional explanation, difficulty, and media URL fields
- Questions collected locally and bulk submitted via API
- Minimum 1 question required before continuing

### Page 5 — Preview & Publish
- Complete test overview with all details
- All questions displayed with correct answer highlighted in green
- Publish Now / Schedule Publish tabs
- Live Until duration options
- Publish button sets status to "live" via API
- Success message and redirect to dashboard

---

## 🏗️ Project Structure

```
src/
├── api/
│   ├── axios.ts          # Axios instance with JWT interceptor
│   ├── auth.ts           # Login API
│   ├── subjects.ts       # Subjects, topics, sub-topics APIs
│   ├── tests.ts          # Test CRUD APIs
│   └── questions.ts      # Bulk question APIs
├── store/
│   ├── authStore.ts      # JWT token and user state
│   └── testStore.ts      # Current test and questions state
├── pages/
│   ├── Login.tsx         # Page 1
│   ├── Dashboard.tsx     # Page 2
│   ├── CreateTest.tsx    # Page 3
│   ├── AddQuestions.tsx  # Page 4
│   └── Preview.tsx       # Page 5
├── components/
│   ├── Layout.tsx        # Sidebar + topbar wrapper
│   └── Sidebar.tsx       # Navigation sidebar
├── routes/
│   └── PrivateRoute.tsx  # JWT-protected route wrapper
└── types/
    └── index.ts          # All TypeScript interfaces
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- npm v9+

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/devvaish21/preproute-task.git
cd preproute-task

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Add the API base URL to .env
VITE_API_URL=https://admin-moderator-backend-staging.up.railway.app

# 5. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production
```bash
npm run build
```

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API |

---

## 🔑 Test Credentials

| Field | Value |
|---|---|
| Username | vedant-admin |
| Password | vedant123 |

---

## 🌐 API Endpoints Used

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/login` | User login |
| GET | `/subjects` | Fetch all subjects |
| GET | `/topics/subject/:id` | Fetch topics by subject |
| POST | `/sub-topics/multi-topics` | Fetch sub-topics by topic list |
| GET | `/tests` | Fetch all tests |
| GET | `/tests/:id` | Fetch test by ID |
| POST | `/tests` | Create new test |
| PUT | `/tests/:id` | Update test / Publish test |
| POST | `/questions/bulk` | Bulk create questions |
| POST | `/questions/fetchBulk` | Fetch questions by IDs |

---

## 🧠 Technical Decisions

**React + TypeScript** — Chosen for type safety and better developer experience. TypeScript catches errors at compile time and makes the codebase more maintainable.

**Zustand** — Lightweight global state management. Used to share `currentTest` and `questions` across Pages 3, 4, and 5 without prop drilling. Much simpler than Redux for this use case.

**Axios with Interceptors** — Request interceptor automatically attaches the JWT token to every protected API call. Response interceptor handles 401 errors by clearing auth state and redirecting to login.

**React Hook Form** — Chosen over controlled components for better performance. Forms don't re-render on every keystroke.

**Tailwind CSS** — Utility-first approach allowed rapid UI development matching the Preproute Figma design. Custom brand colors defined in `tailwind.config.js`.

**Cascading Dropdowns** — Subject → Topics → Sub-topics chain is implemented using `useEffect` watchers. When subject changes, topics are refetched and selections are reset. When topics change, sub-topics are refetched via the multi-topics endpoint.

**Bulk Question Submission** — Questions are stored locally in Zustand during Page 4. On "Save & Continue", all questions are submitted in a single `POST /questions/bulk` call for efficiency.

---

## 📋 Features Checklist

- ✅ Login with JWT authentication
- ✅ Protected routes with PrivateRoute
- ✅ Dashboard with test listing
- ✅ Create test with cascading dropdowns
- ✅ Multi-select topics and sub-topics
- ✅ Save as Draft functionality
- ✅ Add MCQ questions with 4 options
- ✅ Bulk question creation
- ✅ Preview complete test
- ✅ Publish test
- ✅ Responsive design matching Figma
- ✅ Error handling on all API calls
- ✅ Loading states on all async operations
- ✅ TypeScript throughout
- ✅ JSDoc documentation on all files and functions

---

## 👩‍💻 Developer

**Vaishnavi** — Frontend Developer  
Built with ❤️ for Preproute
