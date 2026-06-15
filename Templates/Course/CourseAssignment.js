export function CourseAssignmentEmail({ instructor, course }) {
    const firstName = instructor.name?.split(" ")[0] ?? "Instructor";
    const assignedDate = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    const studentCount = course.studentsEnrolled?.length ?? 0;

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Course Assignment</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Outfit:wght@400;500;600&display=swap');
 
    * { margin: 0; padding: 0; box-sizing: border-box; }
 
    body {
      background-color: #eceae6;
      font-family: 'Outfit', sans-serif;
      color: #1c1c1c;
      padding: 40px 16px;
    }
 
    .wrapper { max-width: 600px; margin: 0 auto; }
 
    /* ── Top accent bar ── */
    .accent-bar {
      height: 5px;
      background: linear-gradient(90deg, #b45309, #d97706, #f59e0b);
      border-radius: 8px 8px 0 0;
    }
 
    /* ── Header ── */
    .header {
      background: #1c1a17;
      padding: 28px 40px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
 
    .brand {
      font-family: 'Cormorant Garamond', serif;
      font-size: 24px;
      color: #f59e0b;
      letter-spacing: 1px;
    }
 
    .role-badge {
      background: rgba(245,158,11,0.15);
      border: 1px solid rgba(245,158,11,0.35);
      color: #f59e0b;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      padding: 6px 14px;
      border-radius: 20px;
    }
 
    /* ── Hero ── */
    .hero {
      background: linear-gradient(160deg, #292318 0%, #1c1a17 50%, #1e2a1a 100%);
      padding: 60px 40px 52px;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
 
    .hero::before {
      content: '';
      position: absolute;
      top: -80px; right: -80px;
      width: 260px; height: 260px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%);
    }
 
    .hero::after {
      content: '';
      position: absolute;
      bottom: -50px; left: -50px;
      width: 200px; height: 200px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(134,187,100,0.07) 0%, transparent 70%);
    }
 
    .hero-icon {
      width: 76px; height: 76px;
      background: rgba(245,158,11,0.12);
      border: 1.5px solid rgba(245,158,11,0.3);
      border-radius: 50%;
      margin: 0 auto 26px;
      display: flex; align-items: center; justify-content: center;
      font-size: 34px;
    }
 
    .hero h1 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 38px;
      color: #ffffff;
      line-height: 1.15;
      margin-bottom: 14px;
    }
 
    .hero h1 span { color: #f59e0b; }
 
    .hero p {
      color: rgba(255,255,255,0.55);
      font-size: 15px;
      line-height: 1.7;
      max-width: 400px;
      margin: 0 auto;
    }
 
    /* ── Body ── */
    .body-card {
      background: #ffffff;
      padding: 48px 40px;
    }
 
    .greeting {
      font-size: 16px;
      color: #555;
      line-height: 1.8;
      margin-bottom: 32px;
    }
 
    .greeting strong { color: #1c1a17; }
 
    /* ── Course Card ── */
    .course-card {
      border-radius: 14px;
      border: 1.5px solid #ede9e3;
      overflow: hidden;
      margin-bottom: 32px;
    }
 
    .course-card-header {
      background: linear-gradient(135deg, #292318, #3d2e1a);
      padding: 24px 28px;
    }
 
    .course-card-label {
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 2.5px;
      text-transform: uppercase;
      color: rgba(245,158,11,0.7);
      margin-bottom: 8px;
    }
 
    .course-card-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 26px;
      color: #ffffff;
      line-height: 1.2;
      margin-bottom: 10px;
    }
 
    .course-card-desc {
      font-size: 13px;
      color: rgba(255,255,255,0.5);
      line-height: 1.6;
    }
 
    .course-card-body {
      background: #faf9f7;
      padding: 24px 28px;
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
 
    .stat-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: #ffffff;
      border: 1.5px solid #ede9e3;
      border-radius: 10px;
      padding: 10px 16px;
      font-size: 13px;
      font-weight: 500;
      color: #444;
    }
 
    .stat-chip .chip-icon { font-size: 16px; }
 
    /* ── Responsibilities ── */
    .section-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #bbb;
      margin-bottom: 16px;
    }
 
    .responsibility-list {
      list-style: none;
      margin-bottom: 36px;
    }
 
    .responsibility-list li {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      padding: 14px 0;
      border-bottom: 1px solid #f4f1ec;
      font-size: 14px;
      color: #555;
      line-height: 1.6;
    }
 
    .responsibility-list li:last-child { border-bottom: none; }
 
    .resp-icon {
      width: 34px; height: 34px;
      border-radius: 9px;
      display: flex; align-items: center; justify-content: center;
      font-size: 15px;
      flex-shrink: 0;
    }
 
    .resp-icon.amber { background: #fef3c7; }
    .resp-icon.green { background: #dcfce7; }
    .resp-icon.blue  { background: #dbeafe; }
    .resp-icon.rose  { background: #ffe4e6; }
 
    .resp-text strong { color: #1c1a17; display: block; margin-bottom: 3px; }
 
    /* ── Details Grid ── */
    .details-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      margin-bottom: 36px;
    }
 
    .detail-box {
      background: #faf9f7;
      border: 1.5px solid #ede9e3;
      border-radius: 12px;
      padding: 18px 20px;
    }
 
    .detail-box-label {
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 1.8px;
      text-transform: uppercase;
      color: #bbb;
      margin-bottom: 6px;
    }
 
    .detail-box-value {
      font-size: 15px;
      font-weight: 600;
      color: #1c1a17;
    }
 
    /* ── CTA ── */
    .cta-wrap {
      text-align: center;
      margin-bottom: 36px;
    }
 
    .cta-button {
      display: inline-block;
      background: linear-gradient(135deg, #b45309, #d97706);
      color: #ffffff !important;
      text-decoration: none;
      font-size: 15px;
      font-weight: 600;
      letter-spacing: 0.4px;
      padding: 16px 44px;
      border-radius: 50px;
    }
 
    .cta-sub {
      margin-top: 12px;
      font-size: 13px;
      color: #aaa;
    }
 
    /* ── Divider ── */
    .divider {
      border: none;
      border-top: 1.5px solid #f4f1ec;
      margin: 0 0 28px;
    }
 
    /* ── Support note ── */
    .support-note {
      background: #faf9f7;
      border-left: 3px solid #f59e0b;
      border-radius: 0 10px 10px 0;
      padding: 18px 20px;
      font-size: 14px;
      color: #666;
      line-height: 1.7;
    }
 
    .support-note strong { color: #1c1a17; }
 
    /* ── Footer ── */
    .footer {
      background: #1c1a17;
      border-radius: 0 0 16px 16px;
      padding: 36px 40px;
      text-align: center;
    }
 
    .footer-brand {
      font-family: 'Cormorant Garamond', serif;
      font-size: 20px;
      color: #f59e0b;
      margin-bottom: 12px;
    }
 
    .footer-links {
      margin-bottom: 16px;
    }
 
    .footer-links a {
      color: rgba(245,158,11,0.6);
      text-decoration: none;
      font-size: 13px;
      margin: 0 10px;
    }
 
    .footer p {
      font-size: 12px;
      color: rgba(255,255,255,0.3);
      line-height: 1.7;
    }
  </style>
</head>
<body>
  <div class="wrapper">
 
    <!-- Accent Bar -->
    <div class="accent-bar"></div>
 
    <!-- Header -->
    <div class="header">
      <div class="brand">LearnHub</div>
      <div class="role-badge">Instructor Assignment</div>
    </div>
 
    <!-- Hero -->
    <div class="hero">
      <div class="hero-icon">🎓</div>
      <h1>You've been assigned<br/>a <span>new course</span>, ${firstName}.</h1>
      <p>The platform has entrusted you to lead and deliver an exceptional learning experience for your students.</p>
    </div>
 
    <!-- Body -->
    <div class="body-card">
 
      <p class="greeting">
        Dear <strong>${instructor.name}</strong>,<br/><br/>
        We're pleased to inform you that you have been officially assigned as the instructor for the course below.
        Your expertise and dedication make you the perfect fit for this role. Students are counting on you — let's make it great.
      </p>
 
      <!-- Course Card -->
      <div class="course-card">
        <div class="course-card-header">
          <div class="course-card-label">Assigned Course</div>
          <div class="course-card-title">${course.title}</div>
          <div class="course-card-desc">${course.description ?? "Help students master new skills through expert-led, structured learning."}</div>
        </div>
        <div class="course-card-body">
          <span class="stat-chip"><span class="chip-icon">⏱</span> ${course.duration ?? "Self-paced"} hours</span>
          <span class="stat-chip"><span class="chip-icon">👥</span> ${studentCount} students enrolled</span>
          <span class="stat-chip"><span class="chip-icon">💰</span> $${course.price ?? "Free"}</span>
          <span class="stat-chip"><span class="chip-icon">📜</span> Certificate course</span>
        </div>
      </div>
 
      <!-- Responsibilities -->
      <div class="section-label">Your Responsibilities</div>
      <ul class="responsibility-list">
        <li>
          <div class="resp-icon amber">📋</div>
          <div class="resp-text">
            <strong>Curriculum Delivery</strong>
            Deliver course content clearly and on schedule, keeping lessons engaging and well-structured.
          </div>
        </li>
        <li>
          <div class="resp-icon green">💬</div>
          <div class="resp-text">
            <strong>Student Engagement</strong>
            Respond to student questions within 48 hours and foster an active learning community.
          </div>
        </li>
        <li>
          <div class="resp-icon blue">✅</div>
          <div class="resp-text">
            <strong>Assessments & Grading</strong>
            Review and grade submitted assignments fairly and provide constructive feedback.
          </div>
        </li>
        <li>
          <div class="resp-icon rose">📊</div>
          <div class="resp-text">
            <strong>Progress Monitoring</strong>
            Track student progress and flag anyone who may need additional support.
          </div>
        </li>
      </ul>
 
      <!-- Details Grid -->
      <div class="details-grid">
        <div class="detail-box">
          <div class="detail-box-label">Assigned On</div>
          <div class="detail-box-value">${assignedDate}</div>
        </div>
        <div class="detail-box">
          <div class="detail-box-label">Access Level</div>
          <div class="detail-box-value">Full Instructor</div>
        </div>
        <div class="detail-box">
          <div class="detail-box-label">Instructor</div>
          <div class="detail-box-value">${instructor.name}</div>
        </div>
        <div class="detail-box">
          <div class="detail-box-label">Status</div>
          <div class="detail-box-value" style="color:#16a34a;">Active</div>
        </div>
      </div>
 
      <!-- CTA -->
      <div class="cta-wrap">
        <a href="#" class="cta-button">Go to Your Course Dashboard →</a>
        <div class="cta-sub">Your course tools, students, and content are ready.</div>
      </div>
 
      <hr class="divider"/>
 
      <!-- Support Note -->
      <div class="support-note">
        <strong>Need help getting started?</strong> Our instructor support team is here for you.
        Visit the <a href="#" style="color:#b45309;">Instructor Help Center</a> or reply directly to this email
        and we'll get back to you within one business day.
      </div>
 
    </div>
 
    <!-- Footer -->
    <div class="footer">
      <div class="footer-brand">LearnHub</div>
      <div class="footer-links">
        <a href="#">Instructor Portal</a>
        <a href="#">Help Center</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Unsubscribe</a>
      </div>
      <p>
        You're receiving this because you were assigned as an instructor on LearnHub.<br/>
        © ${new Date().getFullYear()} LearnHub. All rights reserved.
      </p>
    </div>
 
  </div>
</body>
</html>`;
}