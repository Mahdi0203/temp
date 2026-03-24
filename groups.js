/*
  ============================================================
  pages/groups.js — Groups Dashboard (My Groups)
  ============================================================

  MENTOR NOTE:
  URL: yoursite.com/groups

  This is the main dashboard after login.
  Both Faculty and Students land here.

  NEW CONCEPTS in this file:
  - useEffect: runs code AFTER the component first loads (like "on page load")
  - Fetching data from an API and displaying it in a list
  - Loading skeleton — shows a placeholder while data loads
  - Empty state — what to show when there are no groups yet
  ============================================================
*/

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function GroupsPage() {

  /* The list of groups fetched from the API */
  const [groups, setGroups] = useState([]);

  /* Track loading and error states separately */
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  /* Track which role the logged-in user has */
  const [userRole, setUserRole] = useState('student');

  /*
    useEffect — runs code AFTER the component renders.
    The empty array [] means: "only run this ONCE, when page first loads."
    Without [], it would run on every re-render (bad for API calls!).
  */
  useEffect(() => {

    /* Get the role from localStorage (saved during login) */
    const role = localStorage.getItem('role') || 'student';
    setUserRole(role);

    /* Fetch groups from the backend API */
    fetchGroups();

  }, []); /* The [] is the "dependency array" — empty means run once */

  const fetchGroups = async () => {
    try {
      const token = localStorage.getItem('token');

      /*
        The Authorization header sends our JWT token to the server.
        The server checks this token to know who we are.
        'Bearer' is the standard prefix for JWT tokens.
      */
      const response = await fetch('/api/groups', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error('Failed to load groups.');

      const data = await response.json();
      setGroups(data.groups);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* ── RENDER ─────────────────────────────────────────────── */
  return (
    <div className="page-with-nav" style={styles.page}>
      <div className="container">

        {/* ── PAGE HEADER ── */}
        <div className="section-header" style={styles.topBar}>
          <div>
            <h1 className="section-title">My Groups</h1>
            <p className="section-subtitle">
              {userRole === 'faculty'
                ? 'Groups you created and manage'
                : 'Groups you are enrolled in'}
            </p>
          </div>

          {/* Only Faculty can create a group */}
          {userRole === 'faculty' && (
            <Link href="/groups/create" style={styles.createBtn}>
              + New Group
            </Link>
          )}
        </div>

        {/* ── LOADING STATE ── */}
        {/*
          We show skeleton cards while data is loading.
          This is better UX than a blank page or spinner.
          Array.from({length: 3}) creates an array of 3 items.
          We use it just to render 3 skeleton cards.
        */}
        {loading && (
          <div style={styles.grid}>
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* ── ERROR STATE ── */}
        {error && (
          <div style={styles.errorBox}>
            ⚠ {error}
            <button onClick={fetchGroups} style={styles.retryBtn}>
              Try again
            </button>
          </div>
        )}

        {/* ── EMPTY STATE ── */}
        {/* Show this when loaded successfully but there are 0 groups */}
        {!loading && !error && groups.length === 0 && (
          <EmptyState userRole={userRole} />
        )}

        {/* ── GROUPS GRID ── */}
        {!loading && !error && groups.length > 0 && (
          <div style={styles.grid}>
            {groups.map((group) => (
              /*
                Each group card is a separate component for cleanliness.
                We pass the group data as a prop.
              */
              <GroupCard key={group.id} group={group} userRole={userRole} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

/* ── GROUP CARD COMPONENT ─────────────────────────────────── */
/*
  Props: group (object), userRole (string)

  group = {
    id: 1,
    name: "CSE 301 — Data Structures",
    code: "DS2025A",
    studentCount: 38,
    contestCount: 5,
    taskCount: 12,
    lastActivity: "2025-03-20"
  }
*/
function GroupCard({ group, userRole }) {
  return (
    /*
      <Link> wraps the whole card so clicking anywhere navigates.
      href="/groups/1" (dynamic — uses the group's ID)
    */
    <Link href={`/groups/${group.id}`} style={styles.card}>

      {/* Color accent bar at top of card — unique per group */}
      <div style={{ ...styles.cardAccent, backgroundColor: getGroupColor(group.id) }} />

      <div style={styles.cardBody}>

        {/* Group name */}
        <div style={styles.groupCode}>{group.code}</div>
        <h2 style={styles.groupName}>{group.name}</h2>

        {/* Stats row */}
        <div style={styles.statsRow}>
          <StatPill icon="👥" value={group.studentCount} label="students" />
          <StatPill icon="🏆" value={group.contestCount} label="contests" />
          <StatPill icon="🧪" value={group.taskCount}    label="tasks"    />
        </div>

      </div>

      {/* Card footer */}
      <div style={styles.cardFooter}>
        <span style={styles.lastActivity}>
          Last activity: {formatDate(group.lastActivity)}
        </span>
        <span style={styles.arrowLink}>
          View →
        </span>
      </div>

    </Link>
  );
}

/* Small stat pill inside the card */
function StatPill({ icon, value, label }) {
  return (
    <div style={styles.statPill}>
      <span>{icon}</span>
      <span style={styles.statValue}>{value}</span>
      <span style={styles.statLabel}>{label}</span>
    </div>
  );
}

/* Skeleton loading card */
function SkeletonCard() {
  return (
    <div style={styles.skeleton}>
      <div style={{ ...styles.skeletonLine, width: '40%', height: '12px' }} />
      <div style={{ ...styles.skeletonLine, width: '80%', height: '20px', marginTop: '10px' }} />
      <div style={{ ...styles.skeletonLine, width: '60%', height: '12px', marginTop: '12px' }} />
    </div>
  );
}

/* Empty state when no groups exist */
function EmptyState({ userRole }) {
  return (
    <div style={styles.emptyBox}>
      <div style={styles.emptyIcon}>📂</div>
      <h3 style={styles.emptyTitle}>No groups yet</h3>
      <p style={styles.emptyText}>
        {userRole === 'faculty'
          ? 'Create your first group and start adding students.'
          : 'You are not enrolled in any groups yet. Ask your faculty for the group code.'}
      </p>
      {userRole === 'faculty' && (
        <Link href="/groups/create" style={styles.createBtn}>
          + Create First Group
        </Link>
      )}
    </div>
  );
}

/* ── HELPER FUNCTIONS ─────────────────────────────────────── */

/* Return a consistent color for each group based on its ID */
function getGroupColor(id) {
  const colors = ['#355872', '#7AAACE', '#4a7290', '#9CD5FF', '#243d52'];
  /* Modulo (%) gives the remainder — used to cycle through colors */
  return colors[id % colors.length];
}

/* Format a date string to a readable format */
function formatDate(dateString) {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric'
  });
}

/* ── STYLES ── */
const styles = {
  page: { padding: '32px 0 60px' },
  topBar: { marginBottom: '28px' },

  /* Group create button */
  createBtn: {
    backgroundColor: '#355872',
    color: '#ffffff',
    padding: '10px 20px',
    borderRadius: '10px',
    fontWeight: 600,
    fontSize: '14px',
    whiteSpace: 'nowrap',
  },

  /* Grid layout for cards — responsive */
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
  },

  /* Individual group card */
  card: {
    background: '#ffffff',
    border: '1px solid #dde3e7',
    borderRadius: '16px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 2px 8px rgba(53,88,114,0.06)',
    transition: 'transform 0.15s, box-shadow 0.15s',
    cursor: 'pointer',
  },

  /* Colored bar at top of card */
  cardAccent: {
    height: '5px',
  },

  cardBody: { padding: '20px', flex: 1 },

  groupCode: {
    fontSize: '11px',
    fontWeight: 700,
    color: '#7AAACE',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: '6px',
  },

  groupName: {
    fontSize: '17px',
    fontWeight: 700,
    color: '#1a2a36',
    marginBottom: '16px',
    lineHeight: 1.3,
  },

  statsRow: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },

  statPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    background: '#F7F8F0',
    border: '1px solid #dde3e7',
    borderRadius: '9999px',
    padding: '4px 10px',
    fontSize: '12px',
  },
  statValue: { fontWeight: 700, color: '#355872' },
  statLabel: { color: '#6b7c8a' },

  cardFooter: {
    padding: '12px 20px',
    borderTop: '1px solid #f0f2f5',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#fcfcfa',
  },
  lastActivity: { fontSize: '12px', color: '#9aabb8' },
  arrowLink: { fontSize: '13px', fontWeight: 600, color: '#7AAACE' },

  /* Error box */
  errorBox: {
    background: '#fdf0f0',
    border: '1px solid #f5c6c6',
    color: '#c23a3a',
    borderRadius: '12px',
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  retryBtn: {
    background: '#c23a3a',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '6px 14px',
    cursor: 'pointer',
    fontSize: '13px',
  },

  /* Skeleton card */
  skeleton: {
    background: '#ffffff',
    border: '1px solid #dde3e7',
    borderRadius: '16px',
    padding: '24px',
    height: '180px',
  },
  skeletonLine: {
    background: 'linear-gradient(90deg, #f0f2f5 25%, #e8eaed 50%, #f0f2f5 75%)',
    borderRadius: '6px',
    animation: 'shimmer 1.5s infinite',
  },

  /* Empty state */
  emptyBox: {
    textAlign: 'center',
    padding: '80px 20px',
    maxWidth: '400px',
    margin: '0 auto',
  },
  emptyIcon:  { fontSize: '48px', marginBottom: '16px' },
  emptyTitle: { fontSize: '20px', fontWeight: 700, color: '#1a2a36', marginBottom: '10px' },
  emptyText:  { fontSize: '15px', color: '#6b7c8a', lineHeight: 1.6, marginBottom: '24px' },
};
