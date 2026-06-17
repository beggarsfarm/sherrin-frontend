import React, { useState, useEffect, useMemo } from "react";

const TEAMS = [
  { code: "ADE", name: "Adelaide Crows" }, { code: "BRL", name: "Brisbane Lions" },
  { code: "CAR", name: "Carlton" }, { code: "COL", name: "Collingwood" },
  { code: "ESS", name: "Essendon" }, { code: "FRE", name: "Fremantle" },
  { code: "GEE", name: "Geelong Cats" }, { code: "GCS", name: "Gold Coast Suns" },
  { code: "GWS", name: "GWS Giants" }, { code: "HAW", name: "Hawthorn" },
  { code: "MEL", name: "Melbourne" }, { code: "NTH", name: "North Melbourne" },
  { code: "POR", name: "Port Adelaide" }, { code: "RIC", name: "Richmond" },
  { code: "STK", name: "St Kilda" }, { code: "SYD", name: "Sydney Swans" },
  { code: "WCE", name: "West Coast Eagles" }, { code: "WBD", name: "Western Bulldogs" }
];

const SEED_USERS = [
  { id: "u1", name: "Macca", email: "macca@example.com", favTeam: "RIC", role: "user" },
  { id: "u2", name: "Bazza", email: "bazza@example.com", favTeam: "COL", role: "user" },
  { id: "u3", name: "Shazza", email: "shazza@example.com", favTeam: "GEE", role: "user" },
  { id: "u4", name: "Davo", email: "davo@example.com", favTeam: "WBD", role: "user" },
  { id: "u5", name: "Jonno", email: "jonno@example.com", favTeam: "BRL", role: "organiser" },
  { id: "u6", name: "Smithy", email: "smithy@example.com", favTeam: "MEL", role: "user" }
];

const SEED_FIXTURES = [
  { id: "r8g1", round: 8, home: "RIC", away: "CAR", venue: "MCG", start: "2026-05-08T19:50:00" },
  { id: "r8g2", round: 8, home: "GEE", away: "ESS", venue: "GMHBA Stadium", start: "2026-05-09T13:45:00" },
  { id: "r8g3", round: 8, home: "BRL", away: "COL", venue: "Gabba", start: "2026-05-09T16:35:00" },
  { id: "r8g4", round: 8, home: "ADE", away: "POR", venue: "Adelaide Oval", start: "2026-05-09T19:15:00" },
  { id: "r8g5", round: 8, home: "WBD", away: "MEL", venue: "Marvel Stadium", start: "2026-05-10T13:10:00" },
  { id: "r8g6", round: 8, home: "FRE", away: "WCE", venue: "Optus Stadium", start: "2026-05-10T16:10:00" },
  { id: "r8g7", round: 8, home: "SYD", away: "GWS", venue: "SCG", start: "2026-05-10T19:20:00" },
  { id: "r8g8", round: 8, home: "STK", away: "HAW", venue: "Marvel Stadium", start: "2026-05-11T13:20:00" },
  { id: "r8g9", round: 8, home: "GCS", away: "NTH", venue: "People First Stadium", start: "2026-05-11T16:10:00" }
];

const SEED_RESULTS = {
  r7g1: { winner: "GEE", homeScore: 102, awayScore: 78 },
  r7g2: { winner: "BRL", homeScore: 95, awayScore: 88 },
  r7g3: { winner: "COL", homeScore: 110, awayScore: 72 },
  r7g4: { winner: "SYD", homeScore: 88, awayScore: 84 },
  r7g5: { winner: "POR", homeScore: 91, awayScore: 80 },
  r7g6: { winner: "MEL", homeScore: 76, awayScore: 71 }
};

const SEED_PAST_FIXTURES = [
  { id: "r7g1", round: 7, home: "GEE", away: "RIC" },
  { id: "r7g2", round: 7, home: "BRL", away: "ESS" },
  { id: "r7g3", round: 7, home: "COL", away: "CAR" },
  { id: "r7g4", round: 7, home: "SYD", away: "STK" },
  { id: "r7g5", round: 7, home: "POR", away: "HAW" },
  { id: "r7g6", round: 7, home: "MEL", away: "WBD" }
];

const SEED_HISTORICAL_TIPS = {
  u1: { r7g1: "GEE", r7g2: "BRL", r7g3: "COL", r7g4: "SYD", r7g5: "POR", r7g6: "WBD" },
  u2: { r7g1: "GEE", r7g2: "BRL", r7g3: "COL", r7g4: "STK", r7g5: "POR", r7g6: "MEL" },
  u3: { r7g1: "GEE", r7g2: "ESS", r7g3: "COL", r7g4: "SYD", r7g5: "HAW", r7g6: "MEL" },
  u4: { r7g1: "RIC", r7g2: "BRL", r7g3: "CAR", r7g4: "SYD", r7g5: "POR", r7g6: "WBD" },
  u5: { r7g1: "GEE", r7g2: "BRL", r7g3: "COL", r7g4: "SYD", r7g5: "POR", r7g6: "MEL" },
  u6: { r7g1: "GEE", r7g2: "BRL", r7g3: "COL", r7g4: "STK", r7g5: "HAW", r7g6: "MEL" }
};

const SEED_COLEMAN = [
  { name: "Jeremy Cameron", team: "GEE", goals: 28, recent: [3, 4, 2, 5, 3] },
  { name: "Charlie Curnow", team: "CAR", goals: 26, recent: [2, 3, 4, 3, 2] },
  { name: "Joe Daniher", team: "BRL", goals: 24, recent: [4, 2, 3, 1, 4] },
  { name: "Tom Hawkins", team: "GEE", goals: 22, recent: [3, 3, 2, 2, 3] },
  { name: "Jesse Hogan", team: "GWS", goals: 21, recent: [2, 4, 1, 3, 2] },
  { name: "Taylor Walker", team: "ADE", goals: 20, recent: [3, 2, 3, 1, 2] },
  { name: "Ben King", team: "GCS", goals: 19, recent: [2, 1, 4, 3, 1] },
  { name: "Aaron Naughton", team: "WBD", goals: 18, recent: [1, 3, 2, 2, 3] }
];

const SEED_INJURIES = [
  { id: "i1", name: "Marcus Bontempelli", team: "WBD", position: "Midfielder", injury: "Hamstring", returnDate: "2026-05-22" },
  { id: "i2", name: "Christian Petracca", team: "MEL", position: "Midfielder", injury: "Knee", returnDate: "2026-05-15" },
  { id: "i3", name: "Max Gawn", team: "MEL", position: "Key Forward", injury: "Calf", returnDate: "2026-05-15" },
  { id: "i4", name: "Harris Andrews", team: "BRL", position: "Key Defender", injury: "Concussion", returnDate: "2026-05-09" },
  { id: "i5", name: "Patrick Cripps", team: "CAR", position: "Midfielder", injury: "Rib", returnDate: "2026-05-08" },
  { id: "i6", name: "Charlie Cameron", team: "BRL", position: "Key Forward", injury: "Quad", returnDate: "2026-05-09" }
];

const BROWNLOW_CANDIDATES = [
  "Marcus Bontempelli", "Christian Petracca", "Patrick Cripps", "Lachie Neale",
  "Nick Daicos", "Clayton Oliver", "Touk Miller", "Andrew Brayshaw",
  "Errol Gulden", "Caleb Serong", "Zak Butters", "Max Gawn"
];

const initialState = {
  users: SEED_USERS,
  fixtures: [...SEED_PAST_FIXTURES, ...SEED_FIXTURES],
  results: SEED_RESULTS,
  tips: SEED_HISTORICAL_TIPS,
  injuries: SEED_INJURIES,
  coleman: SEED_COLEMAN,
  brownlowPicks: {},
  emailLog: [],
  lastSync: new Date().toISOString(),
  currentUserId: "u1"
};

const C = {
  bg: "#f5f1e8", ink: "#1c1917", paper: "#ffffff", cream: "#ebe4d4",
  rule: "#d6d3d1", ruleSoft: "#e7e5e4", muted: "#78716c",
  red: "#881337", redSoft: "#fdf2f8", green: "#d1fae5", greenInk: "#065f46",
  pink: "#ffe4e6", pinkInk: "#9f1239", amber: "#fef3c7", amberInk: "#92400e"
};

const F = {
  serif: "'DM Serif Display', Georgia, serif",
  sans: "-apple-system, BlinkMacSystemFont, 'Inter', sans-serif",
  mono: "Menlo, Consolas, monospace"
};

function calculateScores(state) {
  const totals = {};
  const byRound = {};
  state.users.forEach(u => { totals[u.id] = 0; });
  state.fixtures.forEach(fx => {
    const result = state.results[fx.id];
    if (!result) return;
    if (!byRound[fx.round]) byRound[fx.round] = {};
    state.users.forEach(u => {
      if (byRound[fx.round][u.id] === undefined) byRound[fx.round][u.id] = 0;
      const tip = state.tips[u.id] && state.tips[u.id][fx.id];
      if (tip && tip === result.winner) {
        totals[u.id] += 1;
        byRound[fx.round][u.id] += 1;
      }
    });
  });
  return { totals, byRound };
}

function overallLeaderboard(state) {
  const { totals } = calculateScores(state);
  return state.users.map(u => ({ ...u, points: totals[u.id] || 0 })).sort((a, b) => b.points - a.points);
}

const teamName = (code) => { const t = TEAMS.find(t => t.code === code); return t ? t.name : code; };

function Pill({ tone, children }) {
  const tones = {
    default: { bg: "#e7e5e4", fg: "#44403c" },
    win: { bg: C.green, fg: C.greenInk },
    loss: { bg: C.pink, fg: C.pinkInk },
    live: { bg: C.amber, fg: C.amberInk }
  };
  const t = tones[tone || "default"];
  return <span style={{ display: "inline-block", padding: "2px 8px", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", background: t.bg, color: t.fg, borderRadius: 2 }}>{children}</span>;
}

function SectionTitle({ kicker, title, sub }) {
  return (
    <div style={{ borderBottom: `2px solid ${C.ink}`, paddingBottom: 16, marginBottom: 24 }}>
      {kicker && <div style={{ fontFamily: F.mono, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: C.red, marginBottom: 4 }}>{kicker}</div>}
      <h2 style={{ fontFamily: F.serif, fontSize: 36, color: C.ink, lineHeight: 1, margin: 0 }}>{title}</h2>
      {sub && <p style={{ fontSize: 14, color: C.muted, fontStyle: "italic", marginTop: 8 }}>{sub}</p>}
    </div>
  );
}

export default function App() {
  const [state, setState] = useState(initialState);
  const [activePanel, setActivePanel] = useState("tipping");
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  const currentUser = state.users.find(u => u.id === state.currentUserId) || state.users[0];
  const isOrganiser = currentUser && currentUser.role === "organiser";
  const updateState = (mutator) => setState(prev => typeof mutator === "function" ? mutator(prev) : mutator);

  const panels = [
    { id: "tipping", label: "Tipping" },
    { id: "brownlow", label: "Brownlow" },
    { id: "coleman", label: "Coleman" },
    { id: "injuries", label: "Injuries" },
    { id: "admin", label: "Tipsters" }
  ];
  if (isOrganiser) panels.push({ id: "organiser", label: "Organiser" });

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.ink, fontFamily: F.sans }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;600;700&display=swap" />

      <header style={{ background: C.ink, color: "#fafaf9", borderBottom: `4px solid ${C.red}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <div style={{ fontFamily: F.serif, fontSize: 32, lineHeight: 1 }}>The Sherrin</div>
            <div style={{ fontFamily: F.mono, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#fda4af", marginLeft: 12 }}>Footy Tipping · 2026</div>
          </div>
          <select value={currentUser.id} onChange={(e) => updateState(s => ({ ...s, currentUserId: e.target.value }))}
                  style={{ background: "#292524", border: "1px solid #44403c", color: "#fafaf9", padding: "6px 10px", fontSize: 11, fontFamily: F.mono, textTransform: "uppercase", letterSpacing: "0.1em", borderRadius: 2 }}>
            {state.users.map(u => <option key={u.id} value={u.id}>{u.name}{u.role === "organiser" ? " ★" : ""}</option>)}
          </select>
        </div>
      </header>

      <nav style={{ background: C.cream, borderBottom: `1px solid ${C.rule}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", overflowX: "auto", padding: "0 8px" }}>
          {panels.map(p => (
            <button key={p.id} onClick={() => setActivePanel(p.id)}
                    style={{
                      padding: "12px 20px", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em",
                      whiteSpace: "nowrap", border: "none", borderBottom: `2px solid ${activePanel === p.id ? C.red : "transparent"}`,
                      color: activePanel === p.id ? C.red : C.muted, background: activePanel === p.id ? "#fafaf9" : "transparent", cursor: "pointer"
                    }}>{p.label}</button>
          ))}
        </div>
      </nav>

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
        {activePanel === "tipping" && <TippingPanel state={state} updateState={updateState} currentUser={currentUser} now={now} />}
        {activePanel === "brownlow" && <BrownlowPanel state={state} updateState={updateState} currentUser={currentUser} />}
        {activePanel === "coleman" && <ColemanPanel state={state} />}
        {activePanel === "injuries" && <InjuriesPanel state={state} updateState={updateState} />}
        {activePanel === "admin" && <AdminPanel state={state} updateState={updateState} />}
        {activePanel === "organiser" && isOrganiser && <OrganiserPanel state={state} updateState={updateState} currentUser={currentUser} />}
      </main>
    </div>
  );
}

function TippingPanel({ state, updateState, currentUser, now }) {
  const [round, setRound] = useState(8);
  const fixtures = state.fixtures.filter(f => f.round === round);
  const userTips = state.tips[currentUser.id] || {};
  const setTip = (fixtureId, teamCode) => updateState(s => ({ ...s, tips: { ...s.tips, [currentUser.id]: { ...(s.tips[currentUser.id] || {}), [fixtureId]: teamCode } } }));
  const tippedCount = fixtures.filter(f => userTips[f.id]).length;
  const overall = overallLeaderboard(state);

  return (
    <div>
      <SectionTitle kicker={`Round ${round} · ${currentUser.name}`} title="This Week's Tips" sub={`${tippedCount} of ${fixtures.length} fixtures tipped.`} />
      <div style={{ display: "flex", gap: 8, marginBottom: 24, alignItems: "center" }}>
        <span style={{ fontSize: 11, fontFamily: F.mono, textTransform: "uppercase", letterSpacing: "0.1em", color: C.muted }}>Round:</span>
        {[7, 8].map(r => (
          <button key={r} onClick={() => setRound(r)}
                  style={{ padding: "6px 12px", background: r === round ? C.ink : C.paper, color: r === round ? "#fafaf9" : C.ink, border: `1px solid ${r === round ? C.ink : C.rule}`, fontSize: 11, fontWeight: 700, textTransform: "uppercase", cursor: "pointer", borderRadius: 2 }}>R{r}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 32 }}>
        <div>{fixtures.map(fx => <FixtureCard key={fx.id} fixture={fx} tip={userTips[fx.id]} result={state.results[fx.id]} injuries={state.injuries} now={now} onTip={(t) => setTip(fx.id, t)} />)}</div>
        <aside>
          <div style={{ background: C.paper, border: `1px solid ${C.rule}`, borderRadius: 2 }}>
            <div style={{ padding: 16, borderBottom: `2px solid ${C.ink}` }}>
              <div style={{ fontFamily: F.mono, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: C.red }}>Season</div>
              <div style={{ fontFamily: F.serif, fontSize: 18, marginTop: 4 }}>Overall Standings</div>
            </div>
            {overall.map((e, idx) => (
              <div key={e.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", borderBottom: `1px solid ${C.ruleSoft}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 24, textAlign: "center", fontFamily: F.mono, fontSize: 12, fontWeight: 700, color: idx === 0 ? C.red : "#a8a29e" }}>{idx + 1}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{e.name}</div>
                    <div style={{ fontSize: 10, color: C.muted, fontFamily: F.mono, textTransform: "uppercase" }}>{teamName(e.favTeam)}</div>
                  </div>
                </div>
                <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 16 }}>{e.points}<span style={{ fontSize: 10, color: C.muted, marginLeft: 4 }}>pts</span></div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

function FixtureCard({ fixture, tip, result, injuries, now, onTip }) {
  const [showInj, setShowInj] = useState(false);
  const matchTime = new Date(fixture.start);
  const isLocked = now >= matchTime;
  const allInj = injuries.filter(i => i.team === fixture.home || i.team === fixture.away);
  const fmtTime = matchTime.toLocaleString("en-AU", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

  return (
    <div style={{ background: C.paper, border: `1px solid ${C.rule}`, borderRadius: 2, marginBottom: 12 }}>
      <div style={{ padding: "10px 16px", background: "#fafaf9", borderBottom: `1px solid ${C.ruleSoft}`, fontSize: 11, fontFamily: F.mono, textTransform: "uppercase", letterSpacing: "0.1em", display: "flex", justifyContent: "space-between", alignItems: "center", color: C.muted }}>
        <span>{fmtTime} · {fixture.venue}</span>
        <div style={{ display: "flex", gap: 8, alignItems: "center", position: "relative" }}>
          {result && <Pill>Final</Pill>}
          {isLocked && !result && <Pill tone="live">Locked</Pill>}
          <button onClick={() => setShowInj(!showInj)} style={{ padding: "4px 8px", fontSize: 10, fontWeight: 700, textTransform: "uppercase", background: C.paper, border: `1px solid ${C.rule}`, cursor: "pointer", borderRadius: 2 }}>Injuries ▾</button>
          {showInj && (
            <div style={{ position: "absolute", right: 0, top: "100%", marginTop: 4, zIndex: 10, width: 280, background: C.paper, border: `2px solid ${C.ink}`, borderRadius: 2, boxShadow: "0 8px 16px rgba(0,0,0,0.15)" }}>
              <div style={{ padding: "8px 12px", background: C.ink, color: "#fafaf9", fontSize: 11, fontWeight: 700, display: "flex", justifyContent: "space-between" }}>KEY ABSENCES <span style={{ cursor: "pointer" }} onClick={() => setShowInj(false)}>×</span></div>
              <div style={{ maxHeight: 240, overflowY: "auto" }}>
                {allInj.length === 0 ? <div style={{ padding: 12, fontSize: 12, color: C.muted, fontStyle: "italic" }}>No reported absences.</div> :
                  allInj.map(i => <div key={i.id} style={{ padding: 10, borderBottom: `1px solid ${C.ruleSoft}`, fontSize: 12 }}><div style={{ fontWeight: 700 }}>{i.name}</div><div style={{ color: C.muted, fontSize: 11 }}>{i.team} · {i.position} · {i.injury}</div></div>)}
              </div>
            </div>
          )}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        {[fixture.home, fixture.away].map((teamCode, idx) => {
          const isPicked = tip === teamCode;
          const isWinner = result && result.winner === teamCode;
          const isCorrect = result && tip === teamCode && isWinner;
          const isWrong = result && tip === teamCode && !isWinner;
          let bg = C.paper;
          if (isPicked && !result) bg = C.ink;
          else if (isCorrect) bg = "#ecfdf5";
          else if (isWrong) bg = "#fff1f2";
          else if (isWinner) bg = "#f5f5f4";
          const fg = (isPicked && !result) ? "#fafaf9" : C.ink;
          const disabled = isLocked && !isPicked && !result;
          return (
            <button key={teamCode} disabled={isLocked && !result} onClick={() => onTip(teamCode)}
                    style={{ padding: "20px 16px", textAlign: "left", background: bg, color: fg, border: "none", borderRight: idx === 0 ? `1px solid ${C.ruleSoft}` : "none", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, fontFamily: "inherit" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 10, fontFamily: F.mono, letterSpacing: "0.1em", opacity: 0.6 }}>{idx === 0 ? "HOME" : "AWAY"}</div>
                  <div style={{ fontFamily: F.serif, fontSize: 20, marginTop: 2 }}>{teamName(teamCode)}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  {result && <div style={{ fontFamily: F.mono, fontSize: 28, fontWeight: 700, opacity: isWinner ? 1 : 0.5 }}>{idx === 0 ? result.homeScore : result.awayScore}</div>}
                  {isPicked && !result && <span style={{ fontSize: 18 }}>✓</span>}
                  {isCorrect && <Pill tone="win">+1</Pill>}
                  {isWrong && <Pill tone="loss">0</Pill>}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function BrownlowPanel({ state, updateState, currentUser }) {
  const userPick = state.brownlowPicks[currentUser.id] || { winner: "", top3: ["", "", ""] };
  const [winner, setWinner] = useState(userPick.winner);
  const [top3, setTop3] = useState(userPick.top3);
  useEffect(() => { setWinner(userPick.winner); setTop3(userPick.top3); }, [currentUser.id]);
  const save = () => updateState(s => ({ ...s, brownlowPicks: { ...s.brownlowPicks, [currentUser.id]: { winner, top3 } } }));

  return (
    <div>
      <SectionTitle kicker="Charlie · 2026" title="Brownlow Predictions" sub="Tip the medallist for a 10-point bonus at season's end." />
      <div style={{ background: C.paper, border: `1px solid ${C.rule}`, padding: 24, borderRadius: 2, maxWidth: 700 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 8 }}>Your Brownlow Medallist</div>
        <select value={winner} onChange={(e) => setWinner(e.target.value)}
                style={{ width: "100%", padding: "12px 16px", border: `2px solid ${C.rule}`, fontSize: 18, fontFamily: F.serif, background: "#fafaf9", marginBottom: 20 }}>
          <option value="">— select a player —</option>
          {BROWNLOW_CANDIDATES.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 12 }}>Predicted Top 3 (optional)</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
          {[0, 1, 2].map(i => (
            <select key={i} value={top3[i]} onChange={(e) => { const next = [...top3]; next[i] = e.target.value; setTop3(next); }}
                    style={{ padding: "8px 12px", border: `1px solid ${C.rule}`, fontSize: 14 }}>
              <option value="">{["1st", "2nd", "3rd"][i]}</option>
              {BROWNLOW_CANDIDATES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          ))}
        </div>
        <button onClick={save} style={{ padding: "10px 24px", background: C.ink, color: "#fafaf9", border: "none", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", cursor: "pointer" }}>Lock In Picks</button>
      </div>
    </div>
  );
}

function ColemanPanel({ state }) {
  const sorted = [...state.coleman].sort((a, b) => b.goals - a.goals);
  return (
    <div>
      <SectionTitle kicker="The Goalsneaks" title="Coleman Medal Race" sub="Leading goalkickers. Form bars show last five matches." />
      <div style={{ background: C.paper, border: `1px solid ${C.rule}` }}>
        {sorted.map((p, idx) => (
          <div key={p.name} style={{ display: "grid", gridTemplateColumns: "40px 1fr 80px 80px 200px", padding: "14px 16px", borderBottom: `1px solid ${C.ruleSoft}`, alignItems: "center" }}>
            <div style={{ fontFamily: F.mono, fontWeight: 700, color: idx === 0 ? C.red : "#a8a29e" }}>{String(idx + 1).padStart(2, "0")}</div>
            <div style={{ fontFamily: F.serif, fontSize: 18 }}>{p.name}</div>
            <div style={{ fontSize: 12, fontFamily: F.mono, textTransform: "uppercase", color: C.muted }}>{p.team}</div>
            <div style={{ fontFamily: F.mono, fontSize: 22, fontWeight: 700 }}>{p.goals}</div>
            <div style={{ display: "flex", gap: 4 }}>
              {p.recent.map((g, i) => (
                <div key={i} style={{ flex: 1, height: 32, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.mono, fontSize: 12, fontWeight: 700, background: g >= 4 ? C.red : g >= 2 ? "#d6d3d1" : "#f5f5f4", color: g >= 4 ? "#fff" : g >= 2 ? C.ink : C.muted, borderRadius: 2 }}>{g}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InjuriesPanel({ state, updateState }) {
  return (
    <div>
      <SectionTitle kicker="Medical Room" title="Injury List" sub="Players currently unavailable." />
      <div style={{ background: C.paper, border: `1px solid ${C.rule}` }}>
        {state.injuries.map(inj => (
          <div key={inj.id} style={{ display: "grid", gridTemplateColumns: "2fr 80px 1fr 2fr 1fr", padding: "12px 16px", borderBottom: `1px solid ${C.ruleSoft}`, alignItems: "center" }}>
            <div style={{ fontFamily: F.serif, fontSize: 16 }}>{inj.name}</div>
            <div style={{ fontSize: 12, fontFamily: F.mono, textTransform: "uppercase", color: C.muted }}>{inj.team}</div>
            <div><Pill>{inj.position}</Pill></div>
            <div style={{ fontSize: 14 }}>{inj.injury}</div>
            <div style={{ fontSize: 13, fontFamily: F.mono }}>{inj.returnDate ? new Date(inj.returnDate).toLocaleDateString("en-AU", { day: "numeric", month: "short" }) : "—"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminPanel({ state }) {
  const overall = overallLeaderboard(state);
  const positionFor = (uid) => overall.findIndex(o => o.id === uid) + 1;

  return (
    <div>
      <SectionTitle kicker="System" title="Tipsters & Overview" sub="Profiles and season standings." />
      {state.users.map(u => (
        <div key={u.id} style={{ background: C.paper, border: `1px solid ${C.rule}`, padding: 20, marginBottom: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 16, alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: F.serif, fontSize: 24 }}>{u.name}{u.role === "organiser" && " ★"}</div>
              <div style={{ fontSize: 11, color: C.muted, fontFamily: F.mono }}>{u.email}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, fontFamily: F.mono, textTransform: "uppercase", color: C.muted }}>Favourite</div>
              <div style={{ fontSize: 14 }}>{teamName(u.favTeam)}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, fontFamily: F.mono, textTransform: "uppercase", color: C.muted }}>Points</div>
              <div style={{ fontFamily: F.mono, fontSize: 18, fontWeight: 700 }}>{(overall.find(o => o.id === u.id) || {}).points || 0}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 10, fontFamily: F.mono, textTransform: "uppercase", color: C.muted }}>Position</div>
              <div style={{ fontFamily: F.serif, fontSize: 32, color: positionFor(u.id) === 1 ? C.red : C.ink }}>#{positionFor(u.id)}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function OrganiserPanel({ state, updateState, currentUser }) {
  const [recipients, setRecipients] = useState([]);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [feedback, setFeedback] = useState(null);

  const send = () => {
    if (recipients.length === 0 || !subject.trim() || !body.trim()) {
      setFeedback("Fill in all fields and pick recipients."); return;
    }
    const recipientEmails = state.users.filter(u => recipients.includes(u.id)).map(u => u.email);
    const logEntry = { id: `e${Date.now()}`, timestamp: new Date().toISOString(), recipients: recipientEmails, subject, body };
    updateState(s => ({ ...s, emailLog: [logEntry, ...s.emailLog] }));
    setFeedback(`Sent to ${recipientEmails.length} recipient(s).`);
    setSubject(""); setBody(""); setRecipients([]);
  };

  return (
    <div>
      <SectionTitle kicker={`Organiser · ${currentUser.name}`} title="Private Control Hub" sub="Send emails to the group." />
      <div style={{ background: C.red, color: "#ffe4e6", padding: "8px 16px", marginBottom: 24, fontSize: 11, fontFamily: F.mono, textTransform: "uppercase", letterSpacing: "0.1em" }}>🔒 Restricted Panel</div>
      <div style={{ background: C.paper, border: `1px solid ${C.rule}`, padding: 20, maxWidth: 700 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 12 }}>Recipients</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 20 }}>
          {state.users.map(u => (
            <label key={u.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", border: `1px solid ${recipients.includes(u.id) ? C.ink : C.ruleSoft}`, cursor: "pointer", fontSize: 13 }}>
              <input type="checkbox" checked={recipients.includes(u.id)} onChange={() => setRecipients(r => r.includes(u.id) ? r.filter(x => x !== u.id) : [...r, u.id])} />
              {u.name}
            </label>
          ))}
        </div>
        <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" style={{ width: "100%", padding: "8px 12px", border: `1px solid ${C.rule}`, fontSize: 16, fontFamily: F.serif, marginBottom: 12, boxSizing: "border-box" }} />
        <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={6} placeholder="Body" style={{ width: "100%", padding: "8px 12px", border: `1px solid ${C.rule}`, fontSize: 14, marginBottom: 12, boxSizing: "border-box", fontFamily: "inherit" }} />
        {feedback && <div style={{ padding: 12, marginBottom: 12, background: C.green, color: C.greenInk, fontSize: 14 }}>{feedback}</div>}
        <button onClick={send} style={{ padding: "10px 24px", background: C.ink, color: "#fafaf9", border: "none", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", cursor: "pointer" }}>✉ Send</button>
      </div>
    </div>
  );
}