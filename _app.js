/*
  ============================================================
  _app.js — The Root of Your Next.js App
  ============================================================

  MENTOR NOTE:
  Every single page in your Next.js app passes through this file first.
  Think of it like the "entry gate" — whatever you put here
  (like a Navbar, global styles, or context providers) appears
  on EVERY page automatically.

  The `Component` prop = whatever page the user is visiting.
  The `pageProps` prop = any data that page needs.
  ============================================================
*/

// Import our global CSS — this makes it apply to ALL pages
import '../styles/globals.css';

// Import our Navbar component (we built this in components/Navbar.js)
import Navbar from '../components/Navbar';

/*
  This is the main App component.
  In React, a "component" is just a function that returns JSX (HTML-like code).
  JSX looks like HTML but lives inside JavaScript.
*/
export default function App({ Component, pageProps }) {

  /*
    MENTOR NOTE on JSX:
    - JSX must return ONE parent element (so we wrap in a <div>)
    - className is used instead of class (because "class" is a JS keyword)
    - Self-closing tags must have a slash: <Navbar /> not <Navbar>
  */

  return (
    <div>

      {/* The Navbar appears on every page */}
      <Navbar />

      {/*
        <Component /> renders whatever page you're on.
        e.g., if URL is /login → Component = the Login page component
        The spread operator {...pageProps} passes any data the page needs.
      */}
      <Component {...pageProps} />

    </div>
  );
}
