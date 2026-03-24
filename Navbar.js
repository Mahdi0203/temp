/*
  ============================================================
  components/Navbar.js — The Top Navigation Bar
  ============================================================

  MENTOR NOTE:
  A "component" is a reusable piece of UI.
  We build the Navbar ONCE here, then use it in _app.js
  so it appears on every page automatically.

  This Navbar has:
  - Logo on the left
  - Nav links in the middle
  - Auth buttons (Login / Register) on the right
  - A mobile hamburger menu (for small screens)
  ============================================================
*/

// "useState" is a React Hook — it lets a component remember things.
// Here we use it to track whether the mobile menu is open or closed.
import { useState } from 'react';

// "Link" from Next.js is like an <a> tag, but faster.
// It loads pages without a full browser refresh (called "client-side navigation").
import Link from 'next/link';

// "useRouter" lets us know which page we're currently on.
// We use it to highlight the active nav link.
import { useRouter } from 'next/router';

export default function Navbar() {

  /*
    useState returns TWO things in an array:
    1. The current value (mobileOpen)
    2. A function to update it (setMobileOpen)

    false = menu is closed by default
  */
  const [mobileOpen, setMobileOpen] = useState(false);

  /*
    useRouter gives us the current URL path.
    e.g., if user is on /login → router.pathname = "/login"
  */
  const router = useRouter();

  /*
    This array defines our nav links.
    Storing data in an array means we can loop over it (see below)
    instead of copy-pasting the same code for each link.
  */
  const navLinks = [
    { label: 'Home',     href: '/'        },
    { label: 'Groups',   href: '/groups'  },
    { label: 'Contests', href: '/contests' },
  ];

  /*
    This helper function checks if a link is the current page.
    We use it to add an "active" style to the current nav link.
  */
  const isActive = (href) => router.pathname === href;

  return (
    /*
      The <nav> tag is a semantic HTML element — it tells the browser
      "this is a navigation area". Good for accessibility and SEO.
    */
    <nav style={styles.nav}>

      <div style={styles.inner}>

        {/* ── LEFT: Logo ── */}
        <Link href="/" style={styles.logo}>
          {/* The colored bracket is a design accent */}
          <span style={styles.logoBracket}>[</span>
          DCode
          <span style={styles.logoBracket}>]</span>
        </Link>

        {/* ── MIDDLE: Nav Links (hidden on mobile) ── */}
        <div style={styles.navLinks}>
          {/*
            .map() loops over the navLinks array and creates a <Link> for each.
            "key" is required by React to track list items — use something unique.
          */}
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                ...styles.navLink,
                /* If this link is the current page, add active styles */
                ...(isActive(link.href) ? styles.navLinkActive : {})
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* ── RIGHT: Auth Buttons (hidden on mobile) ── */}
        <div style={styles.authButtons}>
          <Link href="/login" style={styles.loginBtn}>
            Login
          </Link>
          <Link href="/register" style={styles.registerBtn}>
            Register
          </Link>
        </div>

        {/* ── MOBILE: Hamburger Button ── */}
        {/*
          onClick={() => setMobileOpen(!mobileOpen) means:
          "When clicked, flip mobileOpen from true→false or false→true"
          The ! operator means NOT, so !false = true and !true = false.
        */}
        <button
          style={styles.hamburger}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle mobile menu"  /* accessibility */
        >
          {/* Show X icon when open, hamburger lines when closed */}
          {mobileOpen ? '✕' : '☰'}
        </button>

      </div>

      {/* ── MOBILE MENU: Only visible when mobileOpen is true ── */}
      {/*
        Conditional rendering in JSX:
        {condition && <element>} means "only show element if condition is true"
      */}
      {mobileOpen && (
        <div style={styles.mobileMenu}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={styles.mobileLink}
              onClick={() => setMobileOpen(false)}  /* close menu on click */
            >
              {link.label}
            </Link>
          ))}
          <hr style={styles.mobileDivider} />
          <Link href="/login"    style={styles.mobileLink}>Login</Link>
          <Link href="/register" style={{ ...styles.mobileLink, color: '#9CD5FF', fontWeight: 700 }}>
            Register
          </Link>
        </div>
      )}

    </nav>
  );
}

/*
  ── STYLES ───────────────────────────────────────────────────
  MENTOR NOTE:
  In Next.js, we can write styles as a JavaScript object.
  This is called "inline styles" or "CSS-in-JS".
  camelCase is used: backgroundColor instead of background-color.
  Values are strings: '16px' not 16px.

  We're using this approach to keep everything in one file
  for simplicity. In a real project, you'd use CSS Modules or Tailwind.
*/
const styles = {

  /* The outer <nav> bar */
  nav: {
    position: 'fixed',          /* stays at top when scrolling */
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,               /* sits above all other content */
    backgroundColor: '#355872', /* --navy */
    boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
  },

  /* Inner row: logo | links | buttons */
  inner: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 24px',
    height: '64px',             /* navbar height */
    display: 'flex',
    alignItems: 'center',       /* vertical center */
    justifyContent: 'space-between', /* space between logo and buttons */
    gap: '24px',
  },

  /* Logo text */
  logo: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#ffffff',
    letterSpacing: '-0.02em',
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
  },

  /* Colored brackets in the logo */
  logoBracket: {
    color: '#9CD5FF',
  },

  /* Container for nav links (middle area) */
  navLinks: {
    display: 'flex',
    gap: '4px',
    flex: 1,                    /* takes up remaining space */
    justifyContent: 'center',   /* centers links horizontally */

    /* Hide on mobile — we use the hamburger instead */
    '@media (max-width: 768px)': { display: 'none' },
  },

  /* Individual nav link */
  navLink: {
    color: 'rgba(255,255,255,0.75)',
    padding: '6px 14px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 500,
    transition: 'all 0.15s',
  },

  /* Active nav link (current page) */
  navLinkActive: {
    color: '#ffffff',
    backgroundColor: 'rgba(156, 213, 255, 0.2)',
  },

  /* Auth buttons area */
  authButtons: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
  },

  /* Login button */
  loginBtn: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: '14px',
    fontWeight: 500,
    padding: '7px 16px',
    borderRadius: '8px',
    border: '1.5px solid rgba(255,255,255,0.25)',
    transition: 'all 0.15s',
  },

  /* Register button (more prominent) */
  registerBtn: {
    backgroundColor: '#7AAACE',
    color: '#ffffff',
    fontSize: '14px',
    fontWeight: 600,
    padding: '7px 18px',
    borderRadius: '8px',
    transition: 'background 0.15s',
  },

  /* Hamburger icon (mobile only) */
  hamburger: {
    display: 'none',             /* hidden on desktop */
    background: 'none',
    border: 'none',
    color: '#ffffff',
    fontSize: '22px',
    cursor: 'pointer',
    padding: '4px 8px',

    /* On mobile (≤768px), show it */
    /* NOTE: inline styles don't support @media — in a real project
       you'd use CSS modules. For now we manually show/hide via JS. */
  },

  /* Mobile dropdown menu */
  mobileMenu: {
    backgroundColor: '#243d52',  /* darker navy */
    padding: '12px 24px 20px',
    display: 'flex',
    flexDirection: 'column',     /* stack links vertically */
    gap: '4px',
  },

  /* Links inside mobile menu */
  mobileLink: {
    color: 'rgba(255,255,255,0.85)',
    padding: '10px 0',
    fontSize: '16px',
    fontWeight: 500,
    borderBottom: '1px solid rgba(255,255,255,0.08)',
  },

  mobileDivider: {
    border: 'none',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    margin: '8px 0',
  },
};
