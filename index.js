/*
  ============================================================
  pages/index.js — Home / Landing Page
  ============================================================

  MENTOR NOTE:
  In Next.js, every file inside the /pages folder becomes a URL.
  - pages/index.js    → yoursite.com/          (home page)
  - pages/login.js    → yoursite.com/login
  - pages/groups.js   → yoursite.com/groups
  ... and so on.

  This is the PUBLIC landing page — no login required.
  It has: Navbar → Hero → Features → Who It's For → CTA → Footer
  ============================================================
*/

// Link is Next.js's fast navigation component
import Link from 'next/link';

export default function HomePage() {

  /*
    MENTOR NOTE on Component Structure:
    We break the page into smaller pieces (Hero, Features, etc.)
    defined as separate functions below.
    The main component just assembles them in order.
    This keeps the code organized and easy to read.
  */

  return (
    /*
      <main> is a semantic HTML5 tag — it wraps the main content.
      role="main" adds accessibility support.
    */
    <main>

      {/* 1. HERO SECTION — the big intro */}
      <HeroSection />

      {/* 2. FEATURES SECTION — what DCode does */}
      <FeaturesSection />

      {/* 3. WHO IT'S FOR — Faculty vs Student */}
      <ForWhoSection />

      {/* 4. BOTTOM CTA — final call to action */}
      <CtaSection />

      {/* 5. FOOTER */}
      <Footer />

    </main>
  );
}

/* ── SUB-COMPONENT: Hero Section ─────────────────────────── */
function HeroSection() {
  return (
    <section style={hero.section}>

      {/* Decorative background blobs — pure CSS visual effect */}
      <div style={hero.blob1} />
      <div style={hero.blob2} />

      <div className="container" style={hero.container}>

        {/* LEFT: Text content */}
        <div style={hero.textSide}>

          {/* Small label above the headline */}
          <div style={hero.eyebrow}>
            🎓 Built for Metropolitan University
          </div>

          {/* Main headline — the most important text on the page */}
          <h1 style={hero.headline}>
            Competitive programming,{' '}
            {/* The {' '} adds a space in JSX */}
            <span style={hero.headlineAccent}>
              built for your classroom
            </span>
          </h1>

          {/* Sub-headline — supporting description */}
          <p style={hero.subHeadline}>
            Run contests, assign lab tasks with auto-grading,
            and track every student — all in one place.
            No more manual grading. No more VJudge workarounds.
          </p>

          {/* CTA buttons */}
          <div style={hero.btnRow}>
            <Link href="/register" className="btn btn-primary" style={hero.btnMain}>
              Get Started — it's free
            </Link>
            <Link href="/login" className="btn btn-secondary" style={hero.btnSub}>
              I have an account
            </Link>
          </div>

          {/* Small trust line */}
          <p style={hero.trustLine}>
            Powered by Judge0 API · CSE 300 & 323 · C/C++ support
          </p>

        </div>

        {/* RIGHT: Visual mockup card */}
        <div style={hero.visualSide}>
          <MockupCard />
        </div>

      </div>
    </section>
  );
}

/*
  A fake "dashboard preview" card.
  In a real project this would be an actual screenshot.
  For now it's a styled placeholder that gives the feel.
*/
function MockupCard() {
  /* Fake leaderboard data for the preview */
  const fakeRows = [
    { rank: 1, name: 'Rafiq H.',   solved: 4, penalty: 120 },
    { rank: 2, name: 'Nadia K.',   solved: 3, penalty: 95  },
    { rank: 3, name: 'Mehedi S.',  solved: 3, penalty: 140 },
    { rank: 4, name: 'Tasnuva R.', solved: 2, penalty: 60  },
  ];

  return (
    <div style={mockup.card}>

      {/* Fake window chrome (dots like macOS) */}
      <div style={mockup.windowBar}>
        <span style={{ ...mockup.dot, background: '#ff5f56' }} />
        <span style={{ ...mockup.dot, background: '#ffbd2e' }} />
        <span style={{ ...mockup.dot, background: '#27c93f' }} />
        <span style={mockup.windowTitle}>DCode — Live Leaderboard</span>
      </div>

      {/* Contest header */}
      <div style={mockup.contestHeader}>
        <div>
          <div style={mockup.contestName}>CSE301 — Week 5 Contest</div>
          <div style={mockup.contestTimer}>⏱ 1h 23m remaining</div>
        </div>
        <div style={mockup.liveTag}>● LIVE</div>
      </div>

      {/* Leaderboard rows */}
      <div style={mockup.table}>
        <div style={mockup.tableHeader}>
          <span>#</span><span>Student</span>
          <span>Solved</span><span>Penalty</span>
        </div>
        {fakeRows.map((row) => (
          <div
            key={row.rank}
            style={{
              ...mockup.tableRow,
              /* Highlight rank 1 */
              ...(row.rank === 1 ? mockup.tableRowFirst : {})
            }}
          >
            <span style={mockup.rankNum}>{row.rank}</span>
            <span>{row.name}</span>
            <span style={mockup.solved}>{row.solved}</span>
            <span style={mockup.penalty}>{row.penalty}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── SUB-COMPONENT: Features Section ─────────────────────── */
function FeaturesSection() {

  /* Feature card data — stored in an array so we can .map() over it */
  const features = [
    {
      icon: '🏆',
      title: 'Programming Contests',
      desc: 'Create time-bound contests using problems from Codeforces. Real-time leaderboard with ICPC-style scoring and automatic verdicts (AC / WA / TLE).',
      color: '#355872',
    },
    {
      icon: '🧪',
      title: 'Lab Task Auto-Grading',
      desc: 'Write problem statements and add test cases. Students submit C/C++ code and get instant verdicts powered by the Judge0 execution engine.',
      color: '#7AAACE',
    },
    {
      icon: '📊',
      title: 'Student Analytics',
      desc: 'Track every student\'s submissions, verdicts, and participation across all contests and tasks. Export detailed reports as CSV.',
      color: '#4a7290',
    },
  ];

  return (
    <section style={feat.section}>
      <div className="container">

        {/* Section heading */}
        <div style={feat.heading}>
          <h2 style={feat.title}>Everything your CS class needs</h2>
          <p style={feat.subtitle}>
            DCode replaces the manual grading workflow with a complete platform
            designed specifically for university programming courses.
          </p>
        </div>

        {/* Feature cards grid */}
        {/*
          display: 'grid' with gridTemplateColumns creates a responsive
          multi-column layout automatically.
          'repeat(auto-fit, minmax(280px, 1fr))' means:
          "fit as many 280px-wide columns as possible, stretching to fill space"
        */}
        <div style={feat.grid}>
          {features.map((f, index) => (
            /*
              The "index" in .map() is the item's position (0, 1, 2...).
              We use it as the key prop — required by React.
            */
            <div key={index} style={feat.card}>

              {/* Icon circle */}
              <div style={{ ...feat.iconCircle, backgroundColor: f.color }}>
                <span style={feat.icon}>{f.icon}</span>
              </div>

              <h3 style={feat.cardTitle}>{f.title}</h3>
              <p style={feat.cardDesc}>{f.desc}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* ── SUB-COMPONENT: Who It's For Section ─────────────────── */
function ForWhoSection() {

  /*
    Each role has a list of bullet points.
    We define the data separately from the JSX — easier to update.
  */
  const facultyPoints = [
    'Create and manage course groups',
    'Build contests from Codeforces problems',
    'Assign lab tasks with test cases',
    'View per-student analytics dashboard',
    'Export performance reports as CSV',
    'Manually override scores if needed',
  ];

  const studentPoints = [
    'Join your course group with student ID',
    'Participate in timed programming contests',
    'Submit C/C++ code for lab tasks',
    'Get instant verdicts (AC / WA / Partial)',
    'Track your full submission history',
    'View leaderboard rankings live',
  ];

  return (
    <section style={who.section}>
      <div className="container">

        <h2 style={who.sectionTitle}>Built for two types of users</h2>

        <div style={who.grid}>

          {/* Faculty Panel */}
          <RolePanel
            emoji="👩‍🏫"
            role="Faculty"
            tagline="Full control, clear insights"
            points={facultyPoints}
            ctaLabel="Register as Faculty"
            ctaHref="/register"
            accentColor="#355872"
          />

          {/* Student Panel */}
          <RolePanel
            emoji="👨‍💻"
            role="Student"
            tagline="Simple. Fast. Focused."
            points={studentPoints}
            ctaLabel="Register as Student"
            ctaHref="/register"
            accentColor="#7AAACE"
          />

        </div>
      </div>
    </section>
  );
}

/*
  RolePanel is a "sub-sub-component" — a reusable card for each role.

  MENTOR NOTE on Props:
  Props are like function parameters. The parent passes data DOWN.
  Here: emoji, role, tagline, points, ctaLabel, ctaHref, accentColor
  are all props — they make this component flexible and reusable.
*/
function RolePanel({ emoji, role, tagline, points, ctaLabel, ctaHref, accentColor }) {
  return (
    <div style={{ ...rolePanel.card, borderTopColor: accentColor }}>

      {/* Role header */}
      <div style={rolePanel.header}>
        <span style={rolePanel.emoji}>{emoji}</span>
        <div>
          <div style={{ ...rolePanel.roleName, color: accentColor }}>{role}</div>
          <div style={rolePanel.tagline}>{tagline}</div>
        </div>
      </div>

      {/* Bullet list of capabilities */}
      <ul style={rolePanel.list}>
        {points.map((point, i) => (
          <li key={i} style={rolePanel.listItem}>
            {/* Checkmark with the role's accent color */}
            <span style={{ ...rolePanel.check, color: accentColor }}>✓</span>
            {point}
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <Link
        href={ctaHref}
        style={{ ...rolePanel.cta, backgroundColor: accentColor }}
      >
        {ctaLabel} →
      </Link>

    </div>
  );
}

/* ── SUB-COMPONENT: Bottom CTA Banner ───────────────────── */
function CtaSection() {
  return (
    <section style={cta.section}>
      <div className="container" style={cta.inner}>
        <h2 style={cta.title}>Ready to upgrade your CS class?</h2>
        <p style={cta.subtitle}>
          Join DCode and replace manual grading with automatic verdicts today.
        </p>
        <div style={cta.btnRow}>
          <Link href="/register" style={cta.primaryBtn}>
            Get Started Free
          </Link>
          <Link href="/login" style={cta.secondaryBtn}>
            Already have an account? Login →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── SUB-COMPONENT: Footer ───────────────────────────────── */
function Footer() {
  return (
    <footer style={footer.bar}>
      <div className="container" style={footer.inner}>
        <div style={footer.left}>
          <strong>DCode</strong> — Academic Contest Platform
        </div>
        <div style={footer.center}>
          CSE 300 &amp; 323 · Metropolitan University, Bangladesh
        </div>
        <div style={footer.right}>
          Submitted by Mahdi Hasan Talukder · ID: 231-115-193
        </div>
      </div>
    </footer>
  );
}

/* ================================================================
   ALL STYLES FOR THIS PAGE
   Grouped by section to keep things organized.
   ================================================================ */

const hero = {
  section: {
    paddingTop: '128px',    /* 64px navbar + 64px extra breathing room */
    paddingBottom: '80px',
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(160deg, #F7F8F0 60%, #edf4f9 100%)',
  },
  /* Decorative blobs — large circles with blur for soft background color */
  blob1: {
    position: 'absolute', top: '-80px', right: '-120px',
    width: '500px', height: '500px',
    borderRadius: '50%',
    background: 'rgba(122, 170, 206, 0.12)',
    filter: 'blur(60px)',
    pointerEvents: 'none',   /* clicks pass through */
  },
  blob2: {
    position: 'absolute', bottom: '-60px', left: '-80px',
    width: '400px', height: '400px',
    borderRadius: '50%',
    background: 'rgba(53, 88, 114, 0.07)',
    filter: 'blur(50px)',
    pointerEvents: 'none',
  },
  container: {
    position: 'relative',   /* sits above the blobs */
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '64px',
    alignItems: 'center',
  },
  textSide: {},
  eyebrow: {
    display: 'inline-block',
    fontSize: '13px',
    fontWeight: 600,
    color: '#7AAACE',
    backgroundColor: 'rgba(122, 170, 206, 0.12)',
    padding: '5px 14px',
    borderRadius: '9999px',
    marginBottom: '20px',
    letterSpacing: '0.03em',
  },
  headline: {
    fontSize: '44px',
    fontWeight: 700,
    lineHeight: 1.15,
    color: '#1a2a36',
    marginBottom: '20px',
    letterSpacing: '-0.02em',
  },
  headlineAccent: {
    color: '#355872',
    display: 'block',
  },
  subHeadline: {
    fontSize: '17px',
    color: '#6b7c8a',
    lineHeight: 1.7,
    marginBottom: '32px',
    maxWidth: '440px',
  },
  btnRow: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    marginBottom: '20px',
  },
  btnMain: {
    backgroundColor: '#355872',
    color: '#fff',
    padding: '13px 26px',
    borderRadius: '10px',
    fontWeight: 600,
    fontSize: '15px',
  },
  btnSub: {
    color: '#355872',
    border: '1.5px solid #355872',
    padding: '13px 26px',
    borderRadius: '10px',
    fontWeight: 600,
    fontSize: '15px',
    backgroundColor: 'transparent',
  },
  trustLine: {
    fontSize: '12px',
    color: '#9aabb8',
    letterSpacing: '0.02em',
  },
  visualSide: {},
};

/* Mockup card styles */
const mockup = {
  card: {
    background: '#ffffff',
    borderRadius: '16px',
    border: '1px solid #dde3e7',
    boxShadow: '0 16px 48px rgba(53, 88, 114, 0.14)',
    overflow: 'hidden',
  },
  windowBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '10px 16px',
    background: '#f0f2f5',
    borderBottom: '1px solid #dde3e7',
  },
  dot: {
    width: '10px', height: '10px', borderRadius: '50%', display: 'inline-block',
  },
  windowTitle: {
    fontSize: '12px',
    color: '#8a9aaa',
    marginLeft: '8px',
  },
  contestHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 16px',
    background: '#355872',
    color: '#fff',
  },
  contestName: { fontSize: '13px', fontWeight: 700 },
  contestTimer: { fontSize: '11px', opacity: 0.75, marginTop: '2px' },
  liveTag: {
    fontSize: '11px',
    fontWeight: 700,
    backgroundColor: 'rgba(156,213,255,0.25)',
    color: '#9CD5FF',
    padding: '3px 10px',
    borderRadius: '9999px',
  },
  table: { padding: '8px 0' },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '36px 1fr 60px 70px',
    padding: '6px 16px',
    fontSize: '10px',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#9aabb8',
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '36px 1fr 60px 70px',
    padding: '10px 16px',
    fontSize: '13px',
    borderBottom: '1px solid #f0f2f5',
    alignItems: 'center',
  },
  tableRowFirst: {
    background: 'rgba(156, 213, 255, 0.08)',
  },
  rankNum: { fontWeight: 700, color: '#355872' },
  solved:  { color: '#2d7a55', fontWeight: 700 },
  penalty: { color: '#9aabb8' },
};

const feat = {
  section: {
    padding: '80px 0',
    background: '#ffffff',
    borderTop: '1px solid #edf0f2',
  },
  heading: { textAlign: 'center', marginBottom: '52px' },
  title: { fontSize: '32px', fontWeight: 700, color: '#1a2a36', marginBottom: '12px' },
  subtitle: { fontSize: '16px', color: '#6b7c8a', maxWidth: '560px', margin: '0 auto' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
  },
  card: {
    background: '#F7F8F0',
    border: '1px solid #dde3e7',
    borderRadius: '16px',
    padding: '28px',
  },
  iconCircle: {
    width: '52px', height: '52px',
    borderRadius: '14px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    marginBottom: '20px',
  },
  icon: { fontSize: '22px' },
  cardTitle: { fontSize: '18px', fontWeight: 700, color: '#1a2a36', marginBottom: '10px' },
  cardDesc: { fontSize: '14px', color: '#6b7c8a', lineHeight: 1.65 },
};

const who = {
  section: { padding: '80px 0', background: '#F7F8F0' },
  sectionTitle: {
    fontSize: '30px', fontWeight: 700, color: '#1a2a36',
    textAlign: 'center', marginBottom: '40px',
  },
  grid: {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px',
  },
};

const rolePanel = {
  card: {
    background: '#ffffff',
    border: '1px solid #dde3e7',
    borderTop: '4px solid',
    borderRadius: '16px',
    padding: '28px',
    boxShadow: '0 4px 16px rgba(53,88,114,0.07)',
  },
  header: { display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' },
  emoji: { fontSize: '32px' },
  roleName: { fontSize: '20px', fontWeight: 700 },
  tagline: { fontSize: '13px', color: '#6b7c8a', marginTop: '2px' },
  list: { listStyle: 'none', marginBottom: '28px' },
  listItem: {
    display: 'flex', alignItems: 'flex-start', gap: '10px',
    fontSize: '14px', color: '#4a5a68', padding: '6px 0',
    borderBottom: '1px solid #f0f2f5',
  },
  check: { fontWeight: 700, fontSize: '14px', marginTop: '1px', flexShrink: 0 },
  cta: {
    display: 'block', textAlign: 'center',
    color: '#ffffff', fontWeight: 600, fontSize: '14px',
    padding: '12px', borderRadius: '10px',
    transition: 'opacity 0.15s',
  },
};

const cta = {
  section: {
    padding: '80px 0',
    background: '#355872',
  },
  inner: { textAlign: 'center' },
  title: { fontSize: '32px', fontWeight: 700, color: '#ffffff', marginBottom: '12px' },
  subtitle: { fontSize: '16px', color: 'rgba(255,255,255,0.75)', marginBottom: '36px' },
  btnRow: { display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' },
  primaryBtn: {
    backgroundColor: '#9CD5FF', color: '#1a2a36',
    fontWeight: 700, fontSize: '15px',
    padding: '13px 28px', borderRadius: '10px',
  },
  secondaryBtn: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: '14px',
    padding: '13px 0',
  },
};

const footer = {
  bar: {
    background: '#243d52',
    padding: '24px 0',
  },
  inner: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    flexWrap: 'wrap', gap: '12px',
    fontSize: '12px', color: 'rgba(255,255,255,0.5)',
  },
  left:   { color: 'rgba(255,255,255,0.8)', fontWeight: 500 },
  center: {},
  right:  { textAlign: 'right' },
};
