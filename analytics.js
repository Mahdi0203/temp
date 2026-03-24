/*
  ============================================================
  pages/analytics.js — Faculty Analytics Dashboard
  ============================================================

  MENTOR NOTE:
  URL: yoursite.com/analytics

  This page is for FACULTY only.
  It shows:
  - Summary stat cards (total submissions, AC rate, etc.)
  - Per-student performance table
  - A simple bar chart (built with pure CSS — no library needed!)
  - CSV export button

  NEW CONCEPT: CSS-only bar chart.
  We don't need a chart library for simple bars.
  A <div> with a dynamic width% IS a bar chart!
  ============================================================
*/

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AnalyticsPage() {

  /* Normally fetched from API — using mock data here to show the UI */
  const [stats, setStats] = useState({
    totalSubmissions: 348,
    acRate: 62,
    activeStudents: 34,
    tasksCompleted: 142,
  });

  /* Per-student performance data */
  const [students, setStudents] = useState([]);
  const [sortBy,   setSortBy]   = useState('solved');  /* which column to sort by */
  const [groupFilter, setGroupFilter] = useState('all');

  /* Verdict breakdown for the bar chart */
  const verdictBreakdown = [
    { label: 'AC',      count: 216, color: '#4caf7d' },
    { label: 'WA',      count: 89,  color: '#e05252' },
    { label: 'TLE',     count: 28,  color: '#e09a30' },
    { label: 'RE',      count: 15,  color: '#9b59b6' },
  ];

  useEffect(() => {
    /* Fake student data — replace with real API call */
    setStudents(FAKE_STUDENTS);
  }, []);

  /* Sort students by the selected column */
  const sortedStudents = [...students].sort((a, b) => {
    if (sortBy === 'solved')  return b.solved  - a.solved;
    if (sortBy === 'penalty') return a.penalty - b.penalty;
    if (sortBy === 'name')    return a.name.localeCompare(b.name);
    return 0;
  });

  /* CSV export — download data as a .csv file */
  const exportCSV = () => {
    /* Build CSV string */
    const headers = 'Name,Student ID,Solved,Submissions,AC Rate (%),Penalty\n';
    const rows = students.map(s =>
      `${s.name},${s.studentId},${s.solved},${s.submissions},${s.acRate},${s.penalty}`
    ).join('\n');
    const csv = headers + rows;

    /*
      Create a "download link" dynamically and click it.
      This triggers a file download in the browser.
    */
    const blob = new Blob([csv], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href     = url;
    link.download = 'dcode-analytics.csv';
    link.click();
    URL.revokeObjectURL(url);  /* free memory */
  };

  /* ── RENDER ── */
  return (
    <div className="page-with-nav" style={styles.page}>
      <div className="container">

        {/* ── PAGE HEADER ── */}
        <div className="section-header">
          <div>
            <h1 className="section-title">Analytics Dashboard</h1>
            <p className="section-subtitle">Student performance overview across all groups</p>
          </div>
          <button onClick={exportCSV} style={styles.exportBtn}>
            ⬇ Export CSV
          </button>
        </div>

        {/* ── STAT CARDS ── */}
        <div className="stat-grid">
          <StatCard number={stats.totalSubmissions} label="Total Submissions" accent="#7AAACE" />
          <StatCard number={`${stats.acRate}%`}     label="AC Rate"           accent="#4caf7d" />
          <StatCard number={stats.activeStudents}   label="Active Students"   accent="#355872" />
          <StatCard number={stats.tasksCompleted}   label="Tasks Completed"   accent="#e09a30" />
        </div>

        {/* ── VERDICT BREAKDOWN CHART ── */}
        <div style={styles.chartCard}>
          <h2 style={styles.chartTitle}>Verdict Breakdown</h2>
          <p style={styles.chartSub}>Total: {verdictBreakdown.reduce((sum, v) => sum + v.count, 0)} submissions</p>

          <div style={styles.bars}>
            {verdictBreakdown.map((item) => {
              /*
                Calculate bar width as % of the max value.
                This makes the largest bar fill 100% of the container.
              */
              const max      = Math.max(...verdictBreakdown.map(v => v.count));
              const widthPct = (item.count / max) * 100;

              return (
                <div key={item.label} style={styles.barRow}>
                  <div style={styles.barLabel}>{item.label}</div>

                  {/* The actual bar — width is dynamic */}
                  <div style={styles.barTrack}>
                    <div style={{
                      ...styles.barFill,
                      width:           `${widthPct}%`,
                      backgroundColor: item.color,
                    }} />
                  </div>

                  <div style={styles.barCount}>{item.count}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── STUDENT TABLE ── */}
        <div className="card">
          <div className="section-header" style={{ marginBottom: '16px' }}>
            <div>
              <div className="section-title" style={{ fontSize: '18px' }}>Per-Student Performance</div>
            </div>
            {/* Sort controls */}
            <div style={styles.sortRow}>
              <span style={styles.sortLabel}>Sort by:</span>
              {['solved', 'penalty', 'name'].map((col) => (
                <button
                  key={col}
                  style={{
                    ...styles.sortBtn,
                    ...(sortBy === col ? styles.sortBtnActive : {})
                  }}
                  onClick={() => setSortBy(col)}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Solved</th>
                  <th>Submissions</th>
                  <th>AC Rate</th>
                  <th>Penalty</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {sortedStudents.map((student, index) => (
                  <tr key={student.id}>
                    <td style={{ color: '#9aabb8', fontWeight: 600 }}>{index + 1}</td>
                    <td style={{ fontWeight: 600 }}>{student.name}</td>
                    <td style={{ fontFamily: "'Space Mono', monospace", fontSize: '12px', color: '#9aabb8' }}>
                      {student.studentId}
                    </td>
                    <td>
                      <span style={styles.solvedBadge}>{student.solved}</span>
                    </td>
                    <td>{student.submissions}</td>
                    <td>
                      {/* Mini progress bar for AC rate */}
                      <div style={styles.miniBarWrap}>
                        <div style={{
                          ...styles.miniBar,
                          width: `${student.acRate}%`,
                          background: student.acRate > 70 ? '#4caf7d' : student.acRate > 40 ? '#e09a30' : '#e05252',
                        }} />
                        <span style={styles.miniBarLabel}>{student.acRate}%</span>
                      </div>
                    </td>
                    <td style={{ color: '#9aabb8' }}>{student.penalty}</td>
                    <td>
                      <Link
                        href={`/students/${student.id}`}
                        style={styles.viewBtn}
                      >
                        View →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

/* Reusable stat card */
function StatCard({ number, label, accent }) {
  return (
    <div className="stat-card" style={{ borderLeftColor: accent }}>
      <div className="stat-number">{number}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

/* ── FAKE DATA ────────────────────────────────────────────── */
const FAKE_STUDENTS = [
  { id: 1, name: 'Rafiq Hasan',    studentId: '231-115-001', solved: 18, submissions: 34, acRate: 82, penalty: 340 },
  { id: 2, name: 'Nadia Khatun',   studentId: '231-115-045', solved: 15, submissions: 28, acRate: 75, penalty: 290 },
  { id: 3, name: 'Mehedi Shahriar',studentId: '231-115-078', solved: 12, submissions: 31, acRate: 55, penalty: 420 },
  { id: 4, name: 'Tasnuva Rashid', studentId: '231-115-112', solved: 10, submissions: 22, acRate: 68, penalty: 210 },
  { id: 5, name: 'Asif Mahmud',    studentId: '231-115-134', solved: 8,  submissions: 19, acRate: 47, penalty: 180 },
  { id: 6, name: 'Rima Begum',     studentId: '231-115-156', solved: 6,  submissions: 14, acRate: 43, penalty: 150 },
  { id: 7, name: 'Sabbir Ahmed',   studentId: '231-115-193', solved: 14, submissions: 25, acRate: 72, penalty: 260 },
];

/* ── STYLES ── */
const styles = {
  page: { padding: '32px 0 60px' },
  exportBtn: {
    background: '#355872', color: '#fff',
    border: 'none', borderRadius: '10px',
    padding: '10px 20px', fontSize: '14px', fontWeight: 600, cursor: 'pointer',
  },

  /* Chart card */
  chartCard: {
    background: '#fff', border: '1px solid #dde3e7',
    borderRadius: '16px', padding: '24px',
    marginBottom: '24px',
  },
  chartTitle: { fontSize: '18px', fontWeight: 700, color: '#1a2a36', marginBottom: '4px' },
  chartSub:   { fontSize: '13px', color: '#9aabb8', marginBottom: '20px' },

  /* Bar chart */
  bars: { display: 'flex', flexDirection: 'column', gap: '12px' },
  barRow: {
    display: 'grid',
    gridTemplateColumns: '60px 1fr 50px',
    alignItems: 'center',
    gap: '12px',
  },
  barLabel: { fontSize: '13px', fontWeight: 700, color: '#4a5a68', fontFamily: "'Space Mono', monospace" },
  barTrack: {
    height: '28px',
    background: '#F7F8F0',
    borderRadius: '6px',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: '6px',
    transition: 'width 0.6s ease',  /* animate the bar expanding */
  },
  barCount: { fontSize: '14px', fontWeight: 700, color: '#1a2a36', textAlign: 'right' },

  /* Sort controls */
  sortRow: { display: 'flex', alignItems: 'center', gap: '6px' },
  sortLabel: { fontSize: '12px', color: '#9aabb8', marginRight: '4px' },
  sortBtn: {
    padding: '4px 12px', border: '1px solid #dde3e7',
    borderRadius: '9999px', background: 'none', cursor: 'pointer',
    fontSize: '12px', color: '#6b7c8a', fontFamily: "'DM Sans', sans-serif",
  },
  sortBtnActive: {
    background: '#355872', color: '#fff', borderColor: '#355872',
  },

  /* Table extras */
  solvedBadge: {
    background: 'rgba(53, 88, 114, 0.08)',
    color: '#355872', fontWeight: 700,
    padding: '2px 10px', borderRadius: '9999px', fontSize: '13px',
  },
  miniBarWrap: {
    display: 'flex', alignItems: 'center', gap: '8px',
  },
  miniBar: {
    height: '6px', borderRadius: '3px',
    transition: 'width 0.4s ease',
    minWidth: '4px',
  },
  miniBarLabel: { fontSize: '12px', color: '#6b7c8a', whiteSpace: 'nowrap' },
  viewBtn: {
    color: '#7AAACE', fontWeight: 600, fontSize: '13px',
    textDecoration: 'underline',
  },
};
