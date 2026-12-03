![Nguyen Van Duc Portfolio](/public/og.png)

# DUCNGVAN — Software Engineer Portfolio

Personal portfolio website of **Nguyễn Văn Đức** (Nguyen Van Duc), Software Engineering student at Greenwich Vietnam & Full-Stack Developer.

🌐 **Live Website:** [https://ngvanduc.id.vn](https://ngvanduc.id.vn)

---

## 👨‍💻 About Me

- **Full Name:** Nguyễn Văn Đức (Duc)
- **Role:** Software Engineering Student & Full-Stack Developer
- **University:** University of Greenwich (Greenwich Vietnam — Da Nang Campus)
- **Location:** Da Nang, Vietnam
- **Email:** [ducnva.wk@gmail.com](mailto:ducnva.wk@gmail.com)
- **LinkedIn:** [linkedin.com/in/nguyen-van-duc](https://www.linkedin.com/in/nguyen-van-duc-undefined-80993b3ba/)
- **GitHub:** [github.com/DucNgVan](https://github.com/DucNgVan)
- **Key Honors & Commendations:**
  - 🏆 **Top 3 Excellent Students of 2024** — University of Greenwich Vietnam (Decision No. 157/QĐ-FPTUDN)
  - 🥇 **Best Student ICM (COMP1643) 2026** — Highest Module Score across university cohort (Decision No. 181 QH-PPTUDN)
  - 🥈 **Second Place — Impact Innovation Bootcamp 2025** (Greenwich Vietnam & Hospital 199 - Ministry of Public Security)
  - 📰 **Greenwich Newspaper Club (GNews)** — Active Media & Community Lead 2024
  - 🎵 **Greenwich Music Club** — Core Contributor & Event Lead 2024
  - 🤝 **Peer Mentoring Certificate 2024** — Academic programming tutor for junior students

---

## ✨ Key Features

- **🎨 Apple-Inspired 3D Fluid & Shaders Canvas:** Interactive WebGL fluid simulation, custom GLSL background shaders, and an iconic Apple signature handwriting stroke loader featuring the *"call me Duc"* transition.
- **🏆 Certificates & Honors Timeline:** Chronological milestone showcase from 2024 to 2026, equipped with interactive year filter tabs (`All`, `2026`, `2025`, `2024`), glowing milestone nodes, and high-resolution lightbox previews.
- **🕵️ Stealth 404 Admin Intelligence Dashboard:**
  - Disguised behind authentic **HTTP 404 Not Found** for unauthorized visitors and bots (excluded from sitemaps and blocked in `robots.txt`).
  - Secret unlock mechanism via query token or **Stealth Knock** (5 rapid clicks on the footer logo or `Ctrl + Alt + D`).
  - Real-time visitor attribution, traffic acquisition breakdown, dwell heatmap, and conversion funnel.
- **🔗 Multi-Channel Referral & Affiliate Tracking:** Captures incoming traffic from Zalo (`?ref=zalo` / in-app browser), LinkedIn, Facebook, Instagram, and GitHub with persistent session attribution.
- **📄 Instant CV Download:** Integrated direct PDF download with automatic conversion tracking.
- **⚡ Ultra-Smooth Kinetic Scroll:** Lenis smooth scrolling synchronized with GSAP ScrollTrigger.

---

## 🛠️ Architecture & Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 14 (Pages Router), React 18 |
| **3D & Shaders** | Three.js, React Three Fiber, React Three Postprocessing, GLSL Shaders |
| **Motion & Animations** | GSAP (ScrollTrigger, Flip), Lenis Smooth Scroll |
| **Styling** | SCSS Modules, CSS Variables, Responsive Grid |
| **Database & Analytics** | Firebase Firestore, Firebase Analytics, Local Fallback Buffer |
| **Security & Auth** | HMAC-SHA256 Signed Session Cookies (HttpOnly, SameSite=Strict) |
| **SEO & Meta** | Next-SEO, Next-Sitemap, Structured JSON-LD Data |
| **Deployment** | Vercel (Domain: `ngvanduc.id.vn`) |

---

## 📁 Project Structure

```text
├── public/                 # Static assets (CV PDF, favicons, fonts, certificates, images)
├── scripts/                # Utility scripts (CV generator & responsive checkers)
├── src/
│   ├── components/
│   │   ├── animationComponents/  # Reusable animated elements (LinkText, ButtonLink, etc.)
│   │   ├── canvas/               # 3D R3F components (Fluid, Background shaders)
│   │   └── dom/                  # DOM UI (Navbar, Footer, Loader, Modals, StealthLogin)
│   ├── constants/          # Static data (Certificates, project list, navigation)
│   ├── hooks/              # Custom React hooks (useTracker, useIsMobile, useScroll)
│   ├── lib/                # Backend utilities (adminAuth, analyticsDb, firebase)
│   ├── pages/
│   │   ├── admin/          # Stealth Admin Dashboard (404 Cloaking Gate)
│   │   ├── api/            # Serverless API routes (track, admin auth, contact)
│   │   ├── certificates/   # Interactive Milestone Timeline
│   │   ├── projects/       # Featured projects catalog & dynamic [id] pages
│   │   ├── about/          # Biography & skills breakdown
│   │   └── _app.page.jsx   # Global application wrapper & layout
│   └── styles/             # Global typography, functions, and mixins
└── next.config.js          # Next.js build configuration
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/DucNgVan/Portfolio_NgVanDuz.git
cd Portfolio_NgVanDuz

# Install dependencies
npm install

# Start development server on port 3000
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the website.

### Production Build

```bash
# Build optimized production bundle and generate sitemap
npm run build

# Start production server
npm run start
```

---

## 🔒 Admin Access & Environment Configuration

The Admin Dashboard is located at `/admin` and returns an authentic **HTTP 404 Not Found** unless authorized.

### How to Unlock:
1. **Via URL:** Visit `http://localhost:3000/admin?key=YOUR_SECRET_KEY`
2. **Via Stealth Knock:** Click the footer logo **`DUCNGVAN`** 5 times within 2.5 seconds (or press `Ctrl + Alt + D`) to open the Master Key terminal.

### Optional Environment Variables (`.env.local`):

```env
ADMIN_SECRET_KEY=your_custom_secret_passkey
SITE_URL=https://ngvanduc.id.vn
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
```

---

## 📬 Contact & Connect

- **Email:** [ducnva.wk@gmail.com](mailto:ducnva.wk@gmail.com)
- **LinkedIn:** [https://www.linkedin.com/in/nguyen-van-duc-undefined-80993b3ba/](https://www.linkedin.com/in/nguyen-van-duc-undefined-80993b3ba/)
- **GitHub:** [https://github.com/DucNgVan](https://github.com/DucNgVan)
- **Website:** [https://ngvanduc.id.vn](https://ngvanduc.id.vn)

---

## 📄 License & Acknowledgments

This project is open-source under the **MIT License**.

> *Đặc biệt cảm ơn **Evangelos Giatsidis** đã cung cấp ý tưởng thiết kế và cấu trúc giao diện ban đầu.*  
> *(Special thanks to **Evangelos Giatsidis** for the original design inspiration and creative concepts).*
