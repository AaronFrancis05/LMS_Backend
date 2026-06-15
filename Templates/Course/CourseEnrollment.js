export const CourseEnrollmentEmail=({ student, course })=> {
    const firstName = student.name?.split(" ")[0] ?? "Student";
    const enrolledDate = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Course Enrollment Confirmation</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');
 
    * { margin: 0; padding: 0; box-sizing: border-box; }
 
    body {
      background-color: #f0ede8;
      font-family: 'DM Sans', sans-serif;
      color: #1a1a1a;
      padding: 40px 16px;
    }
 
    .wrapper {
      max-width: 600px;
      margin: 0 auto;
    }
 
    /* ── Header Bar ── */
    .header {
      background-color: #0f1f2e;
      border-radius: 16px 16px 0 0;
      padding: 32px 40px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
 
    .brand {
      font-family: 'Playfair Display', serif;
      font-size: 22px;
      color: #e8d5a3;
      letter-spacing: 0.5px;
    }
 
    .badge {
      background: #e8d5a3;
      color: #0f1f2e;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      padding: 6px 14px;
      border-radius: 20px;
    }
 
    /* ── Hero ── */
    .hero {
      background: linear-gradient(135deg, #1a3a5c 0%, #0f1f2e 60%, #2d1b4e 100%);
      padding: 56px 40px 48px;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
 
    .hero::before {
      content: '';
      position: absolute;
      top: -60px; right: -60px;
      width: 220px; height: 220px;
      border-radius: 50%;
      background: rgba(232, 213, 163, 0.06);
    }
 
    .hero::after {
      content: '';
      position: absolute;
      bottom: -40px; left: -40px;
      width: 160px; height: 160px;
      border-radius: 50%;
      background: rgba(232, 213, 163, 0.05);
    }
 
    .checkmark {
      width: 72px; height: 72px;
      background: rgba(232, 213, 163, 0.15);
      border: 2px solid rgba(232, 213, 163, 0.4);
      border-radius: 50%;
      margin: 0 auto 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32px;
    }
 
    .hero h1 {
      font-family: 'Playfair Display', serif;
      font-size: 34px;
      color: #ffffff;
      line-height: 1.2;
      margin-bottom: 12px;
    }
 
    .hero h1 span { color: #e8d5a3; }
 
    .hero p {
      color: rgba(255,255,255,0.65);
      font-size: 15px;
      line-height: 1.6;
      max-width: 380px;
      margin: 0 auto;
    }
 
    /* ── Body Card ── */
    .body-card {
      background: #ffffff;
      padding: 48px 40px;
    }
 
    .greeting {
      font-size: 17px;
      color: #444;
      margin-bottom: 28px;
      line-height: 1.7;
    }
 
    .greeting strong { color: #0f1f2e; }
 
    /* ── Course Box ── */
    .course-box {
      border: 1.5px solid #e8e4dc;
      border-radius: 14px;
      overflow: hidden;
      margin-bottom: 36px;
    }
 
    .course-box-header {
      background: #f7f4ef;
      padding: 14px 24px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 1.8px;
      text-transform: uppercase;
      color: #888;
      border-bottom: 1.5px solid #e8e4dc;
    }
 
    .course-box-body {
      padding: 28px 24px;
    }
 
    .course-title {
      font-family: 'Playfair Display', serif;
      font-size: 22px;
      color: #0f1f2e;
      margin-bottom: 10px;
      line-height: 1.3;
    }
 
    .course-description {
      font-size: 14px;
      color: #666;
      line-height: 1.7;
      margin-bottom: 24px;
    }
 
    .course-meta {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }
 
    .meta-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      background: #f0ede8;
      border-radius: 20px;
      padding: 7px 16px;
      font-size: 13px;
      font-weight: 500;
      color: #444;
    }
 
    .meta-pill .icon { font-size: 15px; }
 
    /* ── Details Grid ── */
    .details-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 36px;
    }
 
    .detail-item {
      background: #f7f4ef;
      border-radius: 12px;
      padding: 20px;
    }
 
    .detail-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 1.4px;
      text-transform: uppercase;
      color: #aaa;
      margin-bottom: 6px;
    }
 
    .detail-value {
      font-size: 15px;
      font-weight: 600;
      color: #0f1f2e;
    }
 
    /* ── CTA Button ── */
    .cta-wrap { text-align: center; margin-bottom: 36px; }
 
    .cta-button {
      display: inline-block;
      background: #0f1f2e;
      color: #e8d5a3 !important;
      text-decoration: none;
      font-size: 15px;
      font-weight: 600;
      letter-spacing: 0.5px;
      padding: 16px 40px;
      border-radius: 50px;
    }
 
    /* ── Divider ── */
    .divider {
      border: none;
      border-top: 1.5px solid #f0ede8;
      margin: 0 0 28px;
    }
 
    /* ── Tips ── */
    .tips-title {
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 1.2px;
      text-transform: uppercase;
      color: #aaa;
      margin-bottom: 16px;
    }
 
    .tip-row {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      margin-bottom: 14px;
    }
 
    .tip-icon {
      width: 36px; height: 36px;
      background: #f0ede8;
      border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      font-size: 16px;
      flex-shrink: 0;
    }
 
    .tip-text { font-size: 14px; color: #555; line-height: 1.6; }
    .tip-text strong { color: #1a1a1a; }
 
    /* ── Footer ── */
    .footer {
      background: #0f1f2e;
      border-radius: 0 0 16px 16px;
      padding: 32px 40px;
      text-align: center;
    }
 
    .footer-brand {
      font-family: 'Playfair Display', serif;
      font-size: 18px;
      color: #e8d5a3;
      margin-bottom: 10px;
    }
 
    .footer p {
      font-size: 13px;
      color: rgba(255,255,255,0.4);
      line-height: 1.7;
    }
 
    .footer a { color: rgba(232,213,163,0.7); text-decoration: none; }
  </style>
</head>
<body>
  <div class="wrapper">
 
    <!-- Header -->
    <div class="header">
      <div class="brand">LearnHub</div>
      <div class="badge">Enrollment Confirmed</div>
    </div>
 
    <!-- Hero -->
    <div class="hero">
      <div class="checkmark">✓</div>
      <h1>You're <span>enrolled</span>,<br/>${firstName}!</h1>
      <p>Your learning journey begins now. Everything you need is ready and waiting for you.</p>
    </div>
 
    <!-- Body -->
    <div class="body-card">
 
      <p class="greeting">
        Hi <strong>${student.name}</strong>, great news — you've successfully enrolled in your new course.
        Your seat is confirmed and you can start learning right away.
      </p>
 
      <!-- Course Box -->
      <div class="course-box">
        <div class="course-box-header">Your Course</div>
        <div class="course-box-body">
          <div class="course-title">${course.title}</div>
          <div class="course-description">${course.description ?? "Dive in and start mastering new skills at your own pace."}</div>
          <div class="course-meta">
            <span class="meta-pill"><span class="icon">⏱</span> ${course.duration ?? "Self-paced"} hours</span>
            <span class="meta-pill"><span class="icon">👨‍🏫</span> ${course.instructor ?? "Expert Instructor"}</span>
            <span class="meta-pill"><span class="icon">🎓</span> Certificate included</span>
          </div>
        </div>
      </div>
 
      <!-- Details Grid -->
      <div class="details-grid">
        <div class="detail-item">
          <div class="detail-label">Enrolled On</div>
          <div class="detail-value">${enrolledDate}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Access</div>
          <div class="detail-value">Lifetime</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Student</div>
          <div class="detail-value">${student.name}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Format</div>
          <div class="detail-value">On-demand</div>
        </div>
      </div>
 
      <!-- CTA -->
      <div class="cta-wrap">
        <a href="#" class="cta-button">Start Learning Now →</a>
      </div>
 
      <hr class="divider"/>
 
      <!-- Tips -->
      <div class="tips-title">Get the most out of your course</div>
 
      <div class="tip-row">
        <div class="tip-icon">📅</div>
        <div class="tip-text"><strong>Set a schedule.</strong> Learners who block dedicated time each week complete courses 3× faster.</div>
      </div>
      <div class="tip-row">
        <div class="tip-icon">💬</div>
        <div class="tip-text"><strong>Join the discussion.</strong> Ask questions, share progress, and connect with fellow students.</div>
      </div>
      <div class="tip-row">
        <div class="tip-icon">📝</div>
        <div class="tip-text"><strong>Take notes.</strong> Writing down key concepts improves retention and makes review a breeze.</div>
      </div>
 
    </div>
 
    <!-- Footer -->
    <div class="footer">
      <div class="footer-brand">LearnHub</div>
      <p>
        Questions? Reply to this email or visit our <a href="#">Help Center</a>.<br/>
        You're receiving this because you enrolled on LearnHub.<br/>
        <a href="#">Unsubscribe</a> · <a href="#">Privacy Policy</a>
      </p>
    </div>
 
  </div>
</body>
</html>`;
}