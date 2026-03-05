import { useState, useEffect, useRef } from "react";

const projects = [
  {
    id: 1,
    title: "RAG Chatbot",
    tag: "RAG",
    color: "#00FFB2",
    description: "Ask questions over your own documents. Powered by LangChain + ChromaDB + OpenAI.",
    stack: ["LangChain", "ChromaDB", "OpenAI", "FastAPI"],
    status: "live",
    demoType: "chat",
  },
  {
    id: 2,
    title: "AI Research Agent",
    tag: "Agent",
    color: "#FF6B35",
    description: "Multi-step agent that searches the web, reads pages, and summarizes findings.",
    stack: ["LangGraph", "Tavily", "Anthropic", "FastAPI"],
    status: "live",
    demoType: "chat",
  },
  {
    id: 3,
    title: "Sentiment Classifier",
    tag: "ML Model",
    color: "#A78BFA",
    description: "Fine-tuned BERT model classifying sentiment across product reviews.",
    stack: ["HuggingFace", "PyTorch", "sklearn", "FastAPI"],
    status: "live",
    demoType: "input",
  },
  {
    id: 4,
    title: "Sales Dashboard",
    tag: "Data Viz",
    color: "#38BDF8",
    description: "Interactive visualization of sales KPIs with trend forecasting.",
    stack: ["Plotly", "Pandas", "Prophet", "Streamlit"],
    status: "coming-soon",
    demoType: "viz",
  },
];

const TypewriterText = ({ text, speed = 40 }) => {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    setDisplayed("");
    setDone(false);
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);
  return (
    <span>
      {displayed}
      {!done && <span style={{ animation: "blink 1s step-end infinite", borderRight: "2px solid #00FFB2" }}>&nbsp;</span>}
    </span>
  );
};

const ChatDemo = ({ project }) => {
  const [messages, setMessages] = useState([
    { role: "assistant", text: `Hi! I'm the ${project.title}. Ask me anything.` }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { role: "assistant", text: `[Demo mode] This is where the ${project.title} backend would respond to: "${userMsg}". Connect your FastAPI backend to make this live!` }
      ]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "260px" }}>
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "10px", paddingRight: "4px" }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            alignSelf: m.role === "user" ? "flex-end" : "flex-start",
            background: m.role === "user" ? project.color + "22" : "#1a1a2e",
            border: `1px solid ${m.role === "user" ? project.color + "55" : "#333"}`,
            borderRadius: "8px",
            padding: "8px 12px",
            maxWidth: "85%",
            fontSize: "13px",
            color: m.role === "user" ? project.color : "#ccc",
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            {m.text}
          </div>
        ))}
        {loading && (
          <div style={{ alignSelf: "flex-start", color: "#555", fontSize: "13px", fontFamily: "monospace" }}>
            <span style={{ animation: "pulse 1s infinite" }}>● ● ●</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Type a message..."
          style={{
            flex: 1, background: "#0d0d1a", border: `1px solid ${project.color}44`,
            borderRadius: "6px", padding: "8px 12px", color: "#eee",
            fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px", outline: "none",
          }}
        />
        <button onClick={send} style={{
          background: project.color, color: "#000", border: "none",
          borderRadius: "6px", padding: "8px 16px", cursor: "pointer",
          fontFamily: "'IBM Plex Mono', monospace", fontWeight: "700", fontSize: "13px",
        }}>↑</button>
      </div>
    </div>
  );
};

const InputDemo = ({ project }) => {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const run = () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult({ label: "POSITIVE", confidence: "94.2%" });
      setLoading(false);
    }, 1000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter text to analyze..."
        rows={4}
        style={{
          background: "#0d0d1a", border: `1px solid ${project.color}44`,
          borderRadius: "6px", padding: "10px 12px", color: "#eee",
          fontFamily: "'IBM Plex Mono', monospace", fontSize: "13px",
          outline: "none", resize: "none",
        }}
      />
      <button onClick={run} disabled={loading} style={{
        background: loading ? "#333" : project.color,
        color: loading ? "#888" : "#000",
        border: "none", borderRadius: "6px", padding: "10px",
        cursor: loading ? "not-allowed" : "pointer",
        fontFamily: "'IBM Plex Mono', monospace", fontWeight: "700",
      }}>
        {loading ? "Analyzing..." : "▶  Run Model"}
      </button>
      {result && (
        <div style={{
          background: "#0d0d1a", border: `1px solid ${project.color}66`,
          borderRadius: "8px", padding: "14px",
          fontFamily: "'IBM Plex Mono', monospace",
        }}>
          <div style={{ color: "#888", fontSize: "11px", marginBottom: "6px" }}>OUTPUT</div>
          <div style={{ color: project.color, fontSize: "22px", fontWeight: "700" }}>{result.label}</div>
          <div style={{ color: "#666", fontSize: "13px", marginTop: "4px" }}>confidence: {result.confidence}</div>
        </div>
      )}
    </div>
  );
};

const ProjectCard = ({ project, index }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      style={{
        background: "#0a0a18",
        border: `1px solid ${expanded ? project.color + "66" : "#1e1e3a"}`,
        borderRadius: "12px",
        padding: "24px",
        transition: "all 0.3s ease",
        animationDelay: `${index * 0.1}s`,
        animation: "fadeSlideUp 0.5s ease forwards",
        opacity: 0,
        transform: "translateY(20px)",
        cursor: "pointer",
      }}
    >
      <div onClick={() => setExpanded(!expanded)}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
          <span style={{
            background: project.color + "18",
            color: project.color,
            border: `1px solid ${project.color}44`,
            borderRadius: "4px",
            padding: "3px 10px",
            fontSize: "11px",
            fontFamily: "'IBM Plex Mono', monospace",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}>{project.tag}</span>
          <span style={{
            fontSize: "11px",
            fontFamily: "monospace",
            color: project.status === "live" ? "#4ade80" : "#666",
          }}>
            {project.status === "live" ? "● LIVE" : "◌ SOON"}
          </span>
        </div>

        <h3 style={{
          fontSize: "20px",
          fontFamily: "'Syne', sans-serif",
          fontWeight: "800",
          color: "#f0f0f0",
          margin: "0 0 8px 0",
          letterSpacing: "-0.02em",
        }}>{project.title}</h3>

        <p style={{
          color: "#888",
          fontSize: "14px",
          lineHeight: "1.6",
          margin: "0 0 16px 0",
          fontFamily: "'IBM Plex Mono', monospace",
        }}>{project.description}</p>

        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "16px" }}>
          {project.stack.map(s => (
            <span key={s} style={{
              background: "#13132a",
              color: "#666",
              border: "1px solid #2a2a4a",
              borderRadius: "4px",
              padding: "2px 8px",
              fontSize: "11px",
              fontFamily: "monospace",
            }}>{s}</span>
          ))}
        </div>

        <button style={{
          background: "transparent",
          border: `1px solid ${project.color}`,
          color: project.color,
          borderRadius: "6px",
          padding: "8px 20px",
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: "12px",
          cursor: "pointer",
          letterSpacing: "0.05em",
        }}>
          {expanded ? "▲  CLOSE DEMO" : "▶  RUN LIVE DEMO"}
        </button>
      </div>

      {expanded && project.status === "live" && (
        <div style={{
          marginTop: "20px",
          paddingTop: "20px",
          borderTop: `1px solid ${project.color}22`,
          animation: "fadeIn 0.3s ease",
        }}>
          {project.demoType === "chat" ? (
            <ChatDemo project={project} />
          ) : (
            <InputDemo project={project} />
          )}
        </div>
      )}

      {expanded && project.status === "coming-soon" && (
        <div style={{
          marginTop: "20px", paddingTop: "20px",
          borderTop: `1px solid ${project.color}22`,
          textAlign: "center", color: "#555",
          fontFamily: "monospace", fontSize: "13px",
          padding: "30px 0",
        }}>
          🚧 Coming soon — deploy your backend to activate this demo
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "RAG", "Agent", "ML Model", "Data Viz"];

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter(p => p.tag === activeFilter);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=IBM+Plex+Mono:wght@400;500;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #06060f;
          color: #eee;
          min-height: 100vh;
        }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a18; }
        ::-webkit-scrollbar-thumb { background: #2a2a4a; border-radius: 4px; }

        @keyframes blink {
          0%, 100% { opacity: 1; } 50% { opacity: 0; }
        }
        @keyframes fadeSlideUp {
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }
        @keyframes gridPan {
          from { background-position: 0 0; }
          to { background-position: 40px 40px; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; } 50% { opacity: 1; }
        }
        @keyframes heroFade {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Grid background */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        backgroundImage: `linear-gradient(rgba(0,255,178,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0,255,178,0.03) 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
        animation: "gridPan 8s linear infinite",
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "900px", margin: "0 auto", padding: "40px 24px 80px" }}>

        {/* Nav */}
        <nav style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: "80px",
        }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "13px", color: "#00FFB2", letterSpacing: "0.1em",
          }}>
            &gt; ai_portfolio.exe
          </div>
          <div style={{ display: "flex", gap: "20px" }}>
            {["GitHub", "LinkedIn", "Resume"].map(link => (
              <button key={link} href="#" style={{
                color: "#555", textDecoration: "none",
                fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px",
                transition: "color 0.2s",
              }}
                onMouseOver={e => e.target.style.color = "#00FFB2"}
                onMouseOut={e => e.target.style.color = "#555"}
              >{link}</button>
            ))}
          </div>
        </nav>

        {/* Hero */}
        <div style={{ marginBottom: "72px", animation: "heroFade 0.8s ease forwards" }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "12px", color: "#00FFB2", letterSpacing: "0.15em",
            marginBottom: "16px", textTransform: "uppercase",
          }}>
            AI / LLM Engineer
          </div>

          <h1 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(42px, 7vw, 72px)",
            fontWeight: "800",
            lineHeight: "1.05",
            letterSpacing: "-0.03em",
            color: "#f5f5f5",
            marginBottom: "20px",
          }}>
            <TypewriterText text="Building AI that ships." speed={60} />
          </h1>

          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "15px",
            color: "#666",
            lineHeight: "1.8",
            maxWidth: "520px",
          }}>
            A portfolio of production-grade AI projects — RAG systems, LLM agents,
            ML models, and data tools. Every project runs live, right here.
          </p>

          <div style={{ marginTop: "32px", display: "flex", gap: "24px", alignItems: "center" }}>
            <div style={{ fontFamily: "monospace", fontSize: "13px" }}>
              <span style={{ color: "#00FFB2" }}>4</span>
              <span style={{ color: "#555" }}> projects</span>
            </div>
            <div style={{ width: "1px", height: "16px", background: "#2a2a4a" }} />
            <div style={{ fontFamily: "monospace", fontSize: "13px" }}>
              <span style={{ color: "#FF6B35" }}>3</span>
              <span style={{ color: "#555" }}> live demos</span>
            </div>
            <div style={{ width: "1px", height: "16px", background: "#2a2a4a" }} />
            <div style={{ fontFamily: "monospace", fontSize: "13px" }}>
              <span style={{ color: "#A78BFA" }}>∞</span>
              <span style={{ color: "#555" }}> curiosity</span>
            </div>
          </div>
        </div>

        {/* Filter tabs */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "32px", flexWrap: "wrap" }}>
          {filters.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{
              background: activeFilter === f ? "#00FFB2" : "transparent",
              color: activeFilter === f ? "#000" : "#555",
              border: `1px solid ${activeFilter === f ? "#00FFB2" : "#2a2a4a"}`,
              borderRadius: "6px",
              padding: "6px 16px",
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "12px",
              cursor: "pointer",
              transition: "all 0.2s",
              fontWeight: activeFilter === f ? "700" : "400",
            }}>
              {f}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: "16px" }}>
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Footer */}
        <div style={{
          marginTop: "80px",
          paddingTop: "32px",
          borderTop: "1px solid #1a1a2e",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: "12px",
          color: "#333",
        }}>
          <span>built with React + FastAPI</span>
          <span>connect backend to go live →</span>
        </div>
      </div>
    </>
  );
}
