export default function LandingPage({ navigate }) {
  return (
    <div style={{ minHeight: "100vh", background: "#080c10", color: "#e2e8f0", fontFamily: "'Syne', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes float  { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
        .hero { animation: fadeUp 0.8s ease forwards; }
        .floatcard { animation: float 3s ease-in-out infinite; }
      `}</style>


      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", justifyContent: "center", padding: "16px 24px",
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "32px",
          background: "rgba(15,20,30,0.85)", backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "50px", padding: "10px 24px",
          maxWidth: "700px", width: "100%",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{
              width: "28px", height: "28px", borderRadius: "8px",
              background: "linear-gradient(135deg, #00d4ff, #a78bfa)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px",
            }}>⚡</div>
            <span style={{ fontWeight: "800", fontSize: "15px" }}>TinDev</span>
          </div>
          <div style={{ display: "flex", gap: "28px", flex: 1, justifyContent: "center" }}>
            {["Discover", "Features", "Network"].map(link => (
              <a key={link} href="#"
                onClick={e => { e.preventDefault(); if (link === "Discover") navigate("explore"); }}
                style={{ color: "#94a3b8", textDecoration: "none", fontSize: "14px" }}
              >{link}</a>
            ))}
          </div>
          <button onClick={() => navigate("explore")} style={{
            background: "#00d4ff", color: "#080c10", border: "none",
            borderRadius: "50px", padding: "8px 20px", fontWeight: "700",
            fontSize: "13px", cursor: "pointer",
          }}>Join Beta</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center",
        justifyContent: "center", padding: "120px 24px 80px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Glow orbs */}
        <div style={{
          position: "absolute", top: "20%", left: "-10%",
          width: "500px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div className="hero" style={{ textAlign: "center", maxWidth: "900px", position: "relative", zIndex: 2 }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.25)",
            borderRadius: "50px", padding: "6px 16px", marginBottom: "40px",
          }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#00d4ff" }} />
            <span style={{ fontSize: "12px", color: "#00d4ff", fontWeight: "600", letterSpacing: "1px" }}>
              AI ENGINE v4.0 NOW LIVE
            </span>
          </div>

          {/* Headline */}
          <h1 style={{ fontWeight: "800", lineHeight: "1.05", letterSpacing: "-2px", marginBottom: "28px" }}>
            <span style={{ display: "block", fontSize: "clamp(32px, 5vw, 64px)", color: "#f8fafc" }}>Connect.</span>
            <span style={{ display: "block", fontSize: "clamp(32px, 5vw, 64px)", color: "#f8fafc" }}>Collaborate.</span>
            <span style={{
              display: "block", fontSize: "clamp(32px, 5vw, 64px)",
              background: "linear-gradient(135deg, #00d4ff, #a78bfa)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Grow Powered by AI.</span>
          </h1>

          {/* Subtitle */}
          <p style={{ fontSize: "18px", color: "#64748b", lineHeight: "1.7", maxWidth: "560px", margin: "0 auto 48px" }}>
            The AI-powered platform where developers connect, showcase GitHub projects, and find perfect collaborators.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
            <button onClick={() => navigate("explore")} style={{
              padding: "16px 36px", borderRadius: "50px",
              background: "linear-gradient(135deg, #00d4ff, #a78bfa)",
              border: "none", color: "#080c10", fontWeight: "800",
              fontSize: "15px", cursor: "pointer",
              boxShadow: "0 8px 32px rgba(0,212,255,0.25)",
            }}>Get Started Free →</button>
            <button onClick={() => navigate("explore")} style={{
              padding: "16px 36px", borderRadius: "50px",
              background: "transparent", border: "1px solid rgba(255,255,255,0.15)",
              color: "#e2e8f0", fontWeight: "600", fontSize: "15px", cursor: "pointer",
            }}>Explore Developers</button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "40px", justifyContent: "center", marginTop: "64px" }}>
            {[{ value: "12K+", label: "Developers" }, { value: "48K+", label: "Projects" }, { value: "3.2K+", label: "Collaborations" }].map(s => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "28px", fontWeight: "800", color: "#f8fafc" }}>{s.value}</div>
                <div style={{ fontSize: "13px", color: "#475569" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating AI match card */}
        <div className="floatcard" style={{
          position: "absolute", right: "8%", top: "42%",
          background: "rgba(15,20,30,0.9)", backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "16px", padding: "16px 20px", minWidth: "200px", zIndex: 3,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "50%",
              background: "rgba(0,212,255,0.2)", border: "2px solid #00d4ff",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: "700", fontSize: "12px", color: "#00d4ff",
            }}>AR</div>
            <div>
              <div style={{ fontSize: "10px", color: "#00d4ff", fontWeight: "700" }}>LEAD DESIGNER</div>
              <div style={{ fontSize: "13px", fontWeight: "700", color: "#f1f5f9" }}>Alex Rivers</div>
            </div>
          </div>
          <div style={{ height: "3px", borderRadius: "2px", background: "linear-gradient(90deg, #00d4ff, #a78bfa)", marginBottom: "6px" }} />
          <div style={{ fontSize: "11px", color: "#64748b" }}>94% AI Match</div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: "100px 24px", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 style={{ fontSize: "42px", fontWeight: "800", color: "#f8fafc", letterSpacing: "-1px" }}>
            Everything you need to grow
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          {[
            { icon: "🐙", title: "GitHub Integration", desc: "Connect GitHub in one click. Auto-import all repositories.", color: "#00d4ff" },
            { icon: "🤖", title: "AI Summaries", desc: "AI reads your code and generates human-readable project summaries.", color: "#a78bfa" },
            { icon: "🎯", title: "Smart Connections", desc: "Get matched with developers who have complementary skills.", color: "#34d399" },
            { icon: "💼", title: "Project Showcase", desc: "Beautiful profile pages showing your projects and tech stack.", color: "#f472b6" },
            { icon: "💬", title: "Direct Messaging", desc: "Message any developer directly without needing their email.", color: "#fb923c" },
            { icon: "🤝", title: "Collaboration", desc: "Send collaboration invites with project proposals.", color: "#f59e0b" },
          ].map(f => (
            <div key={f.title} style={{
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "16px", padding: "28px",
              transition: "transform 0.25s ease",
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-6px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{
                width: "48px", height: "48px", borderRadius: "12px",
                background: `${f.color}15`, border: `1px solid ${f.color}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "22px", marginBottom: "20px",
              }}>{f.icon}</div>
              <h3 style={{ fontSize: "17px", fontWeight: "700", color: "#f1f5f9", marginBottom: "10px" }}>{f.title}</h3>
              <p style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.7" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "48px 32px", maxWidth: "1100px", margin: "0 auto",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        borderTop: "1px solid rgba(255,255,255,0.06)", flexWrap: "wrap", gap: "16px",
      }}>
        <span style={{ fontWeight: "800" }}>⚡ TinDev <span style={{ color: "#334155", fontWeight: "400", fontSize: "13px" }}>© 2025</span></span>
        <div style={{ display: "flex", gap: "24px" }}>
          {["About", "Features", "GitHub", "Privacy"].map(l => (
            <a key={l} href="#" style={{ color: "#475569", fontSize: "13px", textDecoration: "none" }}>{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}