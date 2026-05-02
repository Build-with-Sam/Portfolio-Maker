import { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import "./index.css";
import ProjectPage from "./pages/ProjectPage";
import AdminPage from "./pages/AdminPage";

function useIntersectionObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = document.querySelectorAll(".fade-in");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 200, 150, ${p.opacity})`;
        ctx.fill();
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const links = [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? "rgba(13,15,18,0.97)" : "#0D0F12",
        borderBottom: `1px solid ${scrolled ? "rgba(255,255,255,0.08)" : "var(--border)"}`,
        backdropFilter: scrolled ? "blur(12px)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
          }}
        >
          <img src="/logo.png" alt="Build With Sam Logo" style={{ height: 40, width: "auto" }} />
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: 17,
              color: "var(--text-primary)",
              letterSpacing: "-0.3px",
            }}
          >
            Build With Sam
          </span>
        </Link>

        <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              style={{
                color: "var(--text-secondary)",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: 15,
                fontFamily: "'Inter', sans-serif",
                transition: "color 0.2s",
                padding: 0,
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--text-primary)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-secondary)")}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#book")}
            className="btn btn-filled"
            style={{ padding: "10px 20px", fontSize: 14, border: "none" }}
          >
            Book a Call
          </button>
        </div>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 8,
            flexDirection: "column",
            gap: 5,
          }}
        >
          <span style={{ display: "block", width: 24, height: 2, background: "var(--text-primary)", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none" }} />
          <span style={{ display: "block", width: 24, height: 2, background: "var(--text-primary)", opacity: menuOpen ? 0 : 1, transition: "all 0.3s" }} />
          <span style={{ display: "block", width: 24, height: 2, background: "var(--text-primary)", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }} />
        </button>
      </div>

      {menuOpen && (
        <div style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border)", padding: "16px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              style={{
                color: "var(--text-secondary)",
                background: "none",
                border: "none",
                borderBottom: "1px solid var(--border)",
                cursor: "pointer",
                fontSize: 16,
                fontFamily: "'Inter', sans-serif",
                padding: "8px 0",
                textAlign: "left",
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#book")}
            className="btn btn-filled"
            style={{ textAlign: "center", marginTop: 4, border: "none" }}
          >
            Book a Call
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background: "var(--bg-dark)",
        paddingTop: 72,
      }}
    >
      <ParticleCanvas />
      <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 800, padding: "0 24px" }}>
        <img
          src="/logo.png"
          alt="Build With Sam"
          style={{ width: 120, height: "auto", marginBottom: 32, filter: "drop-shadow(0 0 40px rgba(0,200,150,0.25))" }}
          className="fade-in"
        />
        <h1
          className="fade-in"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(38px, 6vw, 64px)",
            fontWeight: 700,
            lineHeight: 1.1,
            color: "var(--text-primary)",
            marginBottom: 24,
            letterSpacing: "-1px",
          }}
        >
          I build apps that
          <br />
          <span style={{ background: "linear-gradient(135deg, var(--accent-green), var(--accent-blue))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            actually ship.
          </span>
        </h1>
        <p
          className="fade-in"
          style={{ color: "var(--text-secondary)", fontSize: "clamp(16px, 2.5vw, 19px)", lineHeight: 1.7, marginBottom: 40, maxWidth: 580, margin: "0 auto 40px" }}
        >
          Mobile app developer &amp; AI-powered builder.
          <br />
          From idea to App Store — fast, clean, and built to last.
        </p>
        <div className="fade-in" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" })} className="btn btn-outlined" style={{ border: "1.5px solid var(--accent-green)" }}>
            See My Work
          </button>
          <button onClick={() => document.querySelector("#book")?.scrollIntoView({ behavior: "smooth" })} className="btn btn-filled">
            Book a Free Call
          </button>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  return (
    <div style={{ background: "var(--bg-section)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "20px 24px" }}>
      <p
        className="fade-in"
        style={{ textAlign: "center", fontSize: 12, letterSpacing: "3px", color: "var(--text-muted)", textTransform: "uppercase", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500 }}
      >
        5+ apps shipped{" "}
        <span style={{ margin: "0 12px", color: "var(--accent-green)" }}>·</span>
        FlutterFlow certified{" "}
        <span style={{ margin: "0 12px", color: "var(--accent-green)" }}>·</span>
        Clients across 3 continents
      </p>
    </div>
  );
}

interface ApiProject {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl: string;
  featured: boolean;
  year: string;
}

function Work() {
  const [projects, setProjects] = useState<ApiProject[]>([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then(setProjects)
      .catch(() => {});
  }, []);

  return (
    <section id="work" style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <p className="section-label fade-in">Selected Work</p>
      <h2 className="section-heading fade-in" style={{ marginBottom: 56 }}>Apps I've Built</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
        {projects.map((project) => (
          <div
            key={project.id}
            className="fade-in"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden", transition: "box-shadow 0.3s ease, transform 0.3s ease" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 32px var(--accent-glow)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            <div style={{ width: "100%", paddingTop: "56.25%", position: "relative", borderBottom: "1px solid var(--border)", overflow: "hidden" }}>
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0,200,150,0.08), rgba(0,152,212,0.08))", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(0,200,150,0.1)", border: "1px solid rgba(0,200,150,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <rect x="5" y="2" width="14" height="20" rx="2" stroke="#00C896" strokeWidth="1.5"/>
                      <circle cx="12" cy="18" r="1" fill="#00C896"/>
                    </svg>
                  </div>
                </div>
              )}
            </div>
            <div style={{ padding: "24px" }}>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 8 }}>
                {project.title}
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 16, lineHeight: 1.6 }}>{project.tagline}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                {project.tags.map((tag) => (
                  <span key={tag} style={{ fontSize: 12, padding: "4px 10px", background: "rgba(0,200,150,0.06)", border: "1px solid rgba(0,200,150,0.25)", borderRadius: 20, color: "var(--accent-green)", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500 }}>
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                to={`/project/${project.id}`}
                style={{ color: "var(--accent-green)", textDecoration: "none", fontSize: 14, fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif", display: "inline-flex", alignItems: "center", gap: 4 }}
              >
                View Project →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { icon: "🚀", title: "MVP App Development", desc: "I take your idea from wireframe to live app in weeks, not months. Built with FlutterFlow for speed without compromise." },
    { icon: "🤖", title: "AI-Powered (Vibe) Coding", desc: "I use the latest AI tools to build features faster, smarter, and leaner — so your budget goes further." },
    { icon: "⚡", title: "FlutterFlow Consulting", desc: "Already building on FlutterFlow? I'll help you unblock, optimize, and ship with confidence." },
  ];

  return (
    <section id="services" style={{ background: "var(--bg-section)", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <p className="section-label fade-in">What I Do</p>
        <h2 className="section-heading fade-in" style={{ marginBottom: 56 }}>Services</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, marginBottom: 72 }}>
          {services.map((s, i) => (
            <div
              key={i}
              className="fade-in"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 32, transition: "border-color 0.3s, box-shadow 0.3s" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,200,150,0.3)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 24px var(--accent-glow)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <div style={{ width: 52, height: 52, background: "rgba(0,200,150,0.1)", border: "1px solid rgba(0,200,150,0.2)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 20 }}>
                {s.icon}
              </div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>{s.title}</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.7 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="fade-in" style={{ textAlign: "center", padding: "48px 32px", background: "rgba(0,200,150,0.04)", border: "1px solid rgba(0,200,150,0.15)", borderRadius: 20 }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 28, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
            Ready to build something?
          </h3>
          <p style={{ color: "var(--text-secondary)", fontSize: 16, marginBottom: 28, maxWidth: 500, margin: "0 auto 28px" }}>
            Every project starts with a conversation. Book a free 30-min discovery call — no pitch, no pressure.
          </p>
          <button onClick={() => document.querySelector("#book")?.scrollIntoView({ behavior: "smooth" })} className="btn btn-filled">
            Book a Free Call →
          </button>
        </div>
      </div>
    </section>
  );
}

function About() {
  const skills = ["FlutterFlow", "Vibe Coding", "Firebase", "Supabase", "UI/UX Design", "API Integration", "App Store Deployment", "Dart"];

  return (
    <section id="about" style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <p className="section-label fade-in">The Builder</p>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 64, alignItems: "center", marginTop: 16 }} className="about-grid">
        <div className="fade-in">
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, fontWeight: 700, color: "var(--text-primary)", marginBottom: 24, lineHeight: 1.2 }}>
            Who is Build With Sam?
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
            I'm Samuel, a mobile app developer based in Nigeria, building products for founders, startups, and businesses across the world. I specialize in FlutterFlow and vibe coding, a modern approach that combines no-code tools with AI assistance to ship apps faster than traditional development, without cutting corners on quality or design.
          </p>
          <p style={{ color: "var(--text-secondary)", fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
            When you work with me, you're not getting a factory. You're getting a focused builder who cares about your product, communicates clearly, and delivers what he promises.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {skills.map((skill) => (
              <span key={skill} style={{ fontSize: 13, padding: "7px 14px", background: "rgba(0,200,150,0.06)", border: "1px solid rgba(0,200,150,0.25)", borderRadius: 20, color: "var(--accent-green)", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500 }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="fade-in">
          <img
            src="/profile.jpg"
            alt="Samuel, Build With Sam"
            style={{ width: "100%", borderRadius: 16, objectFit: "cover", aspectRatio: "3/4", border: "1px solid var(--border)", display: "block" }}
          />
        </div>
      </div>
      <style>{`@media (max-width: 768px) { .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }`}</style>
    </section>
  );
}

function BookACall() {
  return (
    <section id="book" style={{ background: "var(--bg-section)", padding: "100px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <p className="section-label fade-in">Let's Talk</p>
        <h2 className="section-heading fade-in" style={{ marginBottom: 16 }}>Book a Free Discovery Call</h2>
        <p className="fade-in" style={{ color: "var(--text-secondary)", fontSize: 17, lineHeight: 1.7, marginBottom: 48, maxWidth: 560, margin: "0 auto 48px" }}>
          Tell me about your app idea. We'll spend 30 minutes talking through your vision, timeline, and what it takes to build it. Completely free, zero obligation.
        </p>
        <div className="fade-in" style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, minHeight: 650, overflow: "hidden" }}>
          <iframe
            src="https://calendly.com/buildwithsam03/30min"
            width="100%"
            height="700"
            frameBorder="0"
            style={{ display: "block", minHeight: 650 }}
            title="Book a call with Sam"
          />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "", budget: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("https://formspree.io/f/mlgzeqgy", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          budget: formData.budget,
          _subject: "New project inquiry — Build With Sam",
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <p className="section-label fade-in">Get in Touch</p>
      <h2 className="section-heading fade-in" style={{ marginBottom: 56 }}>Start a Project</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 64, alignItems: "start" }} className="contact-grid">
        <div className="fade-in">
          {submitted ? (
            <div style={{ padding: "40px", background: "rgba(0,200,150,0.07)", border: "1px solid rgba(0,200,150,0.3)", borderRadius: 16, textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 16, color: "var(--accent-green)" }}>✓</div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: "var(--accent-green)", marginBottom: 8 }}>
                Message received.
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: 16 }}>
                I'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {error && (
                <div style={{ padding: "12px 16px", background: "rgba(255,80,80,0.08)", border: "1px solid rgba(255,80,80,0.25)", borderRadius: 8, color: "#ff6b6b", fontSize: 14 }}>
                  {error}
                </div>
              )}
              <div>
                <label style={{ display: "block", fontSize: 13, color: "var(--text-muted)", marginBottom: 8, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "0.5px", textTransform: "uppercase" }}>Name</label>
                <input type="text" placeholder="Your name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, color: "var(--text-muted)", marginBottom: 8, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "0.5px", textTransform: "uppercase" }}>Email</label>
                <input type="email" placeholder="your@email.com" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, color: "var(--text-muted)", marginBottom: 8, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "0.5px", textTransform: "uppercase" }}>Tell me about your app</label>
                <textarea rows={5} placeholder="Describe your app idea, goals, and timeline..." required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} style={{ resize: "vertical" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, color: "var(--text-muted)", marginBottom: 8, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "0.5px", textTransform: "uppercase" }}>Estimated Budget</label>
                <div style={{ position: "relative" }}>
                  <select value={formData.budget} onChange={(e) => setFormData({ ...formData, budget: e.target.value })} required style={{ paddingRight: 40 }}>
                    <option value="" disabled>Select a range</option>
                    <option value="2000-5000">$2,000 – $5,000</option>
                    <option value="5000-10000">$5,000 – $10,000</option>
                    <option value="10000plus">$10,000+</option>
                    <option value="custom">Custom pricing</option>
                  </select>
                  <div style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "var(--text-muted)" }}>▾</div>
                </div>
              </div>
              <button type="submit" className="btn btn-filled" disabled={loading} style={{ marginTop: 8, opacity: loading ? 0.7 : 1, border: "none" }}>
                {loading ? "Sending..." : "Send Message →"}
              </button>
            </form>
          )}
        </div>

        <div className="fade-in" style={{ paddingTop: 8 }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: "var(--text-primary)", marginBottom: 24 }}>
            Or reach me directly
          </h3>
          <a
            href="mailto:buildwithsam03@gmail.com"
            style={{ display: "block", color: "var(--accent-green)", textDecoration: "none", fontSize: 16, fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif", marginBottom: 40, padding: "16px 20px", background: "rgba(0,200,150,0.05)", border: "1px solid rgba(0,200,150,0.15)", borderRadius: 10, transition: "background 0.2s" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(0,200,150,0.1)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(0,200,150,0.05)")}
          >
            buildwithsam03@gmail.com
          </a>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { name: "Twitter / X", href: "https://twitter.com/" },
              { name: "LinkedIn", href: "https://linkedin.com/" },
              { name: "GitHub", href: "https://github.com/" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, textDecoration: "none", color: "var(--text-secondary)", fontSize: 15, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500, transition: "border-color 0.2s, color 0.2s" }}
                onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(0,200,150,0.3)"; el.style.color = "var(--text-primary)"; }}
                onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; el.style.color = "var(--text-secondary)"; }}
              >
                {social.name}
                <span style={{ color: "var(--accent-green)" }}>→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; } }`}</style>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "var(--bg-section)", borderTop: "1px solid var(--accent-green)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }} className="footer-inner">
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <img src="/logo.png" alt="Build With Sam" style={{ height: 36 }} />
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 16, color: "var(--text-primary)" }}>
            Build With Sam
          </span>
        </Link>
        <div style={{ display: "flex", gap: 28 }}>
          {[["Work", "#work"], ["Services", "#services"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => (
            <a
              key={href}
              href={href}
              style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: 14, fontFamily: "'Inter', sans-serif", transition: "color 0.2s" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--text-secondary)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
            >
              {label}
            </a>
          ))}
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: 13, fontFamily: "'Inter', sans-serif" }}>
          © 2025 Build With Sam. All rights reserved.
        </p>
      </div>
      <style>{`@media (max-width: 768px) { .footer-inner { flex-direction: column; text-align: center; } }`}</style>
    </footer>
  );
}

function Testimonials() {
  return (
    <section
      id="testimonials"
      style={{ background: "var(--bg-section)", padding: "100px 24px" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="fade-in" style={{ marginBottom: 56 }}>
          <p className="section-label">Client Testimonials</p>
          <h2 className="section-heading">What Clients Say</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 16, marginTop: 16, maxWidth: 480 }}>
            Don't take my word for it — hear directly from people who've worked with me.
          </p>
        </div>

        <div
          className="fade-in"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 32,
            alignItems: "start",
          }}
        >
          {/* VocalVideo testimonial */}
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 20,
              padding: 28,
              transition: "border-color 0.3s, box-shadow 0.3s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,200,150,0.3)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 32px var(--accent-glow)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            <p className="section-label" style={{ marginBottom: 16 }}>Video Testimonial</p>
            <div style={{ borderRadius: 12, overflow: "hidden" }}>
              <div style={{ position: "relative", width: "100%", height: 0, paddingTop: "177.78%", overflow: "hidden" }}>
                <iframe
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  width="100%"
                  frameBorder="0"
                  name="vocalvideo_180444"
                  scrolling="no"
                  sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                  src="https://vocalvideo.com/embed/v1/videos/180444"
                  title="Client Testimonial — Vocal Video"
                  style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", zIndex: 1, background: "transparent" }}
                />
              </div>
            </div>
          </div>

          {/* YouTube testimonial */}
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 20,
              padding: 28,
              transition: "border-color 0.3s, box-shadow 0.3s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,200,150,0.3)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 32px var(--accent-glow)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            <p className="section-label" style={{ marginBottom: 16 }}>Video Testimonial</p>
            <div style={{ position: "relative", width: "100%", height: 0, paddingTop: "56.25%", borderRadius: 12, overflow: "hidden", background: "var(--bg-dark)" }}>
              <iframe
                src="https://www.youtube.com/embed/-7el_YxBHjY"
                title="Client Testimonial"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", borderRadius: 12 }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  useIntersectionObserver();
  return (
    <>
      <main>
        <Hero />
        <TrustBar />
        <Work />
        <Services />
        <Testimonials />
        <About />
        <BookACall />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/project/:id" element={<ProjectPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}
