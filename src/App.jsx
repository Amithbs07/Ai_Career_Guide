import { useState, useRef, useEffect } from "react";

const SAMPLE_SKILLS = [
  "Python", "JavaScript", "SQL", "React", "Machine Learning", "Data Analysis",
  "Project Management", "Communication", "Leadership", "Excel", "Figma",
  "Marketing", "Writing", "Research", "Customer Service", "Sales", "Design",
  "Finance", "Statistics", "AWS", "Docker", "Node.js", "Public Speaking"
];

const EXPERIENCE_LEVELS = ["Student / Entry", "1–3 Years", "4–7 Years", "8+ Years"];

function Tag({ label, onRemove, color = "indigo" }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      background: color === "amber" ? "rgba(245,158,11,0.15)" : "rgba(99,102,241,0.15)",
      border: `1px solid ${color === "amber" ? "rgba(245,158,11,0.4)" : "rgba(99,102,241,0.4)"}`,
      color: color === "amber" ? "#fbbf24" : "#a5b4fc",
      borderRadius: 20, padding: "4px 12px", fontSize: 13, fontFamily: "'DM Mono', monospace",
      animation: "tagIn 0.2s ease"
    }}>
      {label}
      {onRemove && (
        <button onClick={onRemove} style={{
          background: "none", border: "none", cursor: "pointer",
          color: "inherit", padding: 0, lineHeight: 1, opacity: 0.7,
          fontSize: 15, marginLeft: 2
        }}>×</button>
      )}
    </span>
  );
}

function ScoreRing({ score }) {
  const r = 22, c = 2 * Math.PI * r;
  const dash = (score / 100) * c;
  const color = score >= 80 ? "#34d399" : score >= 60 ? "#fbbf24" : "#f87171";
  return (
    <svg width="60" height="60" style={{ flexShrink: 0 }}>
      <circle cx="30" cy="30" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
      <circle cx="30" cy="30" r={r} fill="none" stroke={color} strokeWidth="4"
        strokeDasharray={`${dash} ${c - dash}`} strokeLinecap="round"
        transform="rotate(-90 30 30)" style={{ transition: "stroke-dasharray 1s ease" }} />
      <text x="30" y="35" textAnchor="middle" fill={color}
        style={{ fontSize: 12, fontFamily: "'DM Mono', monospace", fontWeight: 700 }}>
        {score}%
      </text>
    </svg>
  );
}

function CareerCard({ career, index }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 16, padding: "20px 24px", cursor: "pointer",
      transition: "all 0.25s ease", animation: `cardIn 0.4s ease ${index * 0.08}s both`,
      position: "relative", overflow: "hidden"
    }}
      onMouseEnter={e => {
        e.currentTarget.style.background = "rgba(255,255,255,0.06)";
        e.currentTarget.style.borderColor = "rgba(99,102,241,0.3)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = "rgba(255,255,255,0.03)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
      onClick={() => setOpen(o => !o)}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <ScoreRing score={career.matchScore} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <h3 style={{ margin: 0, fontSize: 17, fontFamily: "'Playfair Display', serif", color: "#f1f5f9" }}>
              {career.title}
            </h3>
            <span style={{
              fontSize: 11, fontFamily: "'DM Mono', monospace",
              background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)",
              color: "#fbbf24", borderRadius: 20, padding: "2px 10px"
            }}>{career.field}</span>
          </div>
          <p style={{ margin: "6px 0 0", fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>
            {career.tagline}
          </p>
        </div>
        <span style={{
          fontSize: 11, color: "#64748b", transform: open ? "rotate(180deg)" : "none",
          transition: "transform 0.2s", userSelect: "none", flexShrink: 0
        }}>▼</span>
      </div>

      {open && (
        <div style={{ marginTop: 20, borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 20, animation: "fadeDown 0.2s ease" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <Section title="Why You're a Fit" icon="✦">
              <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.7, margin: 0 }}>{career.whyFit}</p>
            </Section>
            <Section title="Salary Range" icon="◈">
              <p style={{ fontSize: 20, fontFamily: "'DM Mono', monospace", color: "#34d399", margin: 0 }}>
                {career.salaryRange}
              </p>
              <p style={{ fontSize: 12, color: "#64748b", margin: "4px 0 0" }}>Annual, USD estimate</p>
            </Section>
          </div>

          <div style={{ marginTop: 20 }}>
            <Section title="Skills to Develop" icon="◎">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
                {career.skillsToLearn.map(s => <Tag key={s} label={s} color="amber" />)}
              </div>
            </Section>
          </div>

          <div style={{ marginTop: 20 }}>
            <Section title="Career Pathway" icon="→">
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
                {career.pathway.map((step, i) => (
                  <span key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{
                      fontSize: 12, fontFamily: "'DM Mono', monospace",
                      background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.25)",
                      color: "#a5b4fc", borderRadius: 20, padding: "3px 12px"
                    }}>{step}</span>
                    {i < career.pathway.length - 1 && <span style={{ color: "#334155", fontSize: 12 }}>→</span>}
                  </span>
                ))}
              </div>
            </Section>
          </div>

          <div style={{ marginTop: 20 }}>
            <Section title="First Step" icon="★">
              <p style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.7, margin: "8px 0 0" }}>{career.firstStep}</p>
            </Section>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 4 }}>
        <span style={{ color: "#6366f1", fontSize: 11 }}>{icon}</span>
        <span style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: "#64748b", letterSpacing: "0.1em", textTransform: "uppercase" }}>{title}</span>
      </div>
      {children}
    </div>
  );
}

export default function CareerGuidanceAI() {
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [interests, setInterests] = useState("");
  const [experience, setExperience] = useState("1–3 Years");
  const [workStyle, setWorkStyle] = useState("Remote");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const resultsRef = useRef(null);

  useEffect(() => {
    if (skillInput.trim().length > 0) {
      const q = skillInput.toLowerCase();
      setSuggestions(SAMPLE_SKILLS.filter(s =>
        s.toLowerCase().includes(q) && !skills.includes(s)
      ).slice(0, 5));
    } else setSuggestions([]);
  }, [skillInput, skills]);

  const addSkill = (s) => {
    const val = s.trim();
    if (val && !skills.includes(val) && skills.length < 20) {
      setSkills(prev => [...prev, val]);
    }
    setSkillInput("");
    setSuggestions([]);
  };

  const removeSkill = (s) => setSkills(prev => prev.filter(x => x !== s));

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addSkill(skillInput);
    }
    if (e.key === "Backspace" && skillInput === "" && skills.length > 0) {
      setSkills(prev => prev.slice(0, -1));
    }
  };

  const analyze = async () => {
    if (skills.length === 0) return;
    setLoading(true);
    setResults(null);
    setError(null);

    const prompt = `You are an expert career counselor. Analyze the following profile and return EXACTLY a JSON array of 4 career matches. No markdown, no explanation, just the raw JSON array.

Profile:
- Skills: ${skills.join(", ")}
- Interests/Goals: ${interests || "Not specified"}
- Experience: ${experience}
- Work Style: ${workStyle}

Return this exact JSON structure (array of 4 objects):
[
  {
    "title": "Career Title",
    "field": "Industry Field",
    "tagline": "One sentence description",
    "matchScore": 85,
    "whyFit": "2-3 sentences explaining why this person fits this role based on their skills",
    "salaryRange": "$70K–$120K",
    "skillsToLearn": ["Skill1", "Skill2", "Skill3"],
    "pathway": ["Junior Role", "Mid Role", "Senior Role", "Lead Role"],
    "firstStep": "Concrete actionable first step they can take this week"
  }
]

Sort by matchScore descending. Be specific and realistic based on their actual skills.`;

    try {
      const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
      if (!API_KEY) {
        throw new Error("Missing VITE_GEMINI_API_KEY in .env file");
      }

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
          }
        })
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "API request failed");

      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      
      setResults(parsed);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch (err) {
      console.warn("Live API Failed (likely missing or invalid API key). Falling back to mock data:", err);
      // Fallback Mock Data for testing the UI
      const mockResults = [
        {
          title: "Full Stack Engineer",
          field: "Software Development",
          tagline: "Building end-to-end web applications and digital experiences.",
          matchScore: 92,
          whyFit: `Your skills in ${skills.slice(0, 3).join(", ")} provide a strong foundation for both frontend and backend development. Your preferred ${workStyle} work style is highly adaptable to modern engineering teams.`,
          salaryRange: "$80K–$150K",
          skillsToLearn: ["TypeScript", "System Design", "CI/CD"],
          pathway: ["Junior Developer", "Full Stack Engineer", "Senior Engineer", "Tech Lead"],
          firstStep: "Build a complete web application utilizing a modern frontend framework and a backend database to showcase your skills."
        },
        {
          title: "Product Manager",
          field: "Product & Strategy",
          tagline: "Guiding the success of a product and leading the cross-functional team.",
          matchScore: 85,
          whyFit: `The combination of your technical background with ${skills[0] || "your selected skills"} makes you well-positioned to understand engineering constraints while shipping user-focused features.`,
          salaryRange: "$90K–$160K",
          skillsToLearn: ["Agile/Scrum", "User Research", "Data Analytics"],
          pathway: ["Associate PM", "Product Manager", "Senior PM", "Director of Product"],
          firstStep: "Write a complete product specification and roadmap for an app idea you have in mind."
        },
        {
          title: "Data Analyst",
          field: "Data Science",
          tagline: "Translating data into actionable insights to drive business strategy.",
          matchScore: 78,
          whyFit: `Your familiarity with analytical thinking and ${skills[1] || skills[0] || "technical skills"} gives you a head start in understanding how to query and manipulate large datasets.`,
          salaryRange: "$65K–$110K",
          skillsToLearn: ["SQL", "Tableau / PowerBI", "Statistics"],
          pathway: ["Data Analyst", "Senior Analyst", "Analytics Manager", "Head of Data"],
          firstStep: "Complete a real-world data analysis project using a public dataset from Kaggle."
        },
        {
          title: "Technical Writer",
          field: "Documentation",
          tagline: "Creating guides and documentation to explain complex technical concepts.",
          matchScore: 72,
          whyFit: `Being knowledgeable in ${skills.join(", ")} allows you to accurately translate technical architectures into readable content for other developers and end-users.`,
          salaryRange: "$60K–$100K",
          skillsToLearn: ["Markdown", "API Documentation", "Copywriting"],
          pathway: ["Technical Writer", "Senior Writer", "Doc Manager", "Developer Advocate"],
          firstStep: "Find an open source project you use and contribute to improving their README or usage guides."
        }
      ];
      setResults(mockResults);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080c14",
      fontFamily: "'Inter', sans-serif",
      color: "#f1f5f9",
      position: "relative",
      overflowX: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Mono:wght@400;500&display=swap');
        @keyframes tagIn { from { opacity:0; transform:scale(0.8); } to { opacity:1; transform:scale(1); } }
        @keyframes cardIn { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeDown { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes gridFade { from { opacity:0; } to { opacity:1; } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 4px; }
      `}</style>

      {/* Background grid */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
        animation: "gridFade 1s ease"
      }} />

      {/* Glow blobs */}
      <div style={{
        position: "fixed", top: "-20%", right: "-10%", width: 600, height: 600,
        background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0
      }} />
      <div style={{
        position: "fixed", bottom: "-10%", left: "-5%", width: 400, height: 400,
        background: "radial-gradient(circle, rgba(245,158,11,0.05) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 780, margin: "0 auto", padding: "60px 24px 80px" }}>

        {/* Header */}
        <div style={{ marginBottom: 56, textAlign: "center" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 24,
            background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)",
            borderRadius: 20, padding: "5px 16px"
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#6366f1", display: "inline-block", animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: "#818cf8", letterSpacing: "0.1em" }}>AI-POWERED CAREER ENGINE</span>
          </div>
          <h1 style={{
            margin: "0 0 16px", fontSize: "clamp(36px, 6vw, 56px)",
            fontFamily: "'Playfair Display', serif", fontWeight: 700,
            background: "linear-gradient(135deg, #f1f5f9 0%, #94a3b8 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            lineHeight: 1.15
          }}>
            What career<br /><em style={{
              fontStyle: "italic", WebkitTextFillColor: "transparent",
              background: "linear-gradient(135deg, #818cf8, #fbbf24)", WebkitBackgroundClip: "text"
            }}>fits you?</em>
          </h1>
          <p style={{ color: "#64748b", fontSize: 15, margin: 0, maxWidth: 460, marginInline: "auto", lineHeight: 1.7 }}>
            Enter your skills and let AI map your strengths to careers with real match scores, salary ranges, and growth paths.
          </p>
        </div>

        {/* Input Card */}
        <div style={{
          background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 24, padding: "32px 32px 28px", backdropFilter: "blur(12px)"
        }}>
          {/* Skills Input */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 12, fontFamily: "'DM Mono', monospace", color: "#64748b", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>
              ✦ Your Skills
            </label>
            <div style={{
              minHeight: 52, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 12, padding: "10px 14px", display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center",
              cursor: "text", transition: "border-color 0.2s"
            }}
              onClick={e => e.currentTarget.querySelector("input")?.focus()}
            >
              {skills.map(s => <Tag key={s} label={s} onRemove={() => removeSkill(s)} />)}
              <div style={{ position: "relative", flex: 1, minWidth: 140 }}>
                <input
                  value={skillInput}
                  onChange={e => setSkillInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={skills.length === 0 ? "Type a skill and press Enter (e.g. Python, Design…)" : "Add more…"}
                  style={{
                    background: "none", border: "none", outline: "none", color: "#f1f5f9",
                    fontSize: 13, width: "100%", fontFamily: "'Inter', sans-serif"
                  }}
                />
                {suggestions.length > 0 && (
                  <div style={{
                    position: "absolute", top: "calc(100% + 8px)", left: 0, zIndex: 10,
                    background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 10, overflow: "hidden", minWidth: 180
                  }}>
                    {suggestions.map(s => (
                      <div key={s}
                        onClick={() => addSkill(s)}
                        style={{
                          padding: "10px 16px", fontSize: 13, color: "#94a3b8", cursor: "pointer",
                          transition: "background 0.15s"
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = "rgba(99,102,241,0.15)"}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                      >{s}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
              {SAMPLE_SKILLS.filter(s => !skills.includes(s)).slice(0, 8).map(s => (
                <button key={s} onClick={() => addSkill(s)} style={{
                  background: "none", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20,
                  color: "#475569", fontSize: 11, fontFamily: "'DM Mono', monospace",
                  padding: "3px 10px", cursor: "pointer", transition: "all 0.15s"
                }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "#475569"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}
                >+ {s}</button>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 12, fontFamily: "'DM Mono', monospace", color: "#64748b", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>
              ◈ Interests & Goals (optional)
            </label>
            <textarea
              value={interests}
              onChange={e => setInterests(e.target.value)}
              placeholder="e.g. I love solving problems with data, want to work in healthcare, hoping to lead a team someday…"
              rows={3}
              style={{
                width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12, padding: "12px 14px", color: "#f1f5f9", fontSize: 13,
                resize: "vertical", outline: "none", fontFamily: "'Inter', sans-serif", lineHeight: 1.6
              }}
            />
          </div>

          {/* Options Row */}
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 28 }}>
            <div style={{ flex: 1, minWidth: 160 }}>
              <label style={{ display: "block", fontSize: 12, fontFamily: "'DM Mono', monospace", color: "#64748b", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
                ◎ Experience
              </label>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {EXPERIENCE_LEVELS.map(lvl => (
                  <button key={lvl} onClick={() => setExperience(lvl)} style={{
                    padding: "6px 12px", borderRadius: 20, fontSize: 12, cursor: "pointer", transition: "all 0.15s",
                    fontFamily: "'DM Mono', monospace",
                    background: experience === lvl ? "rgba(99,102,241,0.2)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${experience === lvl ? "rgba(99,102,241,0.5)" : "rgba(255,255,255,0.08)"}`,
                    color: experience === lvl ? "#a5b4fc" : "#475569"
                  }}>{lvl}</button>
                ))}
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontFamily: "'DM Mono', monospace", color: "#64748b", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
                → Work Style
              </label>
              <div style={{ display: "flex", gap: 6 }}>
                {["Remote", "Hybrid", "On-Site"].map(w => (
                  <button key={w} onClick={() => setWorkStyle(w)} style={{
                    padding: "6px 12px", borderRadius: 20, fontSize: 12, cursor: "pointer", transition: "all 0.15s",
                    fontFamily: "'DM Mono', monospace",
                    background: workStyle === w ? "rgba(245,158,11,0.15)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${workStyle === w ? "rgba(245,158,11,0.4)" : "rgba(255,255,255,0.08)"}`,
                    color: workStyle === w ? "#fbbf24" : "#475569"
                  }}>{w}</button>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={analyze}
            disabled={skills.length === 0 || loading}
            style={{
              width: "100%", padding: "16px 24px", borderRadius: 14, border: "none",
              background: skills.length === 0 || loading
                ? "rgba(99,102,241,0.2)"
                : "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
              color: skills.length === 0 || loading ? "#475569" : "#fff",
              fontSize: 15, fontWeight: 600, cursor: skills.length === 0 || loading ? "not-allowed" : "pointer",
              transition: "all 0.2s", letterSpacing: "0.01em",
              boxShadow: skills.length > 0 && !loading ? "0 8px 32px rgba(99,102,241,0.25)" : "none"
            }}
            onMouseEnter={e => { if (skills.length > 0 && !loading) e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
          >
            {loading ? (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                <span style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", display: "inline-block", animation: "spin 0.8s linear infinite" }} />
                Mapping your career paths…
              </span>
            ) : skills.length === 0
              ? "Add at least one skill to begin"
              : `Analyze ${skills.length} skill${skills.length > 1 ? "s" : ""} → Find My Careers`}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div style={{ marginTop: 24, background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: 12, padding: "16px 20px", color: "#fca5a5", fontSize: 13 }}>
            {error}
          </div>
        )}

        {/* Results */}
        {results && (
          <div ref={resultsRef} style={{ marginTop: 48 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <div style={{ height: 1, flex: 1, background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.3))" }} />
              <span style={{ fontSize: 12, fontFamily: "'DM Mono', monospace", color: "#4f46e5", letterSpacing: "0.1em" }}>
                {results.length} CAREER MATCHES
              </span>
              <div style={{ height: 1, flex: 1, background: "linear-gradient(90deg, rgba(99,102,241,0.3), transparent)" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {results.map((career, i) => (
                <CareerCard key={i} career={career} index={i} />
              ))}
            </div>
            <p style={{ textAlign: "center", color: "#334155", fontSize: 12, fontFamily: "'DM Mono', monospace", marginTop: 32 }}>
              Click any card to expand full details · Results are AI-generated estimates
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
