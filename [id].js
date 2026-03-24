/*
  ============================================================
  pages/contests/[id].js — Live Contest Room
  ============================================================

  MENTOR NOTE:
  URL: yoursite.com/contests/5  (dynamic — any contest ID)

  The [id] in the filename is a "dynamic route" in Next.js.
  The square brackets mean "this part of the URL is a variable."
  - /contests/5  → id = "5"
  - /contests/12 → id = "12"

  This page has:
  - Countdown timer that ticks every second
  - Problem list with external links
  - Code submission form
  - Live verdict display
  - Leaderboard tab

  NEW CONCEPTS:
  - setInterval: runs a function repeatedly every N milliseconds
  - clearInterval: stops a running interval (cleanup)
  - useRouter: reads the [id] from the URL
  ============================================================
*/

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function ContestRoomPage() {

  /* Get the contest ID from the URL using the router */
  const router = useRouter();
  const { id } = router.query;  /* destructure id from router.query object */

  /* Which tab is active: 'problems' or 'leaderboard' */
  const [activeTab, setActiveTab] = useState('problems');

  /* Contest data loaded from API */
  const [contest, setContest] = useState(null);
  const [loading, setLoading] = useState(true);

  /* Timer: seconds remaining in the contest */
  const [secondsLeft, setSecondsLeft] = useState(0);

  /* Submission form state */
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [code,            setCode]            = useState('');
  const [language,        setLanguage]        = useState('cpp');
  const [submitting,      setSubmitting]      = useState(false);
  const [verdict,         setVerdict]         = useState(null);  /* last verdict */

  /* Load contest data when the ID is available */
  useEffect(() => {
    if (!id) return;  /* wait until router is ready */
    loadContest(id);
  }, [id]);

  /*
    COUNTDOWN TIMER using setInterval.
    useEffect with cleanup — very common pattern!

    1. We start an interval that fires every 1000ms (1 second)
    2. Each tick, we subtract 1 from secondsLeft
    3. When the component is unmounted (user navigates away),
       we clean up by calling clearInterval — stops the timer.
       Without cleanup, the timer would keep running invisibly!
  */
  useEffect(() => {
    if (secondsLeft <= 0) return;  /* don't run if already zero */

    /* Start the interval */
    const intervalId = setInterval(() => {
      /*
        MENTOR NOTE on functional state update:
        setSecondsLeft(prev => prev - 1) is safer than setSecondsLeft(secondsLeft - 1)
        because it uses the LATEST state value, not a stale snapshot.
        Always use the functional form inside setInterval/setTimeout.
      */
      setSecondsLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalId);  /* stop when reaches 0 */
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    /* CLEANUP FUNCTION — React calls this when the effect re-runs or component unmounts */
    return () => clearInterval(intervalId);

  }, [secondsLeft > 0 ? 1 : 0]); /* only restart if we go from 0 to positive */

  const loadContest = async (contestId) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/contests/${contestId}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await res.json();
      setContest(data.contest);

      /* Calculate seconds until contest ends */
      const endTime = new Date(data.contest.endTime).getTime();
      const now     = Date.now();
      const secs    = Math.max(0, Math.floor((endTime - now) / 1000));
      setSecondsLeft(secs);

    } catch (err) {
      console.error('Failed to load contest', err);
    } finally {
      setLoading(false);
    }
  };

  /* Submit code to Judge0 via our backend */
  const handleSubmit = async () => {
    if (!code.trim() || !selectedProblem) return;

    setSubmitting(true);
    setVerdict(null);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          contestId: id,
          problemId: selectedProblem.id,
          code,
          language,
        }),
      });

      const data = await res.json();
      setVerdict(data.verdict);  /* "AC", "WA", "TLE", etc. */

    } catch (err) {
      setVerdict('ERROR');
    } finally {
      setSubmitting(false);
    }
  };

  /* ── HELPER: Format seconds into HH:MM:SS ── */
  const formatTime = (totalSeconds) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    /* padStart(2, '0') adds a leading zero: 5 → "05" */
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  };

  /* ── RENDER ── */
  if (loading) return <LoadingScreen />;
  if (!contest) return <div style={{ padding: '100px 24px', textAlign: 'center' }}>Contest not found.</div>;

  const isLive = secondsLeft > 0;

  return (
    <div className="page-with-nav" style={styles.page}>

      {/* ── CONTEST HEADER BAR ── */}
      <div style={styles.header}>
        <div className="container" style={styles.headerInner}>

          <div>
            {/* Breadcrumb */}
            <div style={styles.breadcrumb}>
              <Link href="/groups" style={styles.breadLink}>Groups</Link>
              {' / '}
              <Link href={`/groups/${contest.groupId}`} style={styles.breadLink}>
                {contest.groupName}
              </Link>
              {' / Contests'}
            </div>
            <h1 style={styles.contestTitle}>{contest.name}</h1>
          </div>

          {/* Countdown Timer */}
          <div style={styles.timerBox}>
            <div style={styles.timerLabel}>{isLive ? '⏱ Time Left' : '⏹ Ended'}</div>
            <div style={{
              ...styles.timerValue,
              color: secondsLeft < 300 ? '#e05252' : '#ffffff'  /* red in last 5 min */
            }}>
              {isLive ? formatTime(secondsLeft) : '00:00:00'}
            </div>
          </div>

        </div>
      </div>

      {/* ── TABS ── */}
      <div style={styles.tabBar}>
        <div className="container" style={styles.tabs}>
          {['problems', 'leaderboard'].map((tab) => (
            <button
              key={tab}
              style={{
                ...styles.tab,
                ...(activeTab === tab ? styles.tabActive : {})
              }}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'problems' ? '📝 Problems' : '🏆 Leaderboard'}
            </button>
          ))}
        </div>
      </div>

      {/* ── TAB CONTENT ── */}
      <div className="container" style={styles.body}>

        {/* PROBLEMS TAB */}
        {activeTab === 'problems' && (
          <div style={styles.splitLayout}>

            {/* LEFT: Problem list */}
            <div style={styles.problemList}>
              <h3 style={styles.panelTitle}>Problems</h3>
              {contest.problems.map((prob, index) => (
                <button
                  key={prob.id}
                  style={{
                    ...styles.probItem,
                    ...(selectedProblem?.id === prob.id ? styles.probItemActive : {})
                  }}
                  onClick={() => { setSelectedProblem(prob); setVerdict(null); }}
                >
                  {/* Problem letter: A, B, C... */}
                  <span style={styles.probLetter}>
                    {String.fromCharCode(65 + index)}  {/* 65 = ASCII for 'A' */}
                  </span>
                  <div style={styles.probInfo}>
                    <div style={styles.probName}>{prob.name}</div>
                    <div style={styles.probSource}>{prob.source}</div>
                  </div>
                  {/* Show AC checkmark if solved */}
                  {prob.solved && <span style={styles.solvedMark}>✓</span>}
                </button>
              ))}
            </div>

            {/* RIGHT: Submit panel */}
            <div style={styles.submitPanel}>
              {selectedProblem ? (
                <>
                  <div style={styles.panelTitle}>
                    Submit for: <strong>{selectedProblem.name}</strong>
                  </div>

                  {/* Link to problem on external site */}
                  <a
                    href={selectedProblem.url}
                    target="_blank"    /* opens in new tab */
                    rel="noopener noreferrer"  /* security best practice */
                    style={styles.extLink}
                  >
                    View problem on {selectedProblem.source} →
                  </a>

                  {/* Language selector */}
                  <div className="form-group" style={{ marginTop: '16px' }}>
                    <label>Language</label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                    >
                      <option value="cpp">C++ (g++)</option>
                      <option value="c">C (gcc)</option>
                    </select>
                  </div>

                  {/* Code editor (textarea — use Monaco for a real editor) */}
                  <div className="form-group">
                    <label>Your Code</label>
                    <textarea
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder={`// Write your ${language.toUpperCase()} solution here...\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}`}
                      rows={16}
                      style={styles.codeEditor}
                    />
                  </div>

                  {/* Verdict display */}
                  {verdict && (
                    <div style={{
                      ...styles.verdictBox,
                      borderColor: verdict === 'AC' ? '#4caf7d' : '#e05252',
                      background:  verdict === 'AC' ? '#e8f7f0' : '#fdf0f0',
                    }}>
                      <span className={`verdict verdict-${verdict}`}>{verdict}</span>
                      <span style={styles.verdictMsg}>
                        {verdict === 'AC'  && ' Accepted! Great work 🎉'}
                        {verdict === 'WA'  && ' Wrong Answer — check your logic'}
                        {verdict === 'TLE' && ' Time Limit Exceeded — optimize your solution'}
                        {verdict === 'RE'  && ' Runtime Error — check for crashes'}
                      </span>
                    </div>
                  )}

                  {/* Submit button */}
                  <button
                    style={styles.submitBtn}
                    onClick={handleSubmit}
                    disabled={submitting || !isLive}
                  >
                    {submitting ? 'Judging...' : (isLive ? 'Submit Code' : 'Contest Ended')}
                  </button>

                </>
              ) : (
                /* Prompt when no problem is selected */
                <div style={styles.noSelection}>
                  <p>← Select a problem from the list to submit your solution.</p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* LEADERBOARD TAB */}
        {activeTab === 'leaderboard' && (
          <LeaderboardPanel contestId={id} problems={contest?.problems || []} />
        )}

      </div>
    </div>
  );
}

/* ── LEADERBOARD PANEL ─────────────────────────────────────── */
function LeaderboardPanel({ contestId, problems }) {

  /* Fake leaderboard data — replace with real API call */
  const rows = [
    { rank: 1, name: 'Rafiq H.',    solved: 4, penalty: 120, solves: [true, true, true, false, true] },
    { rank: 2, name: 'Nadia K.',    solved: 3, penalty: 95,  solves: [true, true, false, true, false] },
    { rank: 3, name: 'Mehedi S.',   solved: 3, penalty: 140, solves: [true, false, true, false, true] },
    { rank: 4, name: 'Tasnuva R.',  solved: 2, penalty: 60,  solves: [true, true, false, false, false] },
    { rank: 5, name: 'Asif M.',     solved: 1, penalty: 30,  solves: [false, false, true, false, false] },
  ];

  const probLetters = problems.map((_, i) => String.fromCharCode(65 + i));

  return (
    <div style={styles.leaderboardWrap}>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Student</th>
              <th>Solved</th>
              <th>Penalty</th>
              {/* Problem column for each problem */}
              {probLetters.map((letter) => (
                <th key={letter} style={{ textAlign: 'center' }}>{letter}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.rank}>
                <td>
                  <span style={{
                    ...styles.rankBadge,
                    background: row.rank === 1 ? '#355872' : (row.rank <= 3 ? '#7AAACE' : '#f0f2f5'),
                    color:      row.rank <= 3  ? '#fff'    : '#4a5a68',
                  }}>
                    {row.rank}
                  </span>
                </td>
                <td style={{ fontWeight: 600 }}>{row.name}</td>
                <td style={{ color: '#355872', fontWeight: 700 }}>{row.solved}</td>
                <td style={{ color: '#9aabb8' }}>{row.penalty}</td>
                {row.solves.map((solved, i) => (
                  <td key={i} style={{ textAlign: 'center' }}>
                    {solved
                      ? <span style={styles.solveCell}>✓</span>
                      : <span style={styles.noSolveCell}>–</span>
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* Simple full-page loading screen */
function LoadingScreen() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <div>
        <div className="spinner" style={{ margin: '0 auto 12px' }} />
        <p style={{ color: '#6b7c8a', fontSize: '14px' }}>Loading contest...</p>
      </div>
    </div>
  );
}

/* ── STYLES ── */
const styles = {
  page: { paddingBottom: '60px' },

  /* Contest header bar */
  header: {
    background: '#355872',
    padding: '20px 0',
    marginBottom: '0',
  },
  headerInner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '24px',
  },
  breadcrumb: { fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginBottom: '6px' },
  breadLink:  { color: 'rgba(255,255,255,0.6)' },
  contestTitle: { fontSize: '22px', fontWeight: 700, color: '#ffffff' },

  /* Timer */
  timerBox: { textAlign: 'right', flexShrink: 0 },
  timerLabel: { fontSize: '11px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.08em' },
  timerValue: { fontSize: '28px', fontWeight: 700, fontFamily: "'Space Mono', monospace" },

  /* Tabs */
  tabBar: {
    background: '#ffffff',
    borderBottom: '1px solid #dde3e7',
    position: 'sticky',
    top: '64px',   /* stick just below navbar */
    zIndex: 100,
  },
  tabs: { display: 'flex', gap: '0' },
  tab: {
    padding: '14px 20px',
    border: 'none',
    background: 'none',
    fontSize: '14px',
    fontWeight: 500,
    color: '#6b7c8a',
    cursor: 'pointer',
    borderBottom: '2px solid transparent',
    fontFamily: "'DM Sans', sans-serif",
    transition: 'all 0.15s',
  },
  tabActive: {
    color: '#355872',
    borderBottomColor: '#355872',
    fontWeight: 700,
  },

  /* Page body */
  body: { paddingTop: '28px' },

  /* Split layout: problem list + submit panel */
  splitLayout: {
    display: 'grid',
    gridTemplateColumns: '280px 1fr',
    gap: '24px',
    alignItems: 'start',
  },

  panelTitle: { fontSize: '16px', fontWeight: 700, color: '#1a2a36', marginBottom: '14px' },

  /* Problem list */
  problemList: {
    background: '#ffffff',
    border: '1px solid #dde3e7',
    borderRadius: '14px',
    padding: '16px',
  },
  probItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    padding: '12px',
    border: '1px solid transparent',
    borderRadius: '10px',
    background: 'none',
    cursor: 'pointer',
    marginBottom: '4px',
    textAlign: 'left',
    transition: 'all 0.1s',
    fontFamily: "'DM Sans', sans-serif",
  },
  probItemActive: {
    background: 'rgba(53, 88, 114, 0.06)',
    border: '1px solid rgba(53, 88, 114, 0.2)',
  },
  probLetter: {
    width: '32px', height: '32px',
    background: '#355872',
    color: '#fff',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: '14px',
    flexShrink: 0,
  },
  probInfo: { flex: 1 },
  probName: { fontSize: '14px', fontWeight: 600, color: '#1a2a36' },
  probSource: { fontSize: '11px', color: '#9aabb8', marginTop: '2px' },
  solvedMark: { color: '#4caf7d', fontWeight: 700 },

  /* Submit panel */
  submitPanel: {
    background: '#ffffff',
    border: '1px solid #dde3e7',
    borderRadius: '14px',
    padding: '20px',
  },
  extLink: {
    display: 'inline-block',
    color: '#7AAACE',
    fontSize: '13px',
    fontWeight: 600,
    textDecoration: 'underline',
    marginBottom: '4px',
  },
  codeEditor: {
    fontFamily: "'Space Mono', monospace",
    fontSize: '13px',
    lineHeight: 1.6,
    resize: 'vertical',
  },
  verdictBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    borderRadius: '10px',
    border: '1.5px solid',
    marginBottom: '12px',
  },
  verdictMsg: { fontSize: '14px', color: '#4a5a68' },
  submitBtn: {
    width: '100%',
    background: '#355872',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    padding: '13px',
    fontSize: '15px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  noSelection: {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    height: '200px', color: '#9aabb8', fontSize: '14px',
  },

  /* Leaderboard */
  leaderboardWrap: { background: '#ffffff', border: '1px solid #dde3e7', borderRadius: '14px', overflow: 'hidden' },
  rankBadge: {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    width: '28px', height: '28px', borderRadius: '8px',
    fontSize: '13px', fontWeight: 700,
  },
  solveCell:   { color: '#4caf7d', fontWeight: 700, fontSize: '14px' },
  noSolveCell: { color: '#dde3e7', fontSize: '14px' },
};
