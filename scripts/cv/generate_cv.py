import subprocess
import os

html_content = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600;700&display=swap');

  @page {
    size: A4 portrait;
    margin: 0;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  body {
    width: 210mm;
    height: 297mm;
    margin: 0;
    padding: 6.5mm;
    background-color: #ffffff;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #1a1a1a;
    -webkit-font-smoothing: antialiased;
  }

  .outer-frame {
    width: 100%;
    height: 100%;
    border: 2px solid #1c204b;
    display: flex;
    flex-direction: column;
    background: #ffffff;
    overflow: hidden;
  }

  /* Header Section */
  .header {
    background-color: #f1eff8;
    padding: 20px 24px 16px 24px;
    text-align: center;
    border-bottom: 2px solid #1c204b;
    flex-shrink: 0;
  }

  .name-box-wrapper {
    display: inline-block;
  }

  .name-box {
    display: inline-block;
    border: 1.8px solid #1c204b;
    background: #ffffff;
    padding: 8px 38px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  }

  .name-box h1 {
    font-family: 'Lora', 'Cinzel', 'Times New Roman', Georgia, serif;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: 3px;
    color: #141738;
    text-transform: uppercase;
    line-height: 1.15;
  }

  .header-role {
    margin-top: 8px;
    font-family: 'Lora', Georgia, 'Times New Roman', serif;
    font-size: 16px;
    font-weight: 500;
    color: #1c204b;
    letter-spacing: 0.5px;
  }

  /* Two Columns Layout */
  .content-body {
    display: flex;
    flex: 1;
    min-height: 0;
  }

  /* Left Column */
  .left-col {
    width: 33.5%;
    padding: 18px 16px 16px 16px;
    text-align: right;
    border-right: 2px solid #1c204b;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .left-section {
    display: flex;
    flex-direction: column;
  }

  .section-title-left {
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: #141738;
    margin-bottom: 7px;
  }

  .contact-list {
    display: flex;
    flex-direction: column;
    gap: 4.5px;
    font-size: 10px;
    line-height: 1.35;
    color: #2b2f38;
  }

  .contact-item {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
  }

  .contact-item a {
    color: #1d4ed8;
    text-decoration: underline;
  }

  .contact-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 13px;
    height: 13px;
    color: #4b5563;
    flex-shrink: 0;
  }

  .objective-text {
    font-size: 9.6px;
    line-height: 1.5;
    color: #333a48;
    text-align: right;
  }

  .edu-block {
    display: flex;
    flex-direction: column;
    gap: 2.5px;
    font-size: 9.8px;
    line-height: 1.4;
    color: #2b2f38;
  }

  .edu-degree {
    font-weight: 700;
    color: #141738;
  }

  .edu-major {
    font-weight: 500;
    color: #374151;
  }

  .edu-school {
    color: #1f2937;
    font-weight: 500;
  }

  .edu-meta {
    color: #64748b;
    font-size: 9px;
  }

  .edu-honor {
    color: #1e3a8a;
    font-weight: 600;
    font-size: 9px;
    margin-top: 1.5px;
  }

  .skills-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 9.8px;
    line-height: 1.35;
    color: #2b2f38;
  }

  .skills-list div {
    font-weight: 500;
  }

  .honors-list {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 9.5px;
    line-height: 1.35;
    color: #2b2f38;
  }

  .honors-list .honor-title {
    font-weight: 650;
    color: #141738;
  }

  .honors-list .honor-sub {
    font-size: 8.8px;
    color: #64748b;
  }

  /* Right Column */
  .right-col {
    width: 66.5%;
    padding: 18px 20px 16px 18px;
    text-align: left;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .section-title-right {
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: #141738;
    margin-bottom: 12px;
  }

  .exp-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex: 1;
    justify-content: space-between;
  }

  .exp-item {
    display: flex;
    flex-direction: column;
  }

  .exp-header {
    display: flex;
    flex-direction: column;
    margin-bottom: 4px;
  }

  .exp-role {
    font-family: 'Lora', Georgia, serif;
    font-size: 14.5px;
    font-weight: 600;
    color: #141738;
    line-height: 1.25;
  }

  .exp-company {
    font-size: 11.2px;
    font-weight: 600;
    color: #374151;
    margin-top: 1.5px;
  }

  .exp-meta {
    font-size: 9.5px;
    color: #64748b;
    font-style: italic;
    margin-top: 1.5px;
  }

  .exp-bullets {
    list-style: none;
    padding-left: 0;
    display: flex;
    flex-direction: column;
    gap: 3.5px;
  }

  .exp-bullets li {
    position: relative;
    padding-left: 12px;
    font-size: 9.6px;
    line-height: 1.48;
    color: #333a48;
  }

  .exp-bullets li::before {
    content: "•";
    position: absolute;
    left: 0;
    top: 0;
    font-size: 11.5px;
    color: #1c204b;
  }

  .exp-bullets strong {
    font-weight: 650;
    color: #0f172a;
  }

  .badge-link {
    font-size: 9px;
    font-weight: 500;
    color: #2563eb;
    text-decoration: none;
    margin-left: 4px;
    font-style: normal;
  }
</style>
</head>
<body>

<div class="outer-frame">
  <!-- Top Header Banner -->
  <div class="header">
    <div class="name-box-wrapper">
      <div class="name-box">
        <h1>NGUYEN VAN DUC</h1>
      </div>
    </div>
    <div class="header-role">Software Engineering Intern</div>
  </div>

  <!-- Content Body -->
  <div class="content-body">
    <!-- Left Column (Aligned Right) -->
    <div class="left-col">
      <!-- Contact -->
      <div class="left-section">
        <div class="section-title-left">CONTACT</div>
        <div class="contact-list">
          <div class="contact-item">
            <span>ducnv179.wk@gmail.com</span>
            <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          </div>
          <div class="contact-item">
            <span>(+84) 78 855 1709</span>
            <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </div>
          <div class="contact-item">
            <span>Da Nang, Vietnam</span>
            <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
          <div class="contact-item">
            <a href="https://www.linkedin.com/in/nguyen-van-duc-undefined-80993b3ba/" target="_blank">linkedin.com/in/nguyen-van-duc</a>
            <svg class="contact-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.8v8.37h-2.8v-8.37M7.86 6.54a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24Z"/></svg>
          </div>
          <div class="contact-item">
            <a href="https://github.com/DucNgVan" target="_blank">github.com/DucNgVan</a>
            <svg class="contact-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/></svg>
          </div>
          <div class="contact-item">
            <a href="https://ngvanduc.id.vn" target="_blank">Portfolio: ngvanduc.id.vn</a>
            <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
          </div>
        </div>
      </div>

      <!-- Objective -->
      <div class="left-section">
        <div class="section-title-left">CAREER OBJECTIVE</div>
        <p class="objective-text">
          Final-year Software Engineering student at University of Greenwich with Top 3 academic standing and practical experience across full-stack web, 3D graphics, and distributed systems. Passionate about writing scalable, well-tested code and translating complex requirements into reliable products. Seeking an engineering internship to contribute proactively to production features while learning under senior mentorship.
        </p>
      </div>

      <!-- Education -->
      <div class="left-section">
        <div class="section-title-left">EDUCATION</div>
        <div class="edu-block">
          <div class="edu-degree">Bachelor of Science (Hons)</div>
          <div class="edu-major">Software Engineering</div>
          <div class="edu-school">University of Greenwich</div>
          <div class="edu-meta">2023 - 2026 / Da Nang, VN</div>
          <div class="edu-honor">★ Top 3 Highest GPA (2024)</div>
          <div class="edu-honor">★ Best Student in ICM (2026)</div>
        </div>
      </div>

      <!-- Skills -->
      <div class="left-section">
        <div class="section-title-left">SKILLS</div>
        <div class="skills-list">
          <div>JavaScript (ES6+) / TypeScript</div>
          <div>React.js / Next.js 14 / Vue.js 3</div>
          <div>Node.js / Express.js</div>
          <div>PostgreSQL (3NF) / MongoDB</div>
          <div>Redis / Docker / Git</div>
          <div>Three.js / WebGL 3D / GSAP</div>
          <div>Java / Android SDK</div>
          <div>REST APIs & System Design</div>
          <div>Agile / Unit Testing / CI-CD</div>
          <div>Problem Solving & Collaboration</div>
        </div>
      </div>

      <!-- Honors & Activities -->
      <div class="left-section">
        <div class="section-title-left">HONORS & LEADERSHIP</div>
        <div class="honors-list">
          <div>
            <div class="honor-title">Top 3 Excellent Students</div>
            <div class="honor-sub">Greenwich Vietnam · 2024</div>
          </div>
          <div>
            <div class="honor-title">Best Student ICM (COMP1643)</div>
            <div class="honor-sub">Enterprise Architecture · 2026</div>
          </div>
          <div>
            <div class="honor-title">2nd Prize — Innovation Sprint</div>
            <div class="honor-sub">Impact Innovation Bootcamp · 2025</div>
          </div>
          <div>
            <div class="honor-title">Academic Peer Mentor</div>
            <div class="honor-sub">CS Fundamentals & Programming</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Column (Aligned Left) -->
    <div class="right-col">
      <div class="section-title-right">WORK & PROJECT EXPERIENCE</div>
      
      <div class="exp-list">
        <!-- Project 1: Net-s Studio -->
        <div class="exp-item">
          <div class="exp-header">
            <div class="exp-role">Frontend & 3D Web Developer</div>
            <div class="exp-company">Nét Studio — Interactive 3D Craft Platform <a href="https://www.net-s.id.vn/" target="_blank" class="badge-link">[Live: net-s.id.vn]</a></div>
            <div class="exp-meta">2026 / VecomNet's Tsunami Team · Next.js 14, Three.js, WebGL, Tailwind CSS</div>
          </div>
          <ul class="exp-bullets">
            <li>Engineered an interactive e-commerce web platform integrating <strong>Three.js 3D WebGL visualizers</strong> (360° product rotation, custom color and texture shaders) to transform discarded ocean nets into bespoke crafts.</li>
            <li>Constructed an interactive <strong>AI charm studio customization pipeline</strong> and a digital eco-passport system verifying ocean plastic recovery coordinates.</li>
            <li>Optimized 3D asset delivery and WebGL render loops, sustaining <strong>smooth 60 FPS performance</strong> and <strong>reducing initial page load by 1.4s</strong> across mobile and desktop browsers.</li>
          </ul>
        </div>

        <!-- Project 2: Nomadix -->
        <div class="exp-item">
          <div class="exp-header">
            <div class="exp-role">Full-Stack Backend Engineer</div>
            <div class="exp-company">Nomadix — Scalable Travel & Itinerary Platform <a href="https://github.com/DucNgVan/nomadix-travel-platform" target="_blank" class="badge-link">[GitHub]</a></div>
            <div class="exp-meta">2026 - 2027 / Final Year Capstone Project (FYP) · Node.js, Express, PostgreSQL, Redis, Docker</div>
          </div>
          <ul class="exp-bullets">
            <li>Architected a modular RESTful backend supported by a normalized <strong>28-table 3NF PostgreSQL database</strong> with Knex migrations and connection pooling.</li>
            <li>Integrated <strong>Redis in-memory caching</strong> for high-frequency travel route lookups and itinerary queries, <strong>reducing database query latency by 45%</strong>.</li>
            <li>Implemented <strong>JWT authentication with refresh token rotation</strong>, role-based authorization (RBAC), collaborative group itinerary planning, and multi-currency expense splitting.</li>
            <li>Containerized multi-service dependencies with <strong>Docker Compose</strong>, ensuring seamless continuous integration, automated testing, and environment parity.</li>
          </ul>
        </div>

        <!-- Project 3: Vava Da Nang -->
        <div class="exp-item">
          <div class="exp-header">
            <div class="exp-role">Enterprise Solutions Developer</div>
            <div class="exp-company">Vava Da Nang — Enterprise Content Management Portal</div>
            <div class="exp-meta">2025 / University of Greenwich Coursework · Microsoft SharePoint, Power Automate</div>
          </div>
          <ul class="exp-bullets">
            <li>Engineered enterprise content management platform managing donation logistics for <strong>100+ goods donors and 200+ volunteers</strong> under strict RBAC governance.</li>
            <li>Automated multi-stage approval pipelines using <strong>Power Automate workflows</strong>, reducing administrative processing overhead by <strong>40%</strong>.</li>
            <li>Constructed centralized financial dashboards tracking <strong>650M+ VND</strong> in contributions; recognized with the <strong>Best Student Award in Information Architecture (COMP1643)</strong>.</li>
          </ul>
        </div>

        <!-- Project 4: M-Hike Tracker -->
        <div class="exp-item">
          <div class="exp-header">
            <div class="exp-role">Mobile Software Developer</div>
            <div class="exp-company">M-Hike — Trail Navigation & Tracker App <a href="https://github.com/DucNgVan/mhike-android-trail-tracker" target="_blank" class="badge-link">[GitHub]</a></div>
            <div class="exp-meta">2024 / Mobile Engineering Coursework · Java (Android SDK), Mapbox, Firebase Firestore</div>
          </div>
          <ul class="exp-bullets">
            <li>Developed native Android outdoor hiking tracking application featuring real-time GPS tracking with <strong>sub-5m waypoint precision</strong> and interactive Mapbox pin placement.</li>
            <li>Implemented offline-first cloud synchronization via <strong>Cloud Firestore snapshot listeners</strong>, ensuring uninterrupted trail logging in remote conditions.</li>
            <li>Architected clean layered architecture following Material Design 3 guidelines for an intuitive, accessible outdoor user experience.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</div>

</body>
</html>
"""

with open("/tmp/cv.html", "w") as f:
    f.write(html_content)

edge_bin = "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
cmd = [
    edge_bin,
    "--headless",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--run-all-compositor-stages-before-draw",
    "--print-to-pdf=/tmp/NguyenVanDuc_CV.pdf",
    "/tmp/cv.html"
]

res = subprocess.run(cmd, capture_output=True, text=True)
subprocess.run(["qlmanage", "-t", "-s", "1400", "-o", "/tmp", "/tmp/NguyenVanDuc_CV.pdf"], capture_output=True)
print("Updated PDF generated.")
