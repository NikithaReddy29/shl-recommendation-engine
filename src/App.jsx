import { useState, useCallback } from "react";
import { SHL_CATALOG, TYPE_LABELS, SAMPLE_QUERIES } from "./catalog";

// ─── API call to Claude ───────────────────────────────────────────
async function fetchRecommendations(query, catalogJson) {
  const systemPrompt = `You are an expert SHL assessment consultant. Your job is to recommend the most relevant SHL Individual Test Solutions from the provided catalog for a given hiring query or job description.

Here is the complete SHL Individual Test Solutions catalog in JSON:
${catalogJson}

RULES:
1. Return 5 to 10 assessments (never fewer than 5, never more than 10).
2. ONLY recommend from the catalog above — use exact names and URLs.
3. Ensure BALANCE: if a query spans technical skills AND behavioral/soft skills, mix test types appropriately (K for knowledge, A for cognitive ability, P for personality/behavior, etc.).
4. For each recommendation provide: name, url, types (array), relevance_score (0-100), reason (1 sentence).
5. Respond ONLY with valid JSON in this exact format:
{
  "reasoning": "Brief explanation of your overall matching strategy (2-3 sentences)",
  "recommendations": [
    {
      "name": "Assessment Name",
      "url": "https://...",
      "types": ["K"],
      "relevance_score": 95,
      "reason": "Why this is relevant to the query"
    }
  ]
}`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: "user", content: `Query: ${query}` }],
    }),
  });

  if (!response.ok) throw new Error(`API error: ${response.status}`);
  const data = await response.json();
  const text = data.content?.map((b) => b.text || "").join("") || "";
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

// ─── TypeBadge component ──────────────────────────────────────────
function TypeBadge({ type }) {
  const info = TYPE_LABELS[type] || { label: type, color: "#6366f1" };
  return (
    <span style={{
      padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 700,
      background: `${info.color}20`, color: info.color,
      border: `1px solid ${info.color}40`,
    }}>
      {type} · {info.label}
    </span>
  );
}

// ─── CatalogBrowser component ─────────────────────────────────────
function CatalogBrowser() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("ALL");

  const filtered = SHL_CATALOG.filter((item) => {
    const matchSearch =
      !search ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === "ALL" || item.types.includes(filterType);
    return matchSearch && matchType;
  });

  const typeCounts = SHL_CATALOG.reduce((acc, item) => {
    item.types.forEach((t) => { acc[t] = (acc[t] || 0) + 1; });
    return acc;
  }, {});

  return (
    <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <input
          placeholder="Search assessments..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1, minWidth: 200, padding: "10px 16px",
            background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 10, color: "#e2e8f0", fontSize: 13, outline: "none",
            fontFamily: "inherit",
          }}
        />
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          style={{
            padding: "10px 14px", background: "rgba(0,0,0,0.5)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 10, color: "#e2e8f0", fontSize: 13, cursor: "pointer",
          }}
        >
          <option value="ALL">All Types ({SHL_CATALOG.length})</option>
          {Object.entries(TYPE_LABELS).map(([t, { label }]) => (
            <option key={t} value={t}>
              {t} · {label} ({typeCounts[t] || 0})
            </option>
          ))}
        </select>
      </div>
      <p style={{ fontSize: 12, color: "#64748b", marginBottom: 14 }}>
        Showing {filtered.length} of {SHL_CATALOG.length} assessments
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 10 }}>
        {filtered.map((item, i) => (
          <div
            key={i}
            style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 10, padding: "14px 16px", transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(99,102,241,0.3)";
              e.currentTarget.style.background = "rgba(255,255,255,0.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
              e.currentTarget.style.background = "rgba(255,255,255,0.03)";
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 13, fontWeight: 600, color: "#c7d2fe", textDecoration: "none", lineHeight: 1.4 }}
              >
                {item.name}
              </a>
              <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                {item.types.map((t) => (
                  <span
                    key={t}
                    style={{
                      padding: "1px 6px", borderRadius: 4, fontSize: 10, fontWeight: 700,
                      background: `${(TYPE_LABELS[t] || { color: "#6366f1" }).color}20`,
                      color: (TYPE_LABELS[t] || { color: "#6366f1" }).color,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <p style={{ fontSize: 11, color: "#64748b", lineHeight: 1.5, margin: 0 }}>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────
export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [reasoning, setReasoning] = useState("");
  const [activeTab, setActiveTab] = useState("query");

  const catalogJson = JSON.stringify(
    SHL_CATALOG.map(({ name, url, types, remote, adaptive, description }) => ({
      name, url, types, remote, adaptive, description,
    }))
  );

  const getRecommendations = useCallback(
    async (queryText) => {
      if (!queryText.trim()) return;
      setLoading(true);
      setError(null);
      setResults(null);
      setReasoning("");
      try {
        const parsed = await fetchRecommendations(queryText, catalogJson);
        setResults(parsed.recommendations || []);
        setReasoning(parsed.reasoning || "");
      } catch (err) {
        setError("Failed to get recommendations. Please try again. " + err.message);
      } finally {
        setLoading(false);
      }
    },
    [catalogJson]
  );

  const handleSubmit = () => getRecommendations(query);
  const handleSample = (q) => { setQuery(q); getRecommendations(q); };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0c29 0%, #1a1a3e 40%, #0d1b2a 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      color: "#e2e8f0",
    }}>
      {/* ── Header ── */}
      <div style={{
        background: "rgba(255,255,255,0.03)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        padding: "20px 40px",
        display: "flex", alignItems: "center", gap: 16,
        backdropFilter: "blur(10px)",
      }}>
        <div style={{
          width: 44, height: 44,
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 22, fontWeight: 900, color: "white",
          boxShadow: "0 4px 20px rgba(99,102,241,0.5)",
        }}>S</div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "white" }}>SHL Assessment Recommender</div>
          <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 1 }}>
            AI-powered · {SHL_CATALOG.length} Individual Test Solutions
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["A", "K", "P", "B", "S"].map((t) => (
            <span key={t} style={{
              padding: "3px 8px", borderRadius: 6,
              background: `${TYPE_LABELS[t].color}22`,
              border: `1px solid ${TYPE_LABELS[t].color}44`,
              color: TYPE_LABELS[t].color, fontSize: 11, fontWeight: 600,
            }}>
              {t} · {TYPE_LABELS[t].label.split(" ")[0]}
            </span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
        {/* ── Tabs ── */}
        <div style={{
          display: "flex", gap: 4, marginBottom: 28,
          background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: 4,
          width: "fit-content",
        }}>
          {[["query", "💬 Query Input"], ["catalog", "📚 Catalog Browser"]].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              style={{
                padding: "8px 18px", borderRadius: 8, border: "none", cursor: "pointer",
                fontSize: 13, fontWeight: 600,
                background: activeTab === id ? "rgba(99,102,241,0.8)" : "transparent",
                color: activeTab === id ? "white" : "#94a3b8",
                transition: "all 0.2s",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === "query" && (
          <>
            {/* ── Input ── */}
            <div style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 16, padding: 28, marginBottom: 24,
            }}>
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12, color: "#c7d2fe" }}>
                Enter a job description or natural language query
              </div>
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && e.ctrlKey) handleSubmit(); }}
                placeholder="e.g. I need to hire a senior Java developer who is also great at cross-team collaboration..."
                style={{
                  width: "100%", minHeight: 110, background: "rgba(0,0,0,0.3)",
                  border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10,
                  color: "#e2e8f0", fontSize: 14, padding: "14px 16px",
                  resize: "vertical", outline: "none", fontFamily: "inherit",
                  boxSizing: "border-box", lineHeight: 1.6,
                }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                <span style={{ fontSize: 12, color: "#64748b" }}>Ctrl+Enter to submit</span>
                <button
                  onClick={handleSubmit}
                  disabled={loading || !query.trim()}
                  style={{
                    padding: "10px 28px", borderRadius: 10, border: "none",
                    background: loading || !query.trim()
                      ? "rgba(99,102,241,0.3)"
                      : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    color: "white", fontWeight: 700, fontSize: 14,
                    cursor: loading || !query.trim() ? "not-allowed" : "pointer",
                    transition: "all 0.2s",
                    boxShadow: loading || !query.trim() ? "none" : "0 4px 20px rgba(99,102,241,0.4)",
                  }}
                >
                  {loading ? "⏳ Analyzing..." : "🔍 Get Recommendations"}
                </button>
              </div>
            </div>

            {/* ── Sample Queries ── */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
                Try a sample query
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {SAMPLE_QUERIES.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSample(q)}
                    style={{
                      padding: "7px 14px", borderRadius: 20,
                      background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)",
                      color: "#a5b4fc", fontSize: 12, cursor: "pointer",
                      maxWidth: 340, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    }}
                    onMouseEnter={(e) => { e.target.style.background = "rgba(99,102,241,0.25)"; }}
                    onMouseLeave={(e) => { e.target.style.background = "rgba(99,102,241,0.1)"; }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* ── Error ── */}
            {error && (
              <div style={{
                background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
                borderRadius: 12, padding: 16, color: "#fca5a5", marginBottom: 24,
              }}>
                ⚠️ {error}
              </div>
            )}

            {/* ── Loading skeleton ── */}
            {loading && (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
                {[...Array(6)].map((_, i) => (
                  <div key={i} style={{
                    height: 80, borderRadius: 12,
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)",
                    animation: "pulse 1.5s ease-in-out infinite",
                    animationDelay: `${i * 0.1}s`,
                  }} />
                ))}
              </div>
            )}

            {/* ── Results ── */}
            {results && !loading && (
              <div>
                {/* Reasoning */}
                {reasoning && (
                  <div style={{
                    background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)",
                    borderRadius: 12, padding: 16, marginBottom: 24,
                    display: "flex", gap: 12, alignItems: "flex-start",
                  }}>
                    <span style={{ fontSize: 20 }}>🧠</span>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#818cf8", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
                        AI Reasoning
                      </div>
                      <p style={{ fontSize: 13, color: "#c7d2fe", lineHeight: 1.6, margin: 0 }}>{reasoning}</p>
                    </div>
                  </div>
                )}

                <p style={{ fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>
                  {results.length} Recommended Assessments
                </p>

                {/* Type distribution */}
                <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
                  {Object.entries(
                    results.reduce((acc, r) => {
                      (r.types || []).forEach((t) => { acc[t] = (acc[t] || 0) + 1; });
                      return acc;
                    }, {})
                  ).map(([type, count]) => {
                    const info = TYPE_LABELS[type] || { color: "#6366f1", label: type };
                    return (
                      <div key={type} style={{
                        display: "flex", alignItems: "center", gap: 6,
                        background: `${info.color}15`, border: `1px solid ${info.color}40`,
                        borderRadius: 20, padding: "4px 12px",
                      }}>
                        <span style={{ width: 8, height: 8, borderRadius: "50%", background: info.color, display: "inline-block" }} />
                        <span style={{ fontSize: 12, fontWeight: 600, color: info.color }}>
                          {type} · {info.label} ({count})
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Result cards */}
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {results.map((rec, i) => (
                    <div
                      key={i}
                      style={{
                        background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 14, padding: "18px 22px",
                        display: "flex", gap: 18, alignItems: "flex-start", transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                        e.currentTarget.style.borderColor = "rgba(99,102,241,0.3)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "rgba(255,255,255,0.035)";
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                      }}
                    >
                      {/* Rank badge */}
                      <div style={{
                        width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                        background:
                          i === 0 ? "linear-gradient(135deg, #f59e0b, #f97316)" :
                          i === 1 ? "linear-gradient(135deg, #94a3b8, #cbd5e1)" :
                          i === 2 ? "linear-gradient(135deg, #cd7f32, #a0522d)" :
                          "rgba(255,255,255,0.1)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 14, fontWeight: 800, color: "white",
                      }}>
                        #{i + 1}
                      </div>

                      {/* Content */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 6 }}>
                          <a
                            href={rec.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ fontSize: 15, fontWeight: 700, color: "#e2e8f0", textDecoration: "none" }}
                            onMouseEnter={(e) => { e.target.style.color = "#a5b4fc"; }}
                            onMouseLeave={(e) => { e.target.style.color = "#e2e8f0"; }}
                          >
                            {rec.name}
                          </a>
                          {(rec.types || []).map((t) => <TypeBadge key={t} type={t} />)}
                        </div>
                        <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.5, margin: "0 0 8px" }}>
                          {rec.reason}
                        </p>
                        <p style={{ fontSize: 12, color: "#64748b", margin: 0, fontFamily: "monospace" }}>
                          {rec.url}
                        </p>
                      </div>

                      {/* Score ring */}
                      <div style={{ textAlign: "center", flexShrink: 0 }}>
                        <div style={{
                          width: 52, height: 52, borderRadius: "50%",
                          background: `conic-gradient(${rec.relevance_score >= 80 ? "#6366f1" : "#f59e0b"} ${rec.relevance_score * 3.6}deg, rgba(255,255,255,0.08) 0deg)`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          <div style={{
                            width: 42, height: 42, borderRadius: "50%",
                            background: "linear-gradient(135deg, #0f0c29, #1a1a3e)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 12, fontWeight: 800, color: "white",
                          }}>
                            {rec.relevance_score}
                          </div>
                        </div>
                        <p style={{ fontSize: 10, color: "#64748b", marginTop: 4 }}>relevance</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === "catalog" && <CatalogBrowser />}
      </div>
    </div>
  );
}
