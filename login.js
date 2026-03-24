/*
  ============================================================
  pages/login.js — Login Page
  ============================================================

  MENTOR NOTE:
  URL: yoursite.com/login

  This page has a login form with:
  - Email input
  - Password input
  - Submit button that calls the API
  - Error message display
  - Link to Register page

  Key React concepts used here:
  - useState: to track form input values + errors + loading state
  - onChange: to update state when user types
  - onSubmit: to handle form submission
  ============================================================
*/

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function LoginPage() {

  /*
    FORM STATE — tracks what the user has typed.

    We use ONE state object for all form fields.
    formData.email = the email field value
    formData.password = the password field value
  */
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  /*
    ERROR STATE — stores any error message to display to the user.
    null means no error. A string means show that error.
  */
  const [error, setError] = useState(null);

  /*
    LOADING STATE — true while waiting for the API response.
    We use it to show a spinner and disable the button during the wait.
  */
  const [loading, setLoading] = useState(false);

  /*
    useRouter lets us redirect the user after successful login.
    router.push('/groups') = navigate to the groups page.
  */
  const router = useRouter();

  /*
    handleChange — called every time the user types in an input.

    event.target.name  = the input's name attribute (e.g., "email")
    event.target.value = what the user typed

    The spread operator (...) copies all existing form data,
    then we overwrite just the field that changed.
    This is the standard way to update nested state in React.
  */
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
    /* Clear any error when user starts typing again */
    if (error) setError(null);
  };

  /*
    handleSubmit — called when the form is submitted.

    event.preventDefault() stops the default browser behavior
    of refreshing the page on form submit.
  */
  const handleSubmit = async (event) => {
    event.preventDefault();

    /* Basic validation before hitting the API */
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields.');
      return;  /* stop here — don't call the API */
    }

    setLoading(true);
    setError(null);

    try {
      /*
        MENTOR NOTE on fetch + async/await:
        fetch() makes an HTTP request to your backend API.
        async/await makes the code look like it runs top-to-bottom,
        even though network requests take time.

        POST means we're SENDING data (login credentials).
        GET means we're READING data (like loading a list).
      */
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',  /* tell server we're sending JSON */
        },
        body: JSON.stringify(formData),  /* convert JS object to JSON string */
      });

      /* Parse the JSON response from the server */
      const data = await response.json();

      if (!response.ok) {
        /*
          response.ok is true for status codes 200-299.
          If false (400, 401, 500...), show the error message from the server.
        */
        throw new Error(data.message || 'Login failed. Check your credentials.');
      }

      /*
        SUCCESS! Save the JWT token to localStorage.
        (In production you'd use httpOnly cookies instead — more secure.)
        Then redirect to the groups dashboard.
      */
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.user.role);  /* 'faculty' or 'student' */

      router.push('/groups');  /* navigate to dashboard */

    } catch (err) {
      /* Something went wrong — show the error to the user */
      setError(err.message);
    } finally {
      /*
        finally runs whether the try succeeded or the catch caught an error.
        We always want to stop the loading spinner.
      */
      setLoading(false);
    }
  };

  /* ── RENDER ── */
  return (
    <div style={styles.page}>

      {/* Centered login card */}
      <div style={styles.card}>

        {/* DCode logo at the top of the card */}
        <div style={styles.logoArea}>
          <div style={styles.logoMark}>
            <span style={styles.bracket}>[</span>D<span style={styles.bracket}>]</span>
          </div>
          <h1 style={styles.title}>Welcome back</h1>
          <p style={styles.subtitle}>Log in to your DCode account</p>
        </div>

        {/*
          onSubmit={handleSubmit} — form calls our function on submit.
          The user can submit by clicking the button OR pressing Enter.
        */}
        <form onSubmit={handleSubmit} style={styles.form}>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            {/*
              htmlFor links the label to the input (for accessibility).
              name="email" connects to formData.email.
              value={formData.email} makes this a "controlled input" —
              React controls what's displayed, not the browser.
            */}
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              autoComplete="email"
              required
            />
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"    /* hides characters as dots */
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </div>

          {/* Error Message (only shown when error state is not null) */}
          {error && (
            <div style={styles.errorBox}>
              ⚠ {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            style={styles.submitBtn}
            disabled={loading}  /* can't click while loading */
          >
            {/*
              Ternary operator: condition ? valueIfTrue : valueIfFalse
              Shows spinner text if loading, normal text if not.
            */}
            {loading ? 'Logging in...' : 'Log In'}
          </button>

        </form>

        {/* Link to Register page */}
        <p style={styles.switchLink}>
          Don&apos;t have an account?{' '}
          <Link href="/register" style={styles.link}>
            Register here
          </Link>
        </p>

      </div>
    </div>
  );
}

/* ── STYLES ── */
const styles = {

  /* Full-screen centered layout */
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    paddingTop: '84px',   /* account for navbar */
    background: '#F7F8F0',
  },

  /* The white login card */
  card: {
    background: '#ffffff',
    borderRadius: '20px',
    border: '1px solid #dde3e7',
    boxShadow: '0 8px 40px rgba(53, 88, 114, 0.1)',
    padding: '44px 40px',
    width: '100%',
    maxWidth: '440px',
  },

  logoArea: {
    textAlign: 'center',
    marginBottom: '32px',
  },

  /* Big D logo mark */
  logoMark: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '56px',
    height: '56px',
    background: '#355872',
    borderRadius: '16px',
    fontSize: '22px',
    fontWeight: 700,
    color: '#ffffff',
    marginBottom: '16px',
  },
  bracket: { color: '#9CD5FF' },

  title: {
    fontSize: '24px',
    fontWeight: 700,
    color: '#1a2a36',
    marginBottom: '6px',
  },
  subtitle: {
    fontSize: '14px',
    color: '#6b7c8a',
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
  },

  /* Red error box */
  errorBox: {
    background: '#fdf0f0',
    border: '1px solid #f5c6c6',
    color: '#c23a3a',
    borderRadius: '10px',
    padding: '12px 14px',
    fontSize: '13px',
    marginBottom: '16px',
  },

  /* Login button */
  submitBtn: {
    background: '#355872',
    color: '#ffffff',
    border: 'none',
    borderRadius: '10px',
    padding: '13px',
    fontSize: '15px',
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: '8px',
    transition: 'background 0.2s',
    width: '100%',
  },

  switchLink: {
    textAlign: 'center',
    fontSize: '14px',
    color: '#6b7c8a',
    marginTop: '24px',
  },
  link: {
    color: '#7AAACE',
    fontWeight: 600,
    textDecoration: 'underline',
  },
};
