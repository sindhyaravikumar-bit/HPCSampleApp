import { useState, useEffect, useRef, useCallback } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const T = {
  blue: "#1d4ed8", blueL: "#eff6ff", blueT: "#bfdbfe",
  green: "#15803d", greenL: "#f0fdf4", greenT: "#bbf7d0",
  amber: "#b45309", amberL: "#fffbeb", amberT: "#fde68a",
  red: "#b91c1c", redL: "#fef2f2", redT: "#fecaca",
  purple: "#6d28d9", purpleL: "#f5f3ff",
  ink: "#1c1917", ink2: "#57534e", ink3: "#a8a29e",
  surf: "#ffffff", surf2: "#f7f6f3", surf3: "#eeece8",
  border: "rgba(0,0,0,0.08)", border2: "rgba(0,0,0,0.14)",
};

// ─── CURRICULUM DATA ──────────────────────────────────────────────────────────
const ACTIVITIES = [
  {
    id: "a1", emoji: "🌱", chapter: "Ch 7", topic: "Getting to Know Plants",
    title: "Root Detectives", evs: "Abdul in the Garden (deap119)",
    cg: "SCCG1", approach: "Experiment-based", duration: "45 min",
    description: "Students uproot grass and marigold plants, sketch root systems, classify as taproot/fibrous, and explain why the neem tree stayed firm in wind — connecting directly to the EVS story of Abdul's garden.",
    q: [
      "Q1 (Awareness): Which root goes deeper — grass or marigold? What does that tell you about how the plant gets water?",
      "Q2 (Sensitivity): Why did the neem tree stay firm in the storm when the thin stick fell?",
      "Q3 (Creativity): Design a root system for a plant that lives in a sandy desert. Draw and explain."
    ],
    cwsn: "Pair with supportive peer. Provide pre-drawn root diagrams for labelling. Allow verbal responses instead of written.",
    rubric: {
      Awareness: ["Cannot name root types. No connection between roots and stability. Cannot classify specimens.", "Names taproot/fibrous with support. Partially explains anchoring function. Classification mostly correct.", "Clearly names and sketches both root types. Independently explains anchoring and water absorption. Classifies all specimens accurately."],
      Sensitivity: ["Works alone, no collaboration. No care for plants during uprooting. Does not record observations.", "Works with group when prompted. Handles plants with some care. Records partial observations.", "Active group participant. Handles plants carefully. Shares specimens. Records complete, neat observations."],
      Creativity: ['Only draws what is shown. No "what if" questions. No original ideas.', 'Adds some labels. Partially imagines a desert scenario when prompted. Limited creative extension.', 'Independently designs a hypothetical root system. Asks "what if" unprompted. Proposes own experiment to test a hypothesis.'],
    }
  },
  {
    id: "a2", emoji: "🧪", chapter: "Ch 2", topic: "Components of Food",
    title: "Nutrient Detectives", evs: "Class Party (deap120) + Spices (deap125)",
    cg: "SCCG2", approach: "Lab Testing", duration: "50 min",
    description: "Students test common foods (rice, potato, groundnut, milk) for starch (iodine), protein (biuret), and fat (paper test) — connecting to the food they ate at the class party in their EVS book.",
    q: [
      "Q1 (Awareness): Which foods tested positive for starch? Why do you think our body needs starch?",
      "Q2 (Sensitivity): If someone eats only rice every day, what might happen to their health over time?",
      "Q3 (Creativity): Redesign the class party menu so it contains all 5 nutrients. Draw and explain your choices."
    ],
    cwsn: "Provide pre-labelled test tubes. Allow verbal descriptions instead of written observations. Use larger print result charts.",
    rubric: {
      Awareness: ["Cannot name nutrients. Does not know iodine test. Confuses test results.", "Names 2–3 nutrients. Conducts iodine test with guidance. Partially explains nutrient functions.", "Names all 5 major nutrients. Conducts all 3 tests independently. Explains deficiency with real examples."],
      Sensitivity: ["No connection to real-life food choices. No concern for food safety. Tests carelessly.", "Begins to connect testing to healthy eating. Handles reagents with some care.", "Deeply connects experiment to food choices for health. Handles all materials safely and meticulously."],
      Creativity: ["Only tests given foods. No imagination for alternate tests or creative presentation.", "Suggests one additional food to test. Thinks of a simple chart. Some initiative.", "Designs extended experiment with local festival foods. Creates original nutrient map. Proposes food-swap for healthier party."],
    }
  },
  {
    id: "a3", emoji: "💧", chapter: "Ch 14", topic: "Water",
    title: "Water Purification Challenge", evs: "What to Drink? (deap118)",
    cg: "SCCG3", approach: "Design Challenge", duration: "60 min",
    description: "Students design a simple water filter using sand, gravel, cotton and activated charcoal, test turbidity before/after, and present results — building on the question Suguna faced in the EVS story.",
    q: [
      "Q1 (Awareness): What materials did you use in your filter and why did each layer help?",
      "Q2 (Sensitivity): Think about communities where people walk 2 km to get clean water. How does your filter help them?",
      "Q3 (Creativity): If you could only use 3 materials found in your village to build a filter, what would they be and why?"
    ],
    cwsn: "Use pre-assembled filter frame. Allow observation checklist instead of open writing. Pair with a peer for pouring.",
    rubric: {
      Awareness: ["Cannot name water sources. Does not understand filtration. Cannot explain turbidity.", "Names 2–3 water sources. Understands basic filtration. Describes turbidity change but not why.", "Names and classifies water sources. Explains multi-stage filtration. Measures turbidity. Connects to Suguna's problem."],
      Sensitivity: ["No concern for water scarcity. Treats as play. No community connection.", "Shows some concern for water quality. Acknowledges water challenges. Handles materials with care.", "Empathises with communities without safe water. Discusses ethical responsibility. Proposes community action."],
      Creativity: ["Uses only provided materials. Cannot modify filter design. No improvement ideas.", "Suggests one modification. Partially innovates when prompted.", "Independently redesigns filter for better performance. Proposes locally available materials. Tests multiple designs."],
    }
  },
  {
    id: "a4", emoji: "🦁", chapter: "Ch 9", topic: "Living Organisms & Surroundings",
    title: "Habitat Mapping", evs: "A Day with Nandu (deap103) + Birds (deap116)",
    cg: "SCCG4", approach: "Art-integrated", duration: "40 min",
    description: "Students classify animals by habitat, map adaptations, create a habitat poster — building on the story of Nandu the elephant and the bird feet activity from their EVS book.",
    q: [
      "Q1 (Awareness): Name two adaptations of the elephant that help it survive in a forest. Explain each.",
      "Q2 (Sensitivity): Nandu was sad in the zoo. What does that tell us about what animals need to thrive?",
      "Q3 (Creativity): Design an imaginary animal that can live in both water and extreme desert. Draw all its adaptations and explain them."
    ],
    cwsn: "Provide pre-cut animal pictures for sorting instead of drawing. Use a simplified 2-habitat chart. Allow oral explanation.",
    rubric: {
      Awareness: ["Cannot classify habitats. Cannot link features to habitat. No adaptation knowledge.", "Names 3 habitats. Classifies most animals. Gives 1–2 adaptation examples with prompting.", "Classifies all habitats. Independently explains multiple adaptations. Draws accurate habitat poster with labelled adaptations."],
      Sensitivity: ["No empathy for wild animals. Does not consider conservation. Abstract topic only.", "Shows care for animal welfare. Mentions habitat destruction. Some conservation connection.", "Deep empathy for animals. Discusses habitat loss consequences. Advocates for conservation. Connects to Amrita's trees story (deap104)."],
      Creativity: ["Copies habitat features from textbook. No original design.", "Creates partially original habitat poster. Can imagine one adaptation change.", "Designs original imaginary animal with adaptations for extreme habitat. Creates detailed poster with food chain and climate shown."],
    }
  },
  {
    id: "a5", emoji: "🌊", chapter: "Ch 16", topic: "Garbage In, Garbage Out",
    title: "River's Story — Pollution Audit", evs: "A River's Tale (deap113)",
    cg: "SCCG5", approach: "Community-based", duration: "45 min",
    description: "Students analyse pollution sources from the river story, create a cause-effect chain, propose solutions, and design a 3-step waste reduction plan for their school.",
    q: [
      "Q1 (Awareness): List 3 pollution sources from the river story. For each, explain the cause-effect chain.",
      "Q2 (Sensitivity): The people in the village depend on the river for drinking water. How does factory discharge affect their daily life?",
      "Q3 (Creativity): Design a 3-step waste reduction plan for your school with specific roles, timelines, and how you would measure success."
    ],
    cwsn: "Provide pre-made cause-effect cards for sorting. Allow oral plan presentation instead of written. Pair with a peer scribe.",
    rubric: {
      Awareness: ["Cannot name pollution sources. Does not understand cause-effect. Cannot identify biodegradable/non-biodegradable.", "Names 2–3 sources. Partially traces cause-effect. Distinguishes waste types with guidance.", "Names all major sources. Creates accurate cause-effect chain. Classifies all waste independently. Proposes specific solutions per source."],
      Sensitivity: ["No concern for environmental health. No community connection. Treats as abstract problem.", "Shows concern for river health. Acknowledges communities affected. Some connection to personal habits.", "Deep concern for ecosystem. Connects river pollution to community health from the story. Personally commits to waste reduction."],
      Creativity: ['Cannot think beyond "stop littering." No design thinking for waste management.', "Proposes 1–2 practical solutions. Creates a basic waste reduction plan.", "Designs 3-step school waste plan with specific roles, timelines, and measurable targets. Creates visual river health report card."],
    }
  }
];

const STUDENTS = [
  { id: "s1", name: "Yatharth Singh", initials: "YS", color: "#ede9fe", tc: "#6d28d9" },
  { id: "s2", name: "Priya Sharma", initials: "PS", color: "#dbeafe", tc: "#1d4ed8" },
  { id: "s3", name: "Rohan Gupta", initials: "RG", color: "#fee2e2", tc: "#b91c1c" },
  { id: "s4", name: "Meera Iyer", initials: "MI", color: "#d1fae5", tc: "#15803d" },
  { id: "s5", name: "Karan Mehta", initials: "KM", color: "#fef3c7", tc: "#b45309" },
  { id: "s6", name: "Ananya Tiwari", initials: "AT", color: "#fce7f3", tc: "#be185d" },
];

const SELF_STMTS = {
  A: ["I learnt something new about plants today.", "I paid attention to every step of the experiment.", "I understood what the activity was asking me to do.", "I followed all the instructions carefully.", "I was fully involved in the activity.", "I found a meaning and purpose in this activity."],
  S: ["I understood and shared my feelings about the activity.", "I motivated myself and my partner when things got hard.", "I noticed how my partner was feeling.", "I asked my teacher for help when I needed it.", "I contributed to my group's success.", "I helped others in some way during the activity."],
  C: ["I was curious and wanted to explore and learn more.", "I thought of 'outside the box' ideas during the activity.", "I thought of new ways to do or improve the activity.", "I expressed my creativity while doing the activity.", "I came up with an innovative idea.", "I took a calculated risk to try something new."]
};

const PEER_STMTS = {
  A: ["My peer learnt something new.", "My peer was attentive to every detail.", "My peer understood the activity well.", "My peer followed the instructions.", "My peer was fully focused throughout.", "My peer found this activity meaningful."],
  S: ["My peer expressed emotions well.", "My peer stayed motivated throughout.", "My peer understood my feelings well.", "My peer contributed to our group's success.", "My peer helped others in some way.", "My peer asked for help when needed."],
  C: ["My peer was curious and eager to explore.", "My peer thought of creative solutions.", "My peer tried new ways to do the activity.", "My peer showed creativity in their work.", "My peer came up with innovative ideas.", "My peer took a risk to try something new."]
};

const lvlKey = n => n <= 2 ? "B" : n <= 4 ? "P" : "A";
const lvlLabel = k => ({ B: "Beginner", P: "Proficient", A: "Advanced" }[k]);
const lvlNum = k => ({ B: 1, P: 2, A: 3 }[k]);

// ─── INITIAL APP STATE ────────────────────────────────────────────────────────
function makeInitialState() {
  const submissions = {};
  STUDENTS.forEach(st => {
    ACTIVITIES.forEach(act => {
      const selfA = [true, true, true, false, true, false];
      const selfS = [true, true, true, true, false, false];
      const selfC = [true, false, false, true, false, false];
      const peerA = [true, true, true, true, false, false];
      const peerS = [true, true, false, true, false, false];
      const peerC = [true, false, false, false, false, false];
      const selfAc = selfA.filter(Boolean).length;
      const selfSc = selfS.filter(Boolean).length;
      const selfCc = selfC.filter(Boolean).length;
      const peerAc = peerA.filter(Boolean).length;
      const peerSc = peerS.filter(Boolean).length;
      const peerCc = peerC.filter(Boolean).length;
      const gridA = lvlKey(Math.round((selfAc + peerAc) / 2));
      const gridS = lvlKey(Math.round((selfSc + peerSc) / 2));
      const gridC = lvlKey(Math.round((selfCc + peerCc) / 2));
      const key = `${st.id}-${act.id}`;
      const actIdx = ACTIVITIES.indexOf(act);
      const studentIdx = STUDENTS.indexOf(st);
      const aOffset = (studentIdx + actIdx) % 2;
      submissions[key] = {
        selfChecks: { A: selfA, S: selfS, C: selfC },
        peerChecks: { A: peerA, S: peerS, C: peerC },
        reflection: "By doing this activity, I learnt that plants have two main types of roots — taproot and fibrous roots. I found it interesting that the grass roots were actually longer than their visible part above ground. That's why the neem tree didn't fall! I need to practice drawing root diagrams more neatly. I need help understanding how roots absorb water from the soil.",
        peerNeeds: "Drawing diagrams more carefully and labelling clearly.",
        peerHelp: "Thinking of what-if questions and new ideas about the topic.",
        selfSubmitted: actIdx < 3,
        peerSubmitted: actIdx < 3,
        aiLevels: { A: gridA, S: gridS, C: aOffset === 0 ? gridC : "B" },
        teacherLevels: actIdx < 2 ? { A: gridA, S: gridS, C: actIdx === 0 ? "B" : gridC } : null,
        teacherObs: actIdx < 2 ? "Student demonstrated solid understanding of the activity concepts. Shows strength in Awareness and Sensitivity. Creativity needs more development through open-ended challenges." : "",
        teacherFinalized: actIdx < 2,
        feelings: { proud: "yes", apply: "yes", more: "yes" }
      };
    });
  });
  return {
    mode: "teacher",
    teacherTab: "dashboard",
    studentTab: "home",
    activeActivityId: "a1",
    selectedStudentId: "s1",
    submissions,
    assignedActivities: ["a1", "a2"],
    aiGenerating: false,
    toast: null,
    exportReady: false,
  };
}

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
const Pill = ({ label, color = T.blue, bg }) => (
  <span style={{ display: "inline-flex", alignItems: "center", padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 600, background: bg || color + "18", color, letterSpacing: "0.04em" }}>{label}</span>
);

const LvlBadge = ({ lvl, size = 11 }) => {
  const cfg = { B: { bg: T.redL, c: T.red, label: "Beginner" }, P: { bg: T.amberL, c: T.amber, label: "Proficient" }, A: { bg: T.greenL, c: T.green, label: "Advanced" }, "?": { bg: T.surf3, c: T.ink3, label: "—" } };
  const { bg, c, label } = cfg[lvl] || cfg["?"];
  return <span style={{ display: "inline-flex", padding: "2px 8px", borderRadius: 20, fontSize: size, fontWeight: 700, background: bg, color: c }}>{label}</span>;
};

const ProgBar = ({ pct, color = T.blue, label, right }) => (
  <div style={{ marginBottom: 8 }}>
    {(label || right) && <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: T.ink2, marginBottom: 3 }}><span>{label}</span><span style={{ fontWeight: 600 }}>{right}</span></div>}
    <div style={{ height: 5, background: T.surf3, borderRadius: 3, overflow: "hidden" }}>
      <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 3, transition: "width 0.5s" }} />
    </div>
  </div>
);

const Card = ({ children, style = {} }) => (
  <div style={{ background: T.surf, border: `1px solid ${T.border}`, borderRadius: 12, padding: "16px 18px", marginBottom: 12, ...style }}>{children}</div>
);

const CardTitle = ({ children, icon }) => (
  <div style={{ fontSize: 13, fontWeight: 600, color: T.ink, marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
    {icon && <span style={{ fontSize: 15 }}>{icon}</span>}{children}
  </div>
);

const AIBox = ({ variant = "green", title, children }) => {
  const cfg = { green: { bg: T.greenL, border: T.greenT, c: "#065f46" }, amber: { bg: T.amberL, border: T.amberT, c: T.amber }, blue: { bg: T.blueL, border: T.blueT, c: "#1e40af" } };
  const { bg, border, c } = cfg[variant];
  return (
    <div style={{ background: bg, border: `1px solid ${border}`, borderRadius: 8, padding: "10px 12px", margin: "8px 0" }}>
      <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: c, marginBottom: 4 }}>🤖 {title}</div>
      <div style={{ fontSize: 12, color: c, lineHeight: 1.55 }}>{children}</div>
    </div>
  );
};

const Toast = ({ msg, onDone }) => {
  useEffect(() => { const t = setTimeout(onDone, 3000); return () => clearTimeout(t); }, []);
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, background: T.ink, color: "#fff", padding: "12px 18px", borderRadius: 10, fontSize: 13, fontWeight: 500, zIndex: 999, maxWidth: 340, boxShadow: "0 8px 24px rgba(0,0,0,0.18)" }}>
      {msg}
    </div>
  );
};

// ─── PROGRESS WHEEL CANVAS ─────────────────────────────────────────────────────
const ProgressWheel = ({ A, S, C, size = 180 }) => {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const cx = size / 2, cy = size / 2, r = size * 0.38;
    ctx.clearRect(0, 0, size, size);
    [[r * 0.33, "#fef2f2", "#fecaca"], [r * 0.66, "#fffbeb", "#fde68a"], [r, "#f0fdf4", "#bbf7d0"]].forEach(([rr, fill, stroke]) => {
      ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 2 * Math.PI);
      ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke();
    });
    [["B", r * 0.33, T.red], ["P", r * 0.66, T.amber], ["A", r, T.green]].forEach(([t, pr, col]) => {
      ctx.font = "bold 8px sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = col; ctx.fillText(t, cx, cy - pr + 4);
    });
    const lvlToNum = k => ({ B: 1, P: 2, A: 3 }[k] || 1);
    const scores = [{ v: lvlToNum(A), c: T.blue, a: -Math.PI / 2 }, { v: lvlToNum(S), c: T.green, a: -Math.PI / 2 + (2 * Math.PI / 3) }, { v: lvlToNum(C), c: T.amber, a: -Math.PI / 2 + (4 * Math.PI / 3) }];
    scores.forEach(s => { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * Math.cos(s.a), cy + r * Math.sin(s.a)); ctx.strokeStyle = "#e5e7eb"; ctx.lineWidth = 1; ctx.stroke(); });
    const gp = (v, a) => [cx + (v / 3) * r * Math.cos(a), cy + (v / 3) * r * Math.sin(a)];
    ctx.beginPath();
    scores.forEach((s, i) => { const [x, y] = gp(s.v, s.a); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.closePath(); ctx.fillStyle = "rgba(29,78,216,0.12)"; ctx.fill(); ctx.strokeStyle = T.blue; ctx.lineWidth = 2; ctx.stroke();
    scores.forEach(s => { const [x, y] = gp(s.v, s.a); ctx.beginPath(); ctx.arc(x, y, 5, 0, 2 * Math.PI); ctx.fillStyle = s.c; ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke(); });
    const labs = ["Awareness", "Sensitivity", "Creativity"];
    scores.forEach((s, i) => { const lr = r + 18; const lx = cx + lr * Math.cos(s.a); const ly = cy + lr * Math.sin(s.a); ctx.font = "bold 9px sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = s.c; ctx.fillText(labs[i], lx, ly + 3); });
  }, [A, S, C, size]);
  return <canvas ref={ref} width={size} height={size} style={{ display: "block" }} />;
};

// ─── PROGRESS GRID ────────────────────────────────────────────────────────────
const ProgressGrid = ({ checks, onChange, readOnly = false, prefix = "" }) => {
  const cfg = { A: { label: "Awareness", color: T.blue, bg: T.blueL }, S: { label: "Sensitivity", color: T.green, bg: T.greenL }, C: { label: "Creativity", color: T.amber, bg: T.amberL } };
  const stmts = prefix === "peer" ? PEER_STMTS : SELF_STMTS;
  return (
    <div>
      {["A", "S", "C"].map(ab => {
        const count = (checks[ab] || []).filter(Boolean).length;
        const { label, color, bg } = cfg[ab];
        return (
          <div key={ab} style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 7 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: color, flexShrink: 0 }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: T.ink }}>{label}</span>
              <span style={{ fontSize: 11, fontWeight: 600, padding: "1px 8px", borderRadius: 12, background: bg, color, marginLeft: 4 }}>{count}/6 → <LvlBadge lvl={lvlKey(count)} size={10} /></span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 5 }}>
              {stmts[ab].map((stmt, i) => {
                const on = checks[ab]?.[i];
                return (
                  <div key={i} onClick={() => !readOnly && onChange(ab, i)} style={{ border: `1.5px solid ${on ? color : T.border2}`, borderRadius: 8, padding: "7px 8px", cursor: readOnly ? "default" : "pointer", fontSize: 11, color: on ? color : T.ink2, background: on ? bg : T.surf, lineHeight: 1.4, transition: "all 0.12s", userSelect: "none" }}>
                    {on && <span style={{ fontWeight: 700 }}>✓ </span>}{stmt}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ─── TEACHER PANELS ───────────────────────────────────────────────────────────
const TeacherDashboard = ({ state, dispatch }) => {
  const { submissions, assignedActivities } = state;
  const pending = STUDENTS.reduce((acc, st) => {
    ACTIVITIES.filter(a => assignedActivities.includes(a.id)).forEach(act => {
      const key = `${st.id}-${act.id}`;
      const sub = submissions[key];
      if (sub?.selfSubmitted && !sub?.teacherFinalized) acc++;
    });
    return acc;
  }, 0);

  const classAvg = (ab) => {
    const vals = [];
    STUDENTS.forEach(st => {
      ACTIVITIES.filter(a => assignedActivities.includes(a.id)).forEach(act => {
        const key = `${st.id}-${act.id}`;
        const sub = submissions[key];
        if (sub?.teacherLevels?.[ab]) vals.push(lvlNum(sub.teacherLevels[ab]));
      });
    });
    return vals.length ? (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : "—";
  };

  return (
    <div>
      <div style={{ fontSize: 20, fontWeight: 700, color: T.ink, marginBottom: 3 }}>Good morning, Ms. Priya Iyer 👋</div>
      <div style={{ fontSize: 13, color: T.ink2, marginBottom: 20 }}>Grade 6-B · Science · {pending} submissions awaiting review</div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        {[["Students", "32", "28 active today"], ["Activities assigned", assignedActivities.length + "/5", "Term 1"], ["Pending review", pending, "Submissions"], ["AI alerts", "3", "Need attention"]].map(([l, v, s], i) => (
          <div key={i} style={{ background: T.surf2, borderRadius: 10, padding: "12px 14px" }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: T.ink3, marginBottom: 4 }}>{l}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: i === 2 ? T.amber : i === 3 ? T.red : T.ink }}>{v}</div>
            <div style={{ fontSize: 11, color: T.ink2, marginTop: 2 }}>{s}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div>
          <Card>
            <CardTitle icon="📌">Today's actions</CardTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", background: T.amberL, borderRadius: 8, cursor: "pointer" }} onClick={() => dispatch({ type: "SET_TEACHER_TAB", tab: "scoring" })}>
                <span>⚡</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: T.amber }}>{pending} students awaiting AI score review</div>
                  <div style={{ fontSize: 11, color: T.amber }}>Root Detectives · Activity 1</div>
                </div>
                <span style={{ fontSize: 11, color: T.amber }}>Review →</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", background: T.redL, borderRadius: 8 }}>
                <span>🚨</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: T.red }}>Rohan G — Creativity Beginner (3 activities)</div>
                  <div style={{ fontSize: 11, color: T.red }}>Intervention recommended</div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardTitle icon="📚">Active activity — Root Detectives</CardTitle>
            <div style={{ fontSize: 11, color: T.ink2, marginBottom: 10 }}>Ch 7: Getting to Know Plants · Based on "Abdul in the Garden" (Looking Around, Class IV)</div>
            {[["Student submissions", 24, 32, T.blue], ["Peer feedback", 18, 32, T.green], ["Teacher reviewed", 12, 32, T.amber]].map(([l, v, t, c]) => (
              <ProgBar key={l} label={l} pct={(v / t) * 100} color={c} right={`${v}/${t}`} />
            ))}
          </Card>
        </div>
        <div>
          <Card>
            <CardTitle icon="🤖">AI insights — Class 6-B</CardTitle>
            <AIBox variant="amber" title="Pattern alert">8 students show Creativity at Beginner across 3+ activities. Schedule a Design Challenge with open-ended framing next week.</AIBox>
            <AIBox variant="green" title="Positive trend">Class Sensitivity rose from 3.1 → 4.2 after peer rotation (Act 4→5). Continue rotating assignments every activity.</AIBox>
            <AIBox variant="blue" title="Curriculum note">Students who engaged with "River's Tale" (Ch 16) scored 0.8 levels higher in Sensitivity — the EVS bridge approach is effective.</AIBox>
          </Card>
          <Card>
            <CardTitle icon="📈">Class performance</CardTitle>
            {[["Scientific Awareness", classAvg("A"), T.blue], ["Scientific Sensitivity", classAvg("S"), T.green], ["Scientific Creativity", classAvg("C"), T.amber]].map(([l, v, c]) => (
              <ProgBar key={l} label={l} pct={v === "—" ? 0 : (parseFloat(v) / 3) * 100} color={c} right={`${v}/3.0 avg`} />
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};

const TeacherCreateActivity = ({ state, dispatch }) => {
  const [sel, setSel] = useState("a1");
  const act = ACTIVITIES.find(a => a.id === sel);
  const assigned = state.assignedActivities.includes(sel);

  const assign = () => {
    if (!assigned) dispatch({ type: "ASSIGN_ACTIVITY", id: sel });
    dispatch({ type: "TOAST", msg: `✅ "${act.title}" assigned to Grade 6-B! Students can now see it in their dashboard.` });
  };

  return (
    <div>
      <div style={{ fontSize: 20, fontWeight: 700, color: T.ink, marginBottom: 3 }}>Create activity</div>
      <div style={{ fontSize: 13, color: T.ink2, marginBottom: 20 }}>AI fills the rubric and assessment questions automatically once you select subject + curricular goal + approach.</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 14 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: T.ink3, marginBottom: 8 }}>Activity bank — Grade 6 Science</div>
          {ACTIVITIES.map(a => (
            <div key={a.id} onClick={() => setSel(a.id)} style={{ border: `1.5px solid ${sel === a.id ? T.blue : T.border}`, borderRadius: 10, padding: "11px 13px", cursor: "pointer", marginBottom: 8, background: sel === a.id ? T.blueL : T.surf, transition: "all 0.12s" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: T.surf2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{a.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: T.ink }}>{a.title}</div>
                  <div style={{ fontSize: 11, color: T.ink2, marginTop: 2 }}>{a.chapter}: {a.topic} · EVS: {a.evs.split("(")[0].trim()}</div>
                  <div style={{ marginTop: 5, display: "flex", gap: 5 }}>
                    <Pill label={a.cg} color={T.blue} />
                    {state.assignedActivities.includes(a.id) ? <Pill label="Assigned" color={T.green} /> : <Pill label="Ready to assign" color={T.ink3} />}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <Card>
            <CardTitle icon="⚙️">Configure: {act.title}</CardTitle>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
              <div>
                <label style={{ fontSize: 11, fontWeight: 600, color: T.ink2, display: "block", marginBottom: 3 }}>Curricular goal</label>
                <select style={{ width: "100%", padding: "6px 8px", border: `1px solid ${T.border2}`, borderRadius: 6, fontSize: 12, color: T.ink }}>
                  <option>{act.cg} — {act.topic}</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 600, color: T.ink2, display: "block", marginBottom: 3 }}>Approach</label>
                <select style={{ width: "100%", padding: "6px 8px", border: `1px solid ${T.border2}`, borderRadius: 6, fontSize: 12, color: T.ink }}>
                  <option>{act.approach}</option>
                </select>
              </div>
            </div>
            <div style={{ marginBottom: 10 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: T.ink2, display: "block", marginBottom: 3 }}>Activity description</label>
              <textarea style={{ width: "100%", padding: "7px 9px", border: `1px solid ${T.border2}`, borderRadius: 6, fontSize: 12, color: T.ink, resize: "vertical", minHeight: 72, lineHeight: 1.5 }} defaultValue={act.description} />
            </div>
            <AIBox variant="green" title="AI-generated assessment questions">
              {act.q.map((q, i) => <div key={i} style={{ marginBottom: i < act.q.length - 1 ? 4 : 0 }}>{q}</div>)}
            </AIBox>
            <div style={{ marginBottom: 10 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: T.ink2, display: "block", marginBottom: 3 }}>CWSN adaptation</label>
              <textarea style={{ width: "100%", padding: "7px 9px", border: `1px solid ${T.blueT}`, borderRadius: 6, fontSize: 12, color: T.ink, background: T.blueL, resize: "none", minHeight: 50, lineHeight: 1.5 }} defaultValue={act.cwsn} />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={assign} style={{ flex: 1, padding: "9px 14px", background: assigned ? T.green : T.blue, color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                {assigned ? "✓ Assigned to Class 6-B" : `Assign "${act.title}" to Class 6-B`}
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const TeacherClassView = ({ state, dispatch }) => {
  const { submissions, selectedStudentId, assignedActivities } = state;
  const [selActId, setSelActId] = useState("a1");
  const st = STUDENTS.find(s => s.id === selectedStudentId);
  const act = ACTIVITIES.find(a => a.id === selActId);
  const key = `${selectedStudentId}-${selActId}`;
  const sub = submissions[key] || {};

  return (
    <div>
      <div style={{ fontSize: 20, fontWeight: 700, color: T.ink, marginBottom: 3 }}>Class view — Grade 6-B</div>
      <div style={{ fontSize: 13, color: T.ink2, marginBottom: 20 }}>Click any student · dots = Awareness / Sensitivity / Creativity per activity</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 14 }}>
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 7, marginBottom: 12 }}>
            {STUDENTS.map(s => {
              const acts = ACTIVITIES.filter(a => assignedActivities.includes(a.id));
              const dots = acts.map(a => {
                const sub2 = submissions[`${s.id}-${a.id}`];
                const lvl = sub2?.teacherLevels?.A || sub2?.aiLevels?.A || "?";
                return lvl;
              });
              const lvlColors = { A: T.green, P: T.amber, B: T.red, "?": T.ink3 };
              return (
                <div key={s.id} onClick={() => dispatch({ type: "SET_SELECTED_STUDENT", id: s.id })} style={{ border: `1.5px solid ${selectedStudentId === s.id ? T.blue : T.border}`, borderRadius: 10, padding: "10px", background: selectedStudentId === s.id ? T.blueL : T.surf, cursor: "pointer", transition: "all 0.12s" }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: s.color, color: s.tc, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, margin: "0 auto 6px" }}>{s.initials}</div>
                  <div style={{ fontSize: 11, fontWeight: 500, color: T.ink, textAlign: "center", marginBottom: 5 }}>{s.name.split(" ")[0]}</div>
                  <div style={{ display: "flex", gap: 3, justifyContent: "center" }}>
                    {dots.map((d, i) => <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: lvlColors[d] || T.ink3 }} />)}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ fontSize: 11, fontWeight: 600, color: T.ink2, marginBottom: 6 }}>Select activity</div>
          {ACTIVITIES.filter(a => assignedActivities.includes(a.id)).map(a => (
            <div key={a.id} onClick={() => setSelActId(a.id)} style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 10px", border: `1.5px solid ${selActId === a.id ? T.blue : T.border}`, borderRadius: 8, cursor: "pointer", marginBottom: 6, background: selActId === a.id ? T.blueL : T.surf }}>
              <span style={{ fontSize: 16 }}>{a.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: T.ink }}>{a.title}</div>
                <div style={{ fontSize: 10, color: T.ink3 }}>{a.chapter} · {a.cg}</div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <Card>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: st?.color, color: st?.tc, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>{st?.initials}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: T.ink }}>{st?.name}</div>
                <div style={{ fontSize: 11, color: T.ink3 }}>{act?.title} · {act?.chapter}</div>
              </div>
            </div>

            {sub.selfSubmitted ? (
              <>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: T.ink3, marginBottom: 7 }}>Composite scores</div>
                {["A", "S", "C"].map(ab => {
                  const lbl = { A: "Scientific Awareness", S: "Scientific Sensitivity", C: "Scientific Creativity" }[ab];
                  const aiLvl = sub.aiLevels?.[ab] || "?";
                  const tLvl = sub.teacherLevels?.[ab];
                  const shown = tLvl || aiLvl;
                  const bgMap = { A: T.greenL, P: T.amberL, B: T.redL };
                  return (
                    <div key={ab} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 10px", background: bgMap[shown] || T.surf2, borderRadius: 8, marginBottom: 6 }}>
                      <span style={{ fontSize: 12, color: T.ink }}>{lbl}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {!tLvl && <span style={{ fontSize: 10, color: T.ink3 }}>AI: </span>}
                        <LvlBadge lvl={shown} size={11} />
                        {tLvl && <span style={{ fontSize: 10, color: T.ink3 }}>✓ Teacher</span>}
                      </div>
                    </div>
                  );
                })}
                {sub.reflection && (
                  <div style={{ marginTop: 10 }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: T.ink2, marginBottom: 4 }}>Student reflection preview</div>
                    <div style={{ fontSize: 12, color: T.ink2, lineHeight: 1.6, background: T.surf2, padding: "10px 12px", borderRadius: 8, fontStyle: "italic" }}>"{sub.reflection.slice(0, 180)}..."</div>
                  </div>
                )}
                {!sub.teacherFinalized && (
                  <button onClick={() => dispatch({ type: "SET_TEACHER_TAB", tab: "scoring" })} style={{ width: "100%", marginTop: 10, padding: "9px", background: T.blue, color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                    Review & finalize in AI Scoring →
                  </button>
                )}
                {sub.teacherFinalized && (
                  <AIBox variant="green" title="Finalized">Teacher has reviewed and approved scores for this activity.</AIBox>
                )}
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "24px 0", color: T.ink3, fontSize: 13 }}>⏳ Student has not submitted yet for this activity.</div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

const TeacherAIScoring = ({ state, dispatch }) => {
  const { submissions, aiGenerating } = state;

  const pending = [];
  STUDENTS.forEach(st => {
    ACTIVITIES.filter(a => state.assignedActivities.includes(a.id)).forEach(act => {
      const key = `${st.id}-${act.id}`;
      const sub = submissions[key];
      if (sub?.selfSubmitted && sub?.peerSubmitted && !sub?.teacherFinalized) {
        pending.push({ st, act, key, sub });
      }
    });
  });

  const approve = (key) => {
    const sub = submissions[key];
    dispatch({ type: "FINALIZE_SCORES", key, levels: sub.aiLevels, obs: sub.teacherObs || "Student demonstrated solid understanding during this activity. Shows strength in Awareness and Sensitivity. Creative thinking can be further developed through open-ended challenges." });
    dispatch({ type: "TOAST", msg: "✅ Scores saved. Progress Wheel updated on student's dashboard." });
  };

  const override = (key, ab, val) => {
    dispatch({ type: "OVERRIDE_LEVEL", key, ab, val });
  };

  return (
    <div>
      <div style={{ fontSize: 20, fontWeight: 700, color: T.ink, marginBottom: 3 }}>AI scoring engine</div>
      <div style={{ fontSize: 13, color: T.ink2, marginBottom: 16 }}>{pending.length} students pending review</div>

      <Card>
        <CardTitle icon="📐">Scoring pipeline</CardTitle>
        <div style={{ display: "flex", alignItems: "center", gap: 4, overflowX: "auto", padding: "4px 0", marginBottom: 10 }}>
          {[["1", "Student grid", "Count checked stmts 0–6"], ["2", "Peer grid", "Count peer stmts 0–6"], ["3", "Grid avg", "avg(self,peer) → B/P/A"], ["4", "NLP rubric", "AI reads reflection text"], ["5", "Composite", "40%+30%+30%"], ["6", "Teacher", "Override. Final authority."]].map(([n, t, d], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
              <div style={{ background: i === 5 ? T.greenL : T.surf2, border: `1px solid ${i === 5 ? T.greenT : T.border}`, borderRadius: 8, padding: "8px 10px", textAlign: "center", minWidth: 82 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: i === 5 ? T.green : T.blue }}>{n}</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: T.ink, margin: "2px 0" }}>{t}</div>
                <div style={{ fontSize: 10, color: T.ink3, lineHeight: 1.3 }}>{d}</div>
              </div>
              {i < 5 && <span style={{ color: T.ink3, fontSize: 14 }}>→</span>}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, color: T.ink2, background: T.surf2, padding: "8px 10px", borderRadius: 8 }}>
          Scoring key: 0–2 stmts = Beginner · 3–4 = Proficient · 5–6 = Advanced &nbsp;|&nbsp; Weights: student grid ×0.4 · peer grid ×0.3 · AI NLP ×0.3
        </div>
      </Card>

      {pending.length === 0 && <div style={{ textAlign: "center", padding: "32px", color: T.ink3 }}>✅ All submitted activities have been reviewed.</div>}

      {pending.map(({ st, act, key, sub }) => (
        <Card key={key}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: st.color, color: st.tc, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{st.initials}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: T.ink }}>{st.name}</div>
                <div style={{ fontSize: 11, color: T.ink3 }}>{act.title} · {act.chapter}</div>
              </div>
            </div>
            <Pill label="Awaiting review" color={T.amber} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 12 }}>
            {["A", "S", "C"].map(ab => {
              const lbl = { A: "Awareness", S: "Sensitivity", C: "Creativity" }[ab];
              const selfCnt = (sub.selfChecks?.[ab] || []).filter(Boolean).length;
              const peerCnt = (sub.peerChecks?.[ab] || []).filter(Boolean).length;
              const aiLvl = sub.aiLevels?.[ab] || lvlKey(Math.round((selfCnt + peerCnt) / 2));
              return (
                <div key={ab} style={{ background: T.surf2, borderRadius: 10, padding: "10px", textAlign: "center" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: T.ink3, marginBottom: 5 }}>{lbl}</div>
                  <LvlBadge lvl={aiLvl} size={12} />
                  <div style={{ fontSize: 10, color: T.ink3, margin: "4px 0" }}>Self {selfCnt}/6 · Peer {peerCnt}/6</div>
                  <select onChange={e => override(key, ab, e.target.value)} style={{ width: "100%", fontSize: 11, padding: "4px 6px", border: `1px solid ${T.border2}`, borderRadius: 6, color: T.ink }} defaultValue="">
                    <option value="">{aiLvl === "A" ? "Advanced" : aiLvl === "P" ? "Proficient" : "Beginner"} (AI)</option>
                    <option value="B">Beginner</option>
                    <option value="P">Proficient</option>
                    <option value="A">Advanced</option>
                  </select>
                </div>
              );
            })}
          </div>

          {sub.reflection && (
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.ink2, marginBottom: 4 }}>Student reflection (AI-analysed)</div>
              <div style={{ fontSize: 12, color: T.ink2, background: T.surf2, padding: "10px 12px", borderRadius: 8, fontStyle: "italic", lineHeight: 1.6 }}>"{sub.reflection}"</div>
            </div>
          )}

          <div style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: T.ink2, marginBottom: 4 }}>AI-drafted teacher observation — edit before saving</div>
            <textarea onChange={e => dispatch({ type: "UPDATE_OBS", key, obs: e.target.value })} defaultValue="Student demonstrated solid understanding during this activity. Shows strength in Awareness and Sensitivity. Creative thinking can be further developed through open-ended challenges." style={{ width: "100%", padding: "8px 10px", border: `1px solid ${T.greenT}`, borderRadius: 8, fontSize: 12, color: "#065f46", background: T.greenL, minHeight: 72, lineHeight: 1.5, resize: "vertical" }} />
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => approve(key)} style={{ flex: 1, padding: "9px", background: T.green, color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>✓ Approve & Save</button>
            <button style={{ padding: "9px 14px", background: T.surf, border: `1px solid ${T.border2}`, borderRadius: 8, fontSize: 13, cursor: "pointer" }}>Add note</button>
          </div>
        </Card>
      ))}
    </div>
  );
};

const TeacherRubrics = () => {
  const [sel, setSel] = useState("a1");
  const act = ACTIVITIES.find(a => a.id === sel);
  return (
    <div>
      <div style={{ fontSize: 20, fontWeight: 700, color: T.ink, marginBottom: 3 }}>Rubric library</div>
      <div style={{ fontSize: 13, color: T.ink2, marginBottom: 16 }}>5 activities · Grade 6 Science · NCERT EVS "Looking Around" → NCF-SE Grade 6 competencies</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {ACTIVITIES.map(a => (
          <button key={a.id} onClick={() => setSel(a.id)} style={{ padding: "5px 12px", borderRadius: 20, fontSize: 12, fontWeight: 500, cursor: "pointer", border: `1.5px solid ${sel === a.id ? T.blue : T.border2}`, background: sel === a.id ? T.blueL : T.surf, color: sel === a.id ? T.blue : T.ink2, transition: "all 0.12s" }}>
            {a.emoji} {a.chapter}: {a.topic.split(" ").slice(0, 3).join(" ")}
          </button>
        ))}
      </div>
      <AIBox variant="blue" title={`EVS source bridge — ${act.title}`}>{act.evs} → Grade 6 {act.chapter}: {act.topic} · CG: {act.cg}</AIBox>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr>
              {["Ability", "Beginner (0–2)", "Proficient (3–4)", "Advanced (5–6)"].map((h, i) => (
                <th key={i} style={{ padding: "8px 10px", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", borderBottom: `2px solid ${T.border2}`, textAlign: "left", color: [T.ink2, T.red, T.amber, T.green][i] }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {["Awareness", "Sensitivity", "Creativity"].map((ab, ri) => (
              <tr key={ab} style={{ background: ri % 2 === 0 ? T.surf : T.surf2 }}>
                <td style={{ padding: "10px 10px", fontWeight: 600, color: T.ink, whiteSpace: "nowrap", verticalAlign: "top" }}>Scientific<br />{ab}</td>
                {(act.rubric[ab] || []).map((cell, ci) => (
                  <td key={ci} style={{ padding: "10px 10px", color: T.ink2, lineHeight: 1.5, verticalAlign: "top", borderLeft: `1px solid ${T.border}` }}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const TeacherPartC = ({ state, dispatch }) => {
  const [selSt, setSelSt] = useState("s1");
  const [narratives, setNarratives] = useState({});
  const [generating, setGenerating] = useState(false);
  const st = STUDENTS.find(s => s.id === selSt);
  const { submissions, assignedActivities } = state;

  const getScores = (stId) => {
    const scores = {};
    ACTIVITIES.filter(a => assignedActivities.includes(a.id)).forEach(act => {
      const key = `${stId}-${act.id}`;
      const sub = submissions[key];
      if (sub?.teacherLevels || sub?.aiLevels) {
        scores[act.id] = sub.teacherLevels || sub.aiLevels;
      }
    });
    return scores;
  };

  const avgLvl = (stId, ab) => {
    const nums = [];
    ACTIVITIES.filter(a => assignedActivities.includes(a.id)).forEach(act => {
      const key = `${stId}-${act.id}`;
      const sub = submissions[key];
      const lvl = sub?.teacherLevels?.[ab] || sub?.aiLevels?.[ab];
      if (lvl) nums.push(lvlNum(lvl));
    });
    if (!nums.length) return "?";
    const avg = nums.reduce((a, b) => a + b, 0) / nums.length;
    return avg >= 2.5 ? "A" : avg >= 1.5 ? "P" : "B";
  };

  const generateNarrative = async (stId) => {
    setGenerating(true);
    const scores = getScores(stId);
    const name = STUDENTS.find(s => s.id === stId)?.name;
    const aLvl = avgLvl(stId, "A"), sLvl = avgLvl(stId, "S"), cLvl = avgLvl(stId, "C");
    const actList = ACTIVITIES.filter(a => assignedActivities.includes(a.id)).map(a => a.title).join(", ");

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are a PARAKH HPC Part C narrative generator for Grade 6 Science. Write a 3–4 sentence annual summary for the following student.

Student: ${name}
Activities completed: ${actList}
Average Scientific Awareness: ${lvlLabel(aLvl)}
Average Scientific Sensitivity: ${lvlLabel(sLvl)}
Average Scientific Creativity: ${lvlLabel(cLvl)}

Write in the third person. Reference specific activity topics (plants/roots, food/nutrients, water purification, habitats, river pollution). Use HPC language: Beginner/Proficient/Advanced. Do not use marks or percentages. End with one specific actionable recommendation for the next term.`
          }]
        })
      });
      const data = await res.json();
      const text = data.content?.[0]?.text || "Unable to generate narrative.";
      setNarratives(prev => ({ ...prev, [stId]: text }));
    } catch (e) {
      setNarratives(prev => ({ ...prev, [stId]: "Error connecting to AI. Please try again." }));
    }
    setGenerating(false);
  };

  const handleExport = () => {
    dispatch({ type: "TOAST", msg: "📄 Generating PARAKH-format HPC PDF... Preparing download." });
    setTimeout(() => {
      dispatch({ type: "SET_EXPORT_READY" });
      dispatch({ type: "TOAST", msg: "✅ HPC PDF ready! Click 'Download PDF' to save." });
    }, 2000);
  };

  return (
    <div>
      <div style={{ fontSize: 20, fontWeight: 700, color: T.ink, marginBottom: 3 }}>Part C — Annual summary</div>
      <div style={{ fontSize: 13, color: T.ink2, marginBottom: 16 }}>Year-end aggregation · AI-drafted narratives · Export PARAKH-format PDF</div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {STUDENTS.map(s => (
          <div key={s.id} onClick={() => setSelSt(s.id)} style={{ display: "flex", alignItems: "center", gap: 7, padding: "6px 12px", border: `1.5px solid ${selSt === s.id ? T.blue : T.border}`, borderRadius: 20, cursor: "pointer", background: selSt === s.id ? T.blueL : T.surf }}>
            <div style={{ width: 22, height: 22, borderRadius: "50%", background: s.color, color: s.tc, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700 }}>{s.initials}</div>
            <span style={{ fontSize: 12, fontWeight: 500, color: selSt === s.id ? T.blue : T.ink }}>{s.name}</span>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 14 }}>
        <div>
          <Card>
            <CardTitle icon="📊">Performance across activities</CardTitle>
            {["A", "S", "C"].map(ab => {
              const lbl = { A: "Scientific Awareness", S: "Scientific Sensitivity", C: "Scientific Creativity" }[ab];
              const avg = avgLvl(selSt, ab);
              return (
                <div key={ab} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 10px", background: T.surf2, borderRadius: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: T.ink }}>{lbl}</span>
                  <LvlBadge lvl={avg} />
                </div>
              );
            })}
          </Card>

          <Card>
            <CardTitle icon="🔢">Activity-level breakdown</CardTitle>
            <div style={{ fontSize: 11, color: T.ink3, marginBottom: 8 }}>A = Awareness · S = Sensitivity · C = Creativity</div>
            {ACTIVITIES.filter(a => state.assignedActivities.includes(a.id)).map(act => {
              const key = `${selSt}-${act.id}`;
              const sub = submissions[key];
              const lvls = sub?.teacherLevels || sub?.aiLevels;
              return (
                <div key={act.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: `1px solid ${T.border}` }}>
                  <span style={{ fontSize: 14 }}>{act.emoji}</span>
                  <span style={{ fontSize: 11, color: T.ink2, flex: 1 }}>{act.title}</span>
                  <div style={{ display: "flex", gap: 3 }}>
                    {lvls ? ["A", "S", "C"].map(ab => <LvlBadge key={ab} lvl={lvls[ab]} size={10} />) : <span style={{ fontSize: 11, color: T.ink3 }}>Pending</span>}
                  </div>
                </div>
              );
            })}
          </Card>
        </div>

        <div>
          <Card>
            <CardTitle icon="✍️">Annual narrative — {st?.name}</CardTitle>
            {narratives[selSt] ? (
              <textarea value={narratives[selSt]} onChange={e => setNarratives(prev => ({ ...prev, [selSt]: e.target.value }))} style={{ width: "100%", padding: "10px 12px", border: `1px solid ${T.greenT}`, borderRadius: 8, fontSize: 13, color: "#065f46", background: T.greenL, minHeight: 160, lineHeight: 1.65, resize: "vertical" }} />
            ) : (
              <div style={{ textAlign: "center", padding: "32px 16px", color: T.ink3 }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>🤖</div>
                <div style={{ fontSize: 13, marginBottom: 16 }}>Click below to generate an AI-powered annual narrative for {st?.name}</div>
                <button onClick={() => generateNarrative(selSt)} disabled={generating} style={{ padding: "10px 20px", background: T.blue, color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: generating ? "not-allowed" : "pointer", opacity: generating ? 0.7 : 1 }}>
                  {generating ? "⏳ Generating narrative..." : "Generate AI Narrative"}
                </button>
              </div>
            )}
            {narratives[selSt] && (
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button onClick={() => generateNarrative(selSt)} disabled={generating} style={{ flex: 1, padding: "9px", background: T.surf, border: `1px solid ${T.border2}`, borderRadius: 8, fontSize: 12, cursor: "pointer" }}>
                  {generating ? "⏳ Regenerating..." : "↺ Regenerate"}
                </button>
                <button onClick={handleExport} style={{ flex: 2, padding: "9px", background: T.blue, color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                  📄 Export PARAKH PDF
                </button>
              </div>
            )}
            {state.exportReady && (
              <ExportPreview st={st} state={state} selSt={selSt} narrative={narratives[selSt]} avgLvl={avgLvl} />
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

const ExportPreview = ({ st, state, selSt, narrative, avgLvl }) => {
  const printHPC = () => {
    const aLvl = avgLvl(selSt, "A");
    const sLvl = avgLvl(selSt, "S");
    const cLvl = avgLvl(selSt, "C");
    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>HPC — ${st?.name}</title>
<style>
  body{font-family:'Segoe UI',sans-serif;margin:0;padding:0;color:#1c1917;background:#fff}
  .page{max-width:760px;margin:0 auto;padding:40px}
  .header{border-bottom:3px solid #1d4ed8;padding-bottom:20px;margin-bottom:28px;display:flex;justify-content:space-between;align-items:flex-start}
  .logo{font-size:22px;font-weight:800;color:#1d4ed8;letter-spacing:0.04em}
  .logo-sub{font-size:12px;color:#57534e;margin-top:2px}
  .doc-type{text-align:right;font-size:11px;color:#57534e}
  .doc-type strong{display:block;font-size:14px;color:#1c1917;font-weight:700}
  .section{margin-bottom:28px}
  .section-title{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.1em;color:#1d4ed8;border-left:4px solid #1d4ed8;padding-left:12px;margin-bottom:14px}
  .info-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0;border:1px solid #e0ddd8;border-radius:8px;overflow:hidden}
  .info-cell{padding:12px 14px;border-right:1px solid #e0ddd8}
  .info-cell:last-child{border-right:none}
  .info-label{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:#a8a29e;margin-bottom:4px}
  .info-val{font-size:14px;font-weight:600;color:#1c1917}
  .score-table{width:100%;border-collapse:collapse}
  .score-table th{padding:9px 12px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;background:#f7f6f3;border:1px solid #e0ddd8;text-align:left}
  .score-table td{padding:10px 12px;font-size:13px;border:1px solid #e0ddd8;vertical-align:middle}
  .badge{display:inline-block;padding:2px 10px;border-radius:20px;font-size:11px;font-weight:700}
  .B{background:#fef2f2;color:#b91c1c}
  .P{background:#fffbeb;color:#b45309}
  .A{background:#f0fdf4;color:#15803d}
  .narrative-box{background:#f7f6f3;border:1px solid #e0ddd8;border-radius:8px;padding:16px 18px;font-size:13px;line-height:1.7;color:#1c1917}
  .wheel-row{display:flex;gap:20px;align-items:center;margin-top:10px}
  .wheel-leg-item{display:flex;align-items:center;gap:8px;margin-bottom:8px}
  .wheel-dot{width:10px;height:10px;border-radius:50%}
  .footer{margin-top:40px;padding-top:16px;border-top:1px solid #e0ddd8;display:flex;justify-content:space-between;font-size:11px;color:#a8a29e}
  .sig-line{border-top:1px solid #a8a29e;width:180px;margin-top:40px;padding-top:6px;font-size:11px;color:#57534e}
  @media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body><div class="page">
  <div class="header">
    <div><div class="logo">HPC-AI</div><div class="logo-sub">Holistic Progress Card — Middle Stage</div></div>
    <div class="doc-type"><strong>Part C — Annual Summary</strong>Academic Year 2024–25<br>PARAKH / NCERT NCF-SE</div>
  </div>

  <div class="section">
    <div class="section-title">Part A — Student Information</div>
    <div class="info-grid">
      <div class="info-cell"><div class="info-label">Student Name</div><div class="info-val">${st?.name}</div></div>
      <div class="info-cell"><div class="info-label">Grade &amp; Section</div><div class="info-val">Grade 6-B</div></div>
      <div class="info-cell"><div class="info-label">Subject</div><div class="info-val">Science</div></div>
      <div class="info-cell"><div class="info-label">School</div><div class="info-val">Demo School, Bengaluru</div></div>
      <div class="info-cell"><div class="info-label">Teacher</div><div class="info-val">Ms. Priya Iyer</div></div>
      <div class="info-cell"><div class="info-label">Academic Year</div><div class="info-val">2024–25</div></div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Part B — Activity-level Performance</div>
    <table class="score-table">
      <tr><th>Activity</th><th>Chapter</th><th>CG</th><th>Awareness</th><th>Sensitivity</th><th>Creativity</th></tr>
      ${ACTIVITIES.filter(a => state.assignedActivities.includes(a.id)).map(act => {
        const sub = state.submissions[`${selSt}-${act.id}`];
        const lvls = sub?.teacherLevels || sub?.aiLevels || {};
        return `<tr>
          <td>${act.emoji} ${act.title}</td>
          <td>${act.chapter}</td>
          <td><span class="badge P">${act.cg}</span></td>
          <td><span class="badge ${lvls.A || '?'}">${lvlLabel(lvls.A) || 'Pending'}</span></td>
          <td><span class="badge ${lvls.S || '?'}">${lvlLabel(lvls.S) || 'Pending'}</span></td>
          <td><span class="badge ${lvls.C || '?'}">${lvlLabel(lvls.C) || 'Pending'}</span></td>
        </tr>`;
      }).join("")}
    </table>
  </div>

  <div class="section">
    <div class="section-title">Part C — Annual Summary Levels</div>
    <div class="info-grid">
      <div class="info-cell"><div class="info-label">Scientific Awareness</div><div style="margin-top:6px"><span class="badge ${aLvl}">${lvlLabel(aLvl)}</span></div></div>
      <div class="info-cell"><div class="info-label">Scientific Sensitivity</div><div style="margin-top:6px"><span class="badge ${sLvl}">${lvlLabel(sLvl)}</span></div></div>
      <div class="info-cell"><div class="info-label">Scientific Creativity</div><div style="margin-top:6px"><span class="badge ${cLvl}">${lvlLabel(cLvl)}</span></div></div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Teacher's Annual Observation</div>
    <div class="narrative-box">${narrative || "Annual observation pending teacher input."}</div>
  </div>

  <div style="display:flex;justify-content:space-between;margin-top:40px">
    <div><div class="sig-line">Teacher's Signature</div></div>
    <div><div class="sig-line">Principal's Signature</div></div>
    <div><div class="sig-line">Parent's Signature</div></div>
  </div>

  <div class="footer">
    <span>HPC-AI Platform · PARAKH / NCERT NCF-SE · Grade 6 Science</span>
    <span>Generated: ${new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
  </div>
</div></body></html>`;

    const w = window.open("", "_blank");
    w.document.write(html);
    w.document.close();
    setTimeout(() => w.print(), 500);
  };

  return (
    <div style={{ marginTop: 12, background: T.blueL, border: `1px solid ${T.blueT}`, borderRadius: 10, padding: "14px 16px" }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: T.blue, marginBottom: 8 }}>📄 HPC Report ready for {st?.name}</div>
      <div style={{ fontSize: 11, color: T.ink2, lineHeight: 1.6, marginBottom: 10 }}>
        The PARAKH-format PDF includes: Part A (Student info), Part B (activity-level B/P/A scores for all {state.assignedActivities.length} activities), Part C (annual summary levels + narrative), and signature fields for Teacher / Principal / Parent.
      </div>
      <button onClick={printHPC} style={{ width: "100%", padding: "10px", background: T.blue, color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
        🖨️ Open & Print / Download HPC PDF
      </button>
    </div>
  );
};

// ─── STUDENT PANELS ───────────────────────────────────────────────────────────
const StudentHome = ({ state, dispatch }) => {
  const stId = "s1";
  const { submissions, assignedActivities } = state;
  const getAvg = (ab) => {
    const nums = [];
    ACTIVITIES.filter(a => assignedActivities.includes(a.id)).forEach(act => {
      const key = `${stId}-${act.id}`;
      const sub = submissions[key];
      const lvl = sub?.teacherLevels?.[ab] || sub?.aiLevels?.[ab];
      if (lvl) nums.push(lvlNum(lvl));
    });
    return nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1) : "—";
  };
  const pending = ACTIVITIES.filter(a => assignedActivities.includes(a.id) && !submissions[`${stId}-${a.id}`]?.selfSubmitted).length;

  return (
    <div>
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, marginBottom: 14 }}>
        {[["Awareness", getAvg("A"), T.blue], ["Sensitivity", getAvg("S"), T.green], ["Creativity", getAvg("C"), T.amber], ["Activities", `${assignedActivities.length - pending}/${assignedActivities.length}`, T.ink]].map(([l, v, c]) => (
          <div key={l} style={{ background: T.surf, border: `1px solid ${T.border}`, borderRadius: 12, padding: "12px 14px", minWidth: 115, flexShrink: 0 }}>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: T.ink3, marginBottom: 4 }}>{l}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: c }}>{v}<span style={{ fontSize: 12, color: T.ink3 }}>{l !== "Activities" ? "/3.0" : ""}</span></div>
            {l !== "Activities" && <LvlBadge lvl={parseFloat(v) >= 2.5 ? "A" : parseFloat(v) >= 1.5 ? "P" : "B"} size={10} />}
          </div>
        ))}
      </div>

      <div style={{ background: T.blueL, border: `1.5px solid ${T.blueT}`, borderRadius: 12, padding: "14px 16px", marginBottom: 12, cursor: "pointer" }} onClick={() => dispatch({ type: "SET_STUDENT_TAB", tab: "activities" })}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: T.blue, marginBottom: 3 }}>📌 Pending activity</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: T.ink }}>Root detectives 🌱</div>
            <div style={{ fontSize: 11, color: T.ink2, marginTop: 2 }}>Ch 7: Getting to Know Plants · Due Friday</div>
          </div>
          <Pill label="Start →" color={T.blue} />
        </div>
        <ProgBar pct={0} color={T.blue} label="Completion" right="0%" />
      </div>

      <Card style={{ marginBottom: 10 }}>
        <CardTitle icon="💬">Latest teacher feedback</CardTitle>
        <div style={{ fontSize: 13, color: T.ink2, lineHeight: 1.6, padding: "10px 12px", background: T.surf2, borderRadius: 8, fontStyle: "italic" }}>"Yatharth showed good understanding of plant root systems and classified root types accurately. Try to think of 'what if' questions and new ways to solve problems — that's where your Creativity score can grow!"</div>
        <div style={{ fontSize: 11, color: T.ink3, marginTop: 5 }}>— Ms. Priya Iyer · Activity 1: Root Detectives</div>
      </Card>

      <div style={{ background: T.greenL, border: `1px solid ${T.greenT}`, borderRadius: 12, padding: "12px 14px" }}>
        <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: T.green, marginBottom: 4 }}>🏅 Latest achievement</div>
        <div style={{ fontSize: 13, fontWeight: 600, color: T.ink }}>Advanced in Scientific Sensitivity!</div>
        <div style={{ fontSize: 11, color: T.ink2, marginTop: 2 }}>You scored 5/6 in Sensitivity for the Water topic. Keep going!</div>
      </div>
    </div>
  );
};

const StudentActivities = ({ state, dispatch }) => {
  const stId = "s1";
  const { submissions, assignedActivities } = state;
  return (
    <div>
      <div style={{ fontSize: 13, fontWeight: 600, color: T.ink, marginBottom: 10 }}>My activities this term</div>
      {ACTIVITIES.map(act => {
        const assigned = assignedActivities.includes(act.id);
        const sub = submissions[`${stId}-${act.id}`];
        const done = sub?.selfSubmitted;
        const status = !assigned ? "locked" : done ? "done" : "pending";
        const statusCfg = { locked: { border: T.border, pill: { label: "Not yet", color: T.ink3 } }, done: { border: T.greenT, pill: { label: "✓ Done", color: T.green } }, pending: { border: T.blueT, pill: { label: "Do now!", color: T.blue } } };
        const { border, pill } = statusCfg[status];
        return (
          <div key={act.id} onClick={() => status === "pending" && dispatch({ type: "SET_STUDENT_TAB", tab: "reflect" })} style={{ background: T.surf, border: `2px solid ${border}`, borderRadius: 12, padding: "14px 16px", marginBottom: 10, cursor: status === "pending" ? "pointer" : status === "done" ? "default" : "not-allowed", opacity: status === "locked" ? 0.5 : 1, transition: "border-color 0.12s" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 7 }}>
              <span style={{ fontSize: 22 }}>{act.emoji}</span>
              <Pill label={pill.label} color={pill.color} />
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: T.ink }}>{act.title}</div>
            <div style={{ fontSize: 11, color: T.ink2, marginTop: 2 }}>{act.chapter}: {act.topic} · {act.approach} · {act.duration}</div>
            {status === "pending" && <div style={{ fontSize: 12, color: T.ink2, marginTop: 7, lineHeight: 1.5 }}>{act.description.slice(0, 120)}...</div>}
            {done && sub?.teacherLevels && (
              <div style={{ marginTop: 8, display: "flex", gap: 5, flexWrap: "wrap" }}>
                {["A", "S", "C"].map(ab => <LvlBadge key={ab} lvl={sub.teacherLevels[ab]} size={10} />)}
              </div>
            )}
            <div style={{ marginTop: 8, display: "flex", gap: 5 }}><Pill label={act.cg} color={T.blue} /><Pill label={act.approach} color={T.purple} /></div>
          </div>
        );
      })}
    </div>
  );
};

const StudentSelfReflect = ({ state, dispatch }) => {
  const stId = "s1";
  const actId = state.activeActivityId;
  const act = ACTIVITIES.find(a => a.id === actId);
  const key = `${stId}-${actId}`;
  const sub = state.submissions[key] || {};
  const [feelings, setFeelings] = useState(sub.feelings || { proud: "yes", apply: "yes", more: "yes" });
  const [reflection, setReflection] = useState(sub.reflection || "");
  const [checks, setChecks] = useState(sub.selfChecks || { A: Array(6).fill(false), S: Array(6).fill(false), C: Array(6).fill(false) });

  const toggle = (ab, i) => {
    const next = { ...checks, [ab]: checks[ab].map((v, idx) => idx === i ? !v : v) };
    setChecks(next);
  };

  const totalChecked = Object.values(checks).flat().filter(Boolean).length;

  const submit = () => {
    dispatch({ type: "SUBMIT_SELF", key, checks, reflection, feelings });
    dispatch({ type: "TOAST", msg: "✅ Self-reflection submitted! Ms. Priya Iyer has been notified." });
    dispatch({ type: "SET_STUDENT_TAB", tab: "peer" });
  };

  if (sub.selfSubmitted) return (
    <div style={{ textAlign: "center", padding: "40px 20px" }}>
      <div style={{ fontSize: 36, marginBottom: 12 }}>✅</div>
      <div style={{ fontSize: 15, fontWeight: 600, color: T.ink, marginBottom: 6 }}>Self-reflection submitted!</div>
      <div style={{ fontSize: 13, color: T.ink2 }}>Your teacher has been notified. Check back for your scores in My Progress.</div>
      <button onClick={() => dispatch({ type: "SET_STUDENT_TAB", tab: "peer" })} style={{ marginTop: 16, padding: "10px 20px", background: T.blue, color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Go to Peer Review →</button>
    </div>
  );

  return (
    <div>
      <div style={{ fontSize: 14, fontWeight: 700, color: T.ink, marginBottom: 2 }}>{act?.emoji} {act?.title}</div>
      <div style={{ fontSize: 12, color: T.ink2, marginBottom: 12 }}>Self-reflection · Fill this AFTER doing the activity in class</div>

      <div style={{ background: T.blueL, border: `1px solid ${T.blueT}`, borderRadius: 8, padding: "10px 12px", fontSize: 12, color: "#1e40af", marginBottom: 14, lineHeight: 1.55 }}>
        <strong>What you did:</strong> {act?.description}
      </div>

      <Card style={{ marginBottom: 10 }}>
        <CardTitle icon="😊">How do you feel about this activity?</CardTitle>
        {[["proud", "I am proud of myself and my effort."], ["apply", "I can apply what I learnt to real life."], ["more", "I want to learn more about this topic."]].map(([k, q]) => (
          <div key={k} style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 12, color: T.ink2, marginBottom: 5 }}>{q}</div>
            <div style={{ display: "flex", gap: 6 }}>
              {[["yes", "😊 Yes!"], ["partly", "🤔 Partly"], ["no", "😞 Not really"]].map(([v, lbl]) => (
                <div key={v} onClick={() => setFeelings(f => ({ ...f, [k]: v }))} style={{ padding: "5px 12px", border: `1.5px solid ${feelings[k] === v ? T.blue : T.border2}`, borderRadius: 20, fontSize: 12, cursor: "pointer", background: feelings[k] === v ? T.blueL : T.surf, color: feelings[k] === v ? T.blue : T.ink2, fontWeight: feelings[k] === v ? 600 : 400 }}>
                  {lbl}
                </div>
              ))}
            </div>
          </div>
        ))}
      </Card>

      <Card style={{ marginBottom: 10 }}>
        <CardTitle icon="☑️">My Progress Grid — tap what is true for you &nbsp;<span style={{ fontSize: 11, fontWeight: 400, color: T.ink3 }}>{totalChecked}/18 tapped</span></CardTitle>
        <ProgressGrid checks={checks} onChange={toggle} />
      </Card>

      <Card style={{ marginBottom: 12 }}>
        <CardTitle icon="✏️">My learnings — write what you discovered</CardTitle>
        <textarea value={reflection} onChange={e => setReflection(e.target.value)} placeholder="By doing this activity, I learnt...&#10;The most interesting thing was...&#10;I need to practice...&#10;I need help with..." style={{ width: "100%", padding: "8px 10px", border: `1px solid ${T.border2}`, borderRadius: 8, fontSize: 13, color: T.ink, minHeight: 100, lineHeight: 1.6, resize: "vertical" }} />
      </Card>

      <button onClick={submit} style={{ width: "100%", padding: "11px", background: T.green, color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Submit My Reflection ✓</button>
    </div>
  );
};

const StudentPeerReview = ({ state, dispatch }) => {
  const stId = "s1";
  const peerName = "Priya Sharma";
  const actId = state.activeActivityId;
  const key = `${stId}-${actId}`;
  const sub = state.submissions[key] || {};
  const [checks, setChecks] = useState({ A: Array(6).fill(false), S: Array(6).fill(false), C: Array(6).fill(false) });
  const [engage, setEngage] = useState({ q1: "yes", q2: "yes" });
  const [notes, setNotes] = useState({ needs: "Drawing her root sketches more carefully and labelling clearly.", help: "Thinking of what-if questions and new ideas about the topic." });

  const toggle = (ab, i) => setChecks(c => ({ ...c, [ab]: c[ab].map((v, idx) => idx === i ? !v : v) }));

  const submit = () => {
    dispatch({ type: "SUBMIT_PEER", key, peerChecks: checks });
    dispatch({ type: "TOAST", msg: `✅ Peer review sent to ${peerName} and Ms. Iyer!` });
  };

  if (sub.peerSubmitted) return (
    <div style={{ textAlign: "center", padding: "40px 20px" }}>
      <div style={{ fontSize: 36, marginBottom: 12 }}>✅</div>
      <div style={{ fontSize: 15, fontWeight: 600, color: T.ink, marginBottom: 6 }}>Peer review submitted!</div>
      <div style={{ fontSize: 13, color: T.ink2 }}>Your feedback for {peerName} has been sent to Ms. Iyer.</div>
      <button onClick={() => dispatch({ type: "SET_STUDENT_TAB", tab: "progress" })} style={{ marginTop: 16, padding: "10px 20px", background: T.blue, color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>View My Progress →</button>
    </div>
  );

  return (
    <div>
      <div style={{ fontSize: 14, fontWeight: 700, color: T.ink, marginBottom: 2 }}>Peer Review 👥</div>
      <div style={{ fontSize: 12, color: T.ink2, marginBottom: 12 }}>You are reviewing: <strong>{peerName}</strong> · Root Detectives</div>

      <div style={{ background: T.purpleL, border: `1px solid ${T.purple}30`, borderRadius: 8, padding: "10px 12px", fontSize: 12, color: T.purple, marginBottom: 12 }}>
        Be honest and kind. Your feedback helps your classmate improve and helps Ms. Iyer understand how everyone is doing.
      </div>

      <Card style={{ marginBottom: 10 }}>
        <CardTitle icon="❓">Quick check</CardTitle>
        {[["q1", "My peer was engaged and motivated during the activity."], ["q2", "My peer effectively shared thoughts and ideas."]].map(([k, q]) => (
          <div key={k} style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 12, color: T.ink2, marginBottom: 5 }}>{q}</div>
            <div style={{ display: "flex", gap: 5 }}>
              {[["yes", "Yes", T.green], ["sometimes", "Sometimes", T.amber], ["no", "No", T.red]].map(([v, l, c]) => (
                <div key={v} onClick={() => setEngage(e => ({ ...e, [k]: v }))} style={{ padding: "4px 10px", border: `1px solid ${engage[k] === v ? c : T.border2}`, borderRadius: 20, fontSize: 11, fontWeight: engage[k] === v ? 600 : 400, cursor: "pointer", background: engage[k] === v ? c + "15" : T.surf, color: engage[k] === v ? c : T.ink2 }}>
                  {l}
                </div>
              ))}
            </div>
          </div>
        ))}
      </Card>

      <Card style={{ marginBottom: 10 }}>
        <CardTitle icon="☑️">Peer Progress Grid — tap what is true about your peer</CardTitle>
        <ProgressGrid checks={checks} onChange={toggle} prefix="peer" />
      </Card>

      <Card style={{ marginBottom: 12 }}>
        <CardTitle icon="📝">Written notes</CardTitle>
        <div style={{ marginBottom: 10 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: T.ink2, display: "block", marginBottom: 3 }}>My peer needs to practice:</label>
          <input type="text" value={notes.needs} onChange={e => setNotes(n => ({ ...n, needs: e.target.value }))} style={{ width: "100%", padding: "7px 10px", border: `1px solid ${T.border2}`, borderRadius: 8, fontSize: 12, color: T.ink }} />
        </div>
        <div>
          <label style={{ fontSize: 11, fontWeight: 600, color: T.ink2, display: "block", marginBottom: 3 }}>My peer needs help with:</label>
          <input type="text" value={notes.help} onChange={e => setNotes(n => ({ ...n, help: e.target.value }))} style={{ width: "100%", padding: "7px 10px", border: `1px solid ${T.border2}`, borderRadius: 8, fontSize: 12, color: T.ink }} />
        </div>
      </Card>

      <button onClick={submit} style={{ width: "100%", padding: "11px", background: T.blue, color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Send Peer Feedback ✓</button>
    </div>
  );
};

const StudentProgress = ({ state }) => {
  const stId = "s1";
  const { submissions, assignedActivities } = state;
  const getLvls = (actId) => {
    const sub = submissions[`${stId}-${actId}`];
    return sub?.teacherLevels || sub?.aiLevels;
  };
  const avgLvl = (ab) => {
    const nums = [];
    ACTIVITIES.filter(a => assignedActivities.includes(a.id)).forEach(act => {
      const lvl = getLvls(act.id)?.[ab];
      if (lvl) nums.push(lvlNum(lvl));
    });
    return nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length >= 2.5 ? "A" : nums.reduce((a, b) => a + b, 0) / nums.length >= 1.5 ? "P" : "B") : "?";
  };
  const A = avgLvl("A"), S = avgLvl("S"), C = avgLvl("C");

  return (
    <div>
      <div style={{ fontSize: 13, fontWeight: 600, color: T.ink, marginBottom: 12 }}>My Science Progress 📈</div>

      <Card style={{ marginBottom: 10 }}>
        <CardTitle icon="🎯">Progress Wheel — overall this term</CardTitle>
        <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "6px 0" }}>
          <ProgressWheel A={A} S={S} C={C} size={170} />
          <div style={{ flex: 1 }}>
            {[["Awareness", A, T.blue], ["Sensitivity", S, T.green], ["Creativity", C, T.amber]].map(([l, v, c]) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                <span style={{ fontSize: 12, color: T.ink2, flex: 1 }}>Scientific {l}</span>
                <LvlBadge lvl={v} size={11} />
              </div>
            ))}
            {C === "B" && <div style={{ marginTop: 8, padding: "8px 10px", background: T.amberL, borderRadius: 8, fontSize: 11, color: T.amber }}>💡 Focus: Creativity — Try asking "What if?" and coming up with your own ideas!</div>}
          </div>
        </div>
      </Card>

      <Card style={{ marginBottom: 10 }}>
        <CardTitle icon="📅">Activity-by-activity journey</CardTitle>
        {ACTIVITIES.filter(a => assignedActivities.includes(a.id)).map((act, i) => {
          const lvls = getLvls(act.id);
          if (!lvls) return null;
          return (
            <div key={act.id} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 0", borderBottom: i < assignedActivities.length - 1 ? `1px solid ${T.border}` : "none" }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: T.blueL, color: T.blue, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>{i + 1}</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: T.ink, marginBottom: 4 }}>{act.emoji} {act.title} ({act.chapter})</div>
                <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                  {["A", "S", "C"].map(ab => <LvlBadge key={ab} lvl={lvls[ab]} size={10} />)}
                </div>
              </div>
            </div>
          );
        })}
      </Card>

      <Card>
        <CardTitle icon="🎯">Ms. Iyer's goals for you</CardTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <div style={{ padding: "8px 10px", background: T.amberL, borderRadius: 8, fontSize: 12, color: T.amber }}><strong>Creativity challenge:</strong> In your next activity, try to come up with at least one new idea that nobody else in your group thought of.</div>
          <div style={{ padding: "8px 10px", background: T.greenL, borderRadius: 8, fontSize: 12, color: T.green }}><strong>Keep it up:</strong> Your Sensitivity scores are growing! You're great at working with others and showing you care about the topic.</div>
        </div>
      </Card>
    </div>
  );
};

// ─── REDUCER ─────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case "SET_MODE": return { ...state, mode: action.mode };
    case "SET_TEACHER_TAB": return { ...state, teacherTab: action.tab };
    case "SET_STUDENT_TAB": return { ...state, studentTab: action.tab };
    case "SET_SELECTED_STUDENT": return { ...state, selectedStudentId: action.id };
    case "ASSIGN_ACTIVITY": return { ...state, assignedActivities: [...state.assignedActivities, action.id] };
    case "SUBMIT_SELF": return { ...state, submissions: { ...state.submissions, [action.key]: { ...state.submissions[action.key], selfChecks: action.checks, reflection: action.reflection, feelings: action.feelings, selfSubmitted: true } } };
    case "SUBMIT_PEER": return { ...state, submissions: { ...state.submissions, [action.key]: { ...state.submissions[action.key], peerChecks: action.peerChecks, peerSubmitted: true } } };
    case "OVERRIDE_LEVEL": return { ...state, submissions: { ...state.submissions, [action.key]: { ...state.submissions[action.key], aiLevels: { ...(state.submissions[action.key]?.aiLevels || {}), [action.ab]: action.val } } } };
    case "UPDATE_OBS": return { ...state, submissions: { ...state.submissions, [action.key]: { ...state.submissions[action.key], teacherObs: action.obs } } };
    case "FINALIZE_SCORES": return { ...state, submissions: { ...state.submissions, [action.key]: { ...state.submissions[action.key], teacherLevels: action.levels, teacherObs: action.obs, teacherFinalized: true } } };
    case "TOAST": return { ...state, toast: action.msg };
    case "CLEAR_TOAST": return { ...state, toast: null };
    case "SET_EXPORT_READY": return { ...state, exportReady: true };
    default: return state;
  }
}

// ─── TEACHER NAV ─────────────────────────────────────────────────────────────
const T_TABS = [
  { id: "dashboard", icon: "📊", label: "Dashboard" },
  { id: "create", icon: "➕", label: "Create activity" },
  { id: "class", icon: "👥", label: "Class view" },
  { id: "scoring", icon: "🤖", label: "AI scoring" },
  { id: "rubrics", icon: "📋", label: "Rubric library" },
  { id: "partc", icon: "📄", label: "Part C & Export" },
];

const S_TABS = [
  { id: "home", label: "Home" },
  { id: "activities", label: "Activities" },
  { id: "reflect", label: "Self-reflect" },
  { id: "peer", label: "Peer review" },
  { id: "progress", label: "My progress" },
];

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [state, dispatch] = useState(makeInitialState());
  const dispatchFn = useCallback((action) => { dispatch(prev => reducer(prev, action)); }, []);

  const { mode, teacherTab, studentTab, toast } = state;

  const renderTeacher = () => {
    const props = { state, dispatch: dispatchFn };
    switch (teacherTab) {
      case "dashboard": return <TeacherDashboard {...props} />;
      case "create": return <TeacherCreateActivity {...props} />;
      case "class": return <TeacherClassView {...props} />;
      case "scoring": return <TeacherAIScoring {...props} />;
      case "rubrics": return <TeacherRubrics {...props} />;
      case "partc": return <TeacherPartC {...props} />;
      default: return null;
    }
  };

  const renderStudent = () => {
    const props = { state, dispatch: dispatchFn };
    switch (studentTab) {
      case "home": return <StudentHome {...props} />;
      case "activities": return <StudentActivities {...props} />;
      case "reflect": return <StudentSelfReflect {...props} />;
      case "peer": return <StudentPeerReview {...props} />;
      case "progress": return <StudentProgress {...props} />;
      default: return null;
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden", background: "#f5f4f1", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif" }}>

      {/* TOP BAR */}
      <div style={{ background: T.surf, borderBottom: `1px solid ${T.border}`, padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 54, flexShrink: 0, zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, background: T.blue, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 800 }}>HPC</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: T.ink, lineHeight: 1 }}>HPC-AI</div>
            <div style={{ fontSize: 10, color: T.ink3 }}>Science · Grade 6-B · 2024–25</div>
          </div>
        </div>

        <div style={{ display: "flex", background: "#f0ede8", borderRadius: 24, padding: 3, gap: 2 }}>
          {[["teacher", "🧑‍🏫 Teacher"], ["student", "🧒 Student"]].map(([m, l]) => (
            <div key={m} onClick={() => dispatchFn({ type: "SET_MODE", mode: m })} style={{ padding: "6px 20px", borderRadius: 21, fontSize: 13, fontWeight: 600, cursor: "pointer", background: mode === m ? T.surf : "transparent", color: mode === m ? (m === "teacher" ? T.blue : T.green) : T.ink3, boxShadow: mode === m ? "0 1px 4px rgba(0,0,0,0.08)" : "none", transition: "all 0.15s", userSelect: "none" }}>
              {l}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ fontSize: 11, background: T.greenL, color: T.green, border: `1px solid ${T.greenT}`, padding: "3px 10px", borderRadius: 20, fontWeight: 600 }}>✓ Synced</div>
          <div style={{ fontSize: 12, color: T.ink2 }}>6-B · 32 Students</div>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* TEACHER */}
        {mode === "teacher" && (
          <>
            <div style={{ width: 200, background: T.surf, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", overflow: "hidden", flexShrink: 0 }}>
              <div style={{ padding: "14px 14px 10px", borderBottom: `1px solid ${T.border}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: T.blueL, color: T.blue, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>PI</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: T.ink }}>Ms. Priya Iyer</div>
                    <div style={{ fontSize: 10, color: T.ink3 }}>Class 6-B · Science</div>
                  </div>
                </div>
              </div>
              <div style={{ flex: 1, overflowY: "auto", padding: "8px 6px" }}>
                {T_TABS.map(tab => (
                  <div key={tab.id} onClick={() => dispatchFn({ type: "SET_TEACHER_TAB", tab: tab.id })} style={{ display: "flex", alignItems: "center", gap: 9, padding: "8px 10px", borderRadius: 8, cursor: "pointer", fontSize: 13, color: teacherTab === tab.id ? T.blue : T.ink2, background: teacherTab === tab.id ? T.blueL : "transparent", fontWeight: teacherTab === tab.id ? 500 : 400, margin: "1px 0", transition: "all 0.12s" }}>
                    <span style={{ fontSize: 15 }}>{tab.icon}</span>{tab.label}
                    {tab.id === "scoring" && <span style={{ marginLeft: "auto", fontSize: 10, fontWeight: 700, background: T.green, color: "#fff", padding: "1px 6px", borderRadius: 10 }}>3</span>}
                    {tab.id === "partc" && <span style={{ marginLeft: "auto", fontSize: 10, fontWeight: 700, background: T.blue, color: "#fff", padding: "1px 6px", borderRadius: 10 }}>PDF</span>}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px" }}>
              {renderTeacher()}
            </div>
          </>
        )}

        {/* STUDENT */}
        {mode === "student" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ background: "linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 60%,#2563eb 100%)", padding: "16px 20px 0", flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div>
                  <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>Good morning,</div>
                  <div style={{ color: "#fff", fontSize: 17, fontWeight: 700, marginTop: 2 }}>Yatharth Singh 👋</div>
                </div>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff", border: "2px solid rgba(255,255,255,0.3)" }}>YS</div>
              </div>
              <div style={{ display: "flex", gap: 5, marginBottom: 10 }}>
                {["Grade 6-B", "Science · Roll 14"].map(l => (
                  <div key={l} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "3px 10px", fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>{l}</div>
                ))}
              </div>
              <div style={{ display: "flex" }}>
                {S_TABS.map(tab => (
                  <div key={tab.id} onClick={() => dispatchFn({ type: "SET_STUDENT_TAB", tab: tab.id })} style={{ padding: "9px 13px", fontSize: 12, fontWeight: studentTab === tab.id ? 600 : 500, color: studentTab === tab.id ? "#fff" : "rgba(255,255,255,0.6)", cursor: "pointer", borderBottom: `2px solid ${studentTab === tab.id ? "#fff" : "transparent"}`, transition: "all 0.15s" }}>
                    {tab.label}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "18px 16px", background: "#f5f4f1" }}>
              {renderStudent()}
            </div>
          </div>
        )}
      </div>

      {toast && <Toast msg={toast} onDone={() => dispatchFn({ type: "CLEAR_TOAST" })} />}
    </div>
  );
}
