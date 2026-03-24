/*
  ============================================================
  pages/register.js — Registration Page
  ============================================================

  MENTOR NOTE:
  URL: yoursite.com/register

  Similar to login.js but with extra fields:
  - Full name
  - Role selection (Faculty / Student)
  - Student ID (only shown when role = "student")

  NEW CONCEPT: Conditional rendering based on selected role.
  If user picks "Student", we show the Student ID field.
  If they pick "Faculty", we hide it.
  This is done with a simple if/ternary check in JSX.
  ============================================================
*/

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function RegisterPage() {

  /* Form state — all fields start empty */
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',     /* default role is student */
    studentId: '',
  });

  const [error,   setError]   = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  /* Same pattern as login.js — update the changed field */
  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
    if (error) setError(null);
  };

  /* Role selector — separate handler for clarity */
  const selectRole = (role) => {
    setFormData({ ...formData, role });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    /* ── VALIDATION ─────────────────────────────────── */
    if (!formData.name || !formData.email || !formData.password) {
      return setError('Please fill in all required fields.');
    }

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match.');
    }

    if (formData.password.length < 8) {
      return setError('Password must be at least 8 characters long.');
    }

    if (formData.role === 'student' && !formData.studentId) {
      return setError('Students must provide their Student ID.');
    }

    setLoading(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed.');
      }

      /* Auto-login after successful registration */
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.user.role);
      router.push('/groups');

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* ── RENDER ── */
  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logoMark}>
            <span style={{ color: '#9CD5FF' }}>[</span>
            D
            <span style={{ color: '#9CD5FF' }}>]</span>
          </div>
          <h1 style={styles.title}>Create your account</h1>
          <p style={styles.subtitle}>Join DCode — it takes 30 seconds</p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* ── ROLE SELECTOR ───────────────────────── */}
          {/*
            This is a custom toggle — two boxes, click to select.
            The selected role gets a highlighted style.
            We check formData.role === 'faculty' to apply active styles.
          */}
          <div style={styles.roleRow}>
            <button
              type="button"   /* type="button" prevents form submission */
              style={{
                ...styles.roleBtn,
                ...(formData.role === 'faculty' ? styles.roleBtnActive : {})
              }}
              onClick={() => selectRole('faculty')}
            >
              <span style={styles.roleIcon}>👩‍🏫</span>
              <span style={styles.roleLabel}>Faculty</span>
            </button>

            <button
              type="button"
              style={{
                ...styles.roleBtn,
                ...(formData.role === 'student' ? styles.roleBtnActive : {})
              }}
              onClick={() => selectRole('student')}
            >
              <span style={styles.roleIcon}>👨‍💻</span>
              <span style={styles.roleLabel}>Student</span>
            </button>
          </div>

          {/* ── FORM FIELDS ─────────────────────────── */}

          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Mahdi Hasan Talukder"
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
          </div>

          {/*
            CONDITIONAL FIELD — only show Student ID if role is student.
            This is the simplest form of conditional rendering:
            {condition && <element>}
          */}
          {formData.role === 'student' && (
            <div className="form-group">
              <label htmlFor="studentId">Student ID</label>
              <input
                id="studentId"
                type="text"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                placeholder="e.g. 231-115-193"
                required
              />
            </div>
          )}

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Min. 8 characters"
              required
            />
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Repeat your password"
              required
            />
          </div>

          {/* Error box */}
          {error && (
            <div style={styles.errorBox}>⚠ {error}</div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            style={styles.submitBtn}
            disabled={loading}
          >
            {loading ? 'Creating account...' : `Register as ${formData.role === 'faculty' ? 'Faculty' : 'Student'}`}
          </button>

        </form>

        {/* Switch to login */}
        <p style={styles.switchLink}>
          Already have an account?{' '}
          <Link href="/login" style={styles.link}>Log in here</Link>
        </p>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    paddingTop: '84px',
    background: '#F7F8F0',
  },
  card: {
    background: '#ffffff',
    borderRadius: '20px',
    border: '1px solid #dde3e7',
    boxShadow: '0 8px 40px rgba(53, 88, 114, 0.1)',
    padding: '44px 40px',
    width: '100%',
    maxWidth: '480px',
  },
  header: { textAlign: 'center', marginBottom: '28px' },
  logoMark: {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    width: '56px', height: '56px',
    background: '#355872', borderRadius: '16px',
    fontSize: '22px', fontWeight: 700, color: '#fff', marginBottom: '16px',
  },
  title: { fontSize: '24px', fontWeight: 700, color: '#1a2a36', marginBottom: '6px' },
  subtitle: { fontSize: '14px', color: '#6b7c8a' },

  /* Role selector row */
  roleRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px',
    marginBottom: '24px',
  },
  roleBtn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    padding: '14px',
    border: '1.5px solid #dde3e7',
    borderRadius: '12px',
    background: '#f7f8f0',
    cursor: 'pointer',
    transition: 'all 0.15s',
    fontFamily: "'DM Sans', sans-serif",
  },
  /* Active role button */
  roleBtnActive: {
    border: '1.5px solid #355872',
    background: 'rgba(53, 88, 114, 0.06)',
  },
  roleIcon: { fontSize: '24px' },
  roleLabel: { fontSize: '14px', fontWeight: 600, color: '#1a2a36' },

  errorBox: {
    background: '#fdf0f0',
    border: '1px solid #f5c6c6',
    color: '#c23a3a',
    borderRadius: '10px',
    padding: '12px 14px',
    fontSize: '13px',
    marginBottom: '16px',
  },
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
    width: '100%',
  },
  switchLink: {
    textAlign: 'center', fontSize: '14px',
    color: '#6b7c8a', marginTop: '24px',
  },
  link: { color: '#7AAACE', fontWeight: 600, textDecoration: 'underline' },
};
