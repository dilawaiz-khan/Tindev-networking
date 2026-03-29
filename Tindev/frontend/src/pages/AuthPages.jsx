import { useState, useEffect, useRef } from "react";

// ── STYLES ──────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        #060a14;
    --bg2:       #090e1c;
    --surface:   rgba(12, 20, 44, 0.75);
    --surface2:  rgba(18, 28, 58, 0.5);
    --border:    rgba(64, 140, 255, 0.15);
    --border-h:  rgba(64, 140, 255, 0.4);
    --blue:      #408cff;
    --cyan:      #00d4ff;
    --purple:    #9d6fff;
    --pink:      #ff6bcb;
    --green:     #00ffb3;
    --text:      #ddeeff;
    --text-2:    #6a90c0;
    --text-3:    #2e4a72;
    --grad-btn:  linear-gradient(135deg, #1a6fff 0%, #7b35ed 100%);
    --grad-cyan: linear-gradient(135deg, #00d4ff 0%, #408cff 100%);
    --shadow-blue: 0 0 32px rgba(64,140,255,0.25);
  }

  body { font-family: 'Outfit', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; }

  /* CANVAS BACKGROUND */
  #bg-canvas { position: fixed; inset: 0; z-index: 0; }

  /* RADIAL GLOWS */
  .glow-bg {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background:
      radial-gradient(ellipse 70% 55% at 15% 25%, rgba(26,111,255,0.1) 0%, transparent 65%),
      radial-gradient(ellipse 55% 45% at 85% 75%, rgba(155,80,255,0.09) 0%, transparent 65%),
      radial-gradient(ellipse 45% 35% at 50% 50%, rgba(0,212,255,0.04) 0%, transparent 60%);
  }

  /* WRAPPER */
  .auth-root {
    position: relative; z-index: 1; min-height: 100vh;
    display: flex; flex-direction: column;
  }

  /* NAV */
  .nav {
    display: flex; align-items: center; justify-content: space-between;
    padding: 18px 48px;
    border-bottom: 1px solid var(--border);
    background: rgba(6,10,20,0.6);
    backdrop-filter: blur(16px);
  }
  .nav-logo {
    display: flex; align-items: center; gap: 10px;
    font-size: 1.35rem; font-weight: 800; letter-spacing: -0.5px; color: var(--text);
    cursor: default;
  }
  .nav-logo-box {
    width: 34px; height: 34px; border-radius: 9px;
    background: var(--grad-btn);
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem; box-shadow: var(--shadow-blue);
  }
  .nav-logo em { font-style: normal; color: var(--cyan); }
  .nav-pill {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.65rem; padding: 4px 12px; border-radius: 20px;
    border: 1px solid var(--border); color: var(--text-2);
    background: var(--surface2); letter-spacing: 0.3px;
  }

  /* MAIN */
  .auth-main {
    flex: 1; display: flex; align-items: center; justify-content: center;
    padding: 40px 20px;
  }

  /* CARD */
  .auth-card {
    width: 100%; max-width: 480px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 24px;
    padding: 48px 44px;
    backdrop-filter: blur(24px);
    box-shadow:
      0 0 0 1px rgba(255,255,255,0.04) inset,
      0 32px 80px rgba(0,0,0,0.5),
      0 0 60px rgba(26,111,255,0.08);
    position: relative; overflow: hidden;
    animation: cardIn 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }
  @keyframes cardIn {
    from { opacity: 0; transform: translateY(24px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  .card-top-line {
    position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, transparent, var(--blue), var(--cyan), var(--purple), transparent);
  }
  .card-corner-glow {
    position: absolute; top: -60px; right: -60px;
    width: 180px; height: 180px; border-radius: 50%;
    background: radial-gradient(circle, rgba(64,140,255,0.12) 0%, transparent 65%);
    pointer-events: none;
  }

  /* LOGO IN CARD */
  .card-logo {
    display: flex; align-items: center; justify-content: center; gap: 8px;
    margin-bottom: 28px;
    font-size: 1.2rem; font-weight: 800; color: var(--text);
  }
  .card-logo-icon {
    width: 30px; height: 30px; border-radius: 8px;
    background: var(--grad-btn);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.85rem; box-shadow: var(--shadow-blue);
  }
  .card-logo em { font-style: normal; color: var(--cyan); }

  /* HEADING */
  .card-heading { font-size: 1.75rem; font-weight: 800; line-height: 1.2; letter-spacing: -0.5px; margin-bottom: 6px; }
  .card-sub { font-size: 0.84rem; color: var(--text-2); margin-bottom: 28px; line-height: 1.5; }

  /* GITHUB BUTTON */
  .btn-github {
    width: 100%; display: flex; align-items: center; justify-content: center; gap: 10px;
    padding: 13px 20px; border-radius: 12px;
    background: rgba(22,28,48,0.9);
    border: 1px solid rgba(255,255,255,0.14);
    color: var(--text); font-family: 'Outfit', sans-serif;
    font-size: 0.93rem; font-weight: 600; cursor: pointer;
    transition: all 0.25s ease;
    box-shadow: 0 2px 8px rgba(0,0,0,0.4);
  }
  .btn-github:hover {
    border-color: rgba(255,255,255,0.28);
    background: rgba(30,38,65,0.95);
    box-shadow: 0 0 20px rgba(255,255,255,0.06), 0 4px 16px rgba(0,0,0,0.5);
    transform: translateY(-1px);
  }
  .btn-github:active { transform: translateY(0); }
  .gh-icon { width: 20px; height: 20px; fill: var(--text); flex-shrink: 0; }

  /* DIVIDER */
  .divider {
    display: flex; align-items: center; gap: 12px; margin: 20px 0;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem; color: var(--text-3); letter-spacing: 1px;
  }
  .divider::before, .divider::after {
    content: ''; flex: 1; height: 1px; background: var(--border);
  }

  /* FLOATING LABEL FIELDS */
  .field { position: relative; margin-bottom: 16px; }
  .field-label {
    position: absolute; left: 16px; top: 50%; transform: translateY(-50%);
    font-size: 0.86rem; color: var(--text-2); pointer-events: none;
    transition: all 0.2s ease; background: transparent;
    font-weight: 500;
  }
  .field-input {
    width: 100%; padding: 14px 16px 14px 16px;
    background: rgba(8,14,30,0.7);
    border: 1px solid var(--border);
    border-radius: 12px; outline: none;
    color: var(--text); font-family: 'JetBrains Mono', monospace;
    font-size: 0.88rem; transition: all 0.22s ease;
  }
  .field-input::placeholder { color: transparent; }
  .field-input:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(64,140,255,0.12); background: rgba(10,18,40,0.9); }
  .field-input:focus + .field-label,
  .field-input:not(:placeholder-shown) + .field-label {
    top: 0px; font-size: 0.72rem; color: var(--blue);
    background: var(--bg2); padding: 0 6px; left: 10px;
    transform: translateY(-50%);
  }
  .field-eye {
    position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
    background: none; border: none; cursor: pointer; color: var(--text-3);
    display: flex; align-items: center; padding: 4px; transition: color 0.2s;
  }
  .field-eye:hover { color: var(--blue); }
  .field-row { display: flex; gap: 12px; }
  .field-row .field { flex: 1; margin-bottom: 16px; }

  /* FORGOT */
  .forgot-row { display: flex; justify-content: flex-end; margin-top: -8px; margin-bottom: 20px; }
  .forgot-link { font-size: 0.78rem; color: var(--blue); text-decoration: none; font-weight: 600; transition: color 0.2s; }
  .forgot-link:hover { color: var(--cyan); }

  /* PRIMARY BUTTON */
  .btn-primary {
    width: 100%; padding: 14px 20px; border-radius: 12px; border: none; cursor: pointer;
    background: var(--grad-btn); color: #fff;
    font-family: 'Outfit', sans-serif; font-size: 0.94rem; font-weight: 700;
    letter-spacing: 0.2px; transition: all 0.25s ease;
    box-shadow: 0 0 24px rgba(26,111,255,0.35), 0 4px 16px rgba(0,0,0,0.4);
    display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 20px;
  }
  .btn-primary:hover {
    box-shadow: 0 0 40px rgba(26,111,255,0.55), 0 4px 20px rgba(0,0,0,0.5);
    transform: translateY(-1px);
  }
  .btn-primary:active { transform: translateY(0); }
  .btn-arrow { display: inline-block; transition: transform 0.2s; }
  .btn-primary:hover .btn-arrow { transform: translateX(4px); }

  /* BOTTOM LINK */
  .bottom-link { text-align: center; font-size: 0.82rem; color: var(--text-2); }
  .bottom-link a { color: var(--blue); font-weight: 600; text-decoration: none; transition: color 0.2s; }
  .bottom-link a:hover { color: var(--cyan); }

  /* TERMS */
  .terms-text { font-size: 0.73rem; color: var(--text-3); text-align: center; margin-bottom: 18px; line-height: 1.5; }
  .terms-text a { color: var(--text-2); text-decoration: underline; transition: color 0.2s; }
  .terms-text a:hover { color: var(--blue); }

  /* GITHUB BADGE */
  .gh-badge {
    display: inline-flex; align-items: center; gap: 6px;
    font-family: 'JetBrains Mono', monospace; font-size: 0.7rem;
    color: var(--cyan); background: rgba(0,212,255,0.07);
    border: 1px solid rgba(0,212,255,0.2); border-radius: 20px;
    padding: 3px 12px; margin-bottom: 14px;
  }
  .gh-badge-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); animation: blink 2s infinite; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

  /* FOOTER */
  footer {
    text-align: center; padding: 18px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.68rem; color: var(--text-3);
    border-top: 1px solid var(--border);
  }
  footer span { color: var(--cyan); }

  /* RESPONSIVE */
  @media (max-width: 560px) {
    .nav { padding: 14px 18px; }
    .auth-card { padding: 36px 24px; border-radius: 18px; }
    .card-heading { font-size: 1.45rem; }
    .field-row { flex-direction: column; gap: 0; }
  }

  /* PAGE TRANSITION */
  .page-enter { animation: pageIn 0.38s cubic-bezier(0.22,1,0.36,1) both; }
  @keyframes pageIn {
    from { opacity: 0; transform: translateX(20px); }
    to   { opacity: 1; transform: translateX(0); }
  }
`;

// ── GITHUB SVG ───────────────────────────────────────────────────────────────
const GithubIcon = () => (
  <svg className="gh-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const EyeIcon = ({ open }) => (
  <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    {open ? (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </>
    ) : (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
        <line x1="1" y1="1" x2="23" y2="23"/>
      </>
    )}
  </svg>
);

// ── ANIMATED BACKGROUND ──────────────────────────────────────────────────────
export function AnimatedBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;
    let W, H;
    const dots = [];

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 55; i++) {
      dots.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        color: Math.random() > 0.5 ? "#408cff" : "#9d6fff",
        alpha: Math.random() * 0.6 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.save();

      // Draw connections
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(64,140,255,${(1 - dist / 140) * 0.12})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw dots
      dots.forEach((d) => {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.color.replace(")", `,${d.alpha})`).replace("rgb", "rgba").replace("#408cff", `rgba(64,140,255,${d.alpha})`).replace("#9d6fff", `rgba(157,111,255,${d.alpha})`);
        ctx.fill();
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > W) d.vx *= -1;
        if (d.y < 0 || d.y > H) d.vy *= -1;
      });

      ctx.restore();
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={canvasRef} id="bg-canvas" />;
}

// ── FLOATING FIELD ───────────────────────────────────────────────────────────
function Field({ label, type = "text", value, onChange, autoComplete }) {
  const [show, setShow] = useState(false);
  const isPass = type === "password";
  const inputType = isPass ? (show ? "text" : "password") : type;
  return (
    <div className="field">
      <input
        className="field-input"
        type={inputType}
        placeholder={label}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        style={isPass ? { paddingRight: 44 } : {}}
      />
      <label className="field-label">{label}</label>
      {isPass && (
        <button className="field-eye" type="button" onClick={() => setShow(s => !s)}>
          <EyeIcon open={show} />
        </button>
      )}
    </div>
  );
}

// ── LOGO ─────────────────────────────────────────────────────────────────────
function Logo({ size = "card" }) {
  return size === "nav" ? (
    <div className="nav-logo">
      <div className="nav-logo-box">⚡</div>
      Tin<em>Dev</em>
    </div>
  ) : (
    <div className="card-logo">
      <div className="card-logo-icon">⚡</div>
      Tin<em>Dev</em>
    </div>
  );
}

// ── LOGIN PAGE ────────────────────────────────────────────────────────────────
function LoginPage({ onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="auth-card page-enter">
      <div className="card-top-line" />
      <div className="card-corner-glow" />
      <Logo />
      <h1 className="card-heading">Welcome back 👋</h1>
      <p className="card-sub">Sign in to your DevMesh account to continue building</p>

      <button className="btn-github">
        <GithubIcon />
        Login with GitHub
      </button>

      <div className="divider">OR</div>

      <Field label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
      <Field label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" />

      <div className="forgot-row">
        <a href="#" className="forgot-link">Forgot password?</a>
      </div>

      <button className="btn-primary">
        Sign In <span className="btn-arrow">→</span>
      </button>

      <p className="bottom-link">
        Don't have an account?{" "}
        <a href="#" onClick={e => { e.preventDefault(); onSwitch("signup"); }}>
          Create one free
        </a>
      </p>
    </div>
  );
}

// ── SIGNUP PAGE ───────────────────────────────────────────────────────────────
function SignupPage({ onSwitch }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }));

  return (
    <div className="auth-card page-enter">
      <div className="card-top-line" />
      <div className="card-corner-glow" />
      <Logo />

      <div className="gh-badge">
        <span className="gh-badge-dot" /> GitHub-powered profiles
      </div>

      <h1 className="card-heading">Create your<br />AI Developer Profile</h1>
      <p className="card-sub">Connect GitHub to auto-import your repos and let AI build your profile</p>

      <button className="btn-github">
        <GithubIcon />
        Sign up with GitHub — Recommended
      </button>

      <div className="divider">OR</div>

      <div className="field-row">
        <Field label="Full Name" value={form.name} onChange={set("name")} autoComplete="name" />
      </div>
      <Field label="Email Address" type="email" value={form.email} onChange={set("email")} autoComplete="email" />
      <Field label="Password" type="password" value={form.password} onChange={set("password")} autoComplete="new-password" />
      <Field label="Confirm Password" type="password" value={form.confirm} onChange={set("confirm")} autoComplete="new-password" />

      <p className="terms-text">
        By creating an account you agree to our{" "}
        <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
      </p>

      <button className="btn-primary">
        Create Account <span className="btn-arrow">→</span>
      </button>

      <p className="bottom-link">
        Already have an account?{" "}
        <a href="#" onClick={e => { e.preventDefault(); onSwitch("login"); }}>
          Sign in
        </a>
      </p>
    </div>
  );
}

// ── ROOT APP ─────────────────────────────────────────────────────────────────
export default function AuthPages({ defaultPage = "login", navigate }) {
  const [page, setPage] = useState("login");

  return (
    <>
      <style>{styles}</style>
      <AnimatedBg />
      <div className="glow-bg" />

      <div className="auth-root">
        <nav className="nav">
          <Logo size="nav" />
          <div className="nav-pill">// beta v0.1</div>
           <button
    onClick={() => navigate("home")}
    style={{
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: "50px",
      padding: "8px 18px",
      color: "#94a3b8",
      cursor: "pointer",
      fontSize: "13px"
    }}
  >
    ← Home
  </button>
        </nav>

        <main className="auth-main">
          {page === "login"
            ? <LoginPage onSwitch={setPage} />
            : <SignupPage onSwitch={setPage} />}
        </main>

        <footer>
          © 2025 DevMesh &nbsp;·&nbsp; AI-Powered Developer Networking
          &nbsp;|&nbsp; <span>FYP Project</span>
        </footer>
      </div>
    </>
  );
}
