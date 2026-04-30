import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--bg-dark)",
          color: "var(--text-primary)",
          fontFamily: "'Space Grotesk', sans-serif",
          gap: 24,
          padding: "0 24px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: 48 }}>404</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 18 }}>
          Project not found.
        </p>
        <Link
          to="/"
          style={{
            color: "var(--accent-green)",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: 16,
          }}
        >
          ← Back to portfolio
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg-dark)",
        color: "var(--text-primary)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Back nav */}
      <div
        style={{
          position: "sticky",
          top: 0,
          background: "rgba(13,15,18,0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--border)",
          zIndex: 100,
          padding: "0 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: "var(--text-secondary)",
              textDecoration: "none",
              fontSize: 14,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--text-primary)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--text-secondary)")
            }
          >
            ← Back to portfolio
          </Link>
          <Link to="/">
            <img src="/logo.png" alt="Build With Sam" style={{ height: 36 }} />
          </Link>
        </div>
      </div>

      <div
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          padding: "64px 24px 100px",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: 56 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: 12,
                  padding: "5px 12px",
                  background: "rgba(0,200,150,0.06)",
                  border: "1px solid rgba(0,200,150,0.25)",
                  borderRadius: 20,
                  color: "var(--accent-green)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 500,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: 20,
              lineHeight: 1.1,
            }}
          >
            {project.name}
          </h1>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: 18,
              lineHeight: 1.7,
              maxWidth: 680,
            }}
          >
            {project.fullDesc}
          </p>
        </div>

        {/* Image/Video gallery */}
        {(project.images.length > 0 || project.videos.length > 0) ? (
          <div style={{ marginBottom: 64 }}>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 20,
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: 20,
              }}
            >
              Gallery
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 16,
              }}
            >
              {project.videos.map((src, i) => (
                <video
                  key={i}
                  src={src}
                  controls
                  style={{
                    width: "100%",
                    borderRadius: 12,
                    border: "1px solid var(--border)",
                    background: "var(--bg-card)",
                  }}
                />
              ))}
              {project.images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${project.name} screenshot ${i + 1}`}
                  style={{
                    width: "100%",
                    borderRadius: 12,
                    border: "1px solid var(--border)",
                    objectFit: "cover",
                    aspectRatio: "16/10",
                  }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div
            style={{
              marginBottom: 64,
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: "60px 32px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                background: "rgba(0,200,150,0.08)",
                border: "1px solid rgba(0,200,150,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="#00C896" strokeWidth="1.5"/>
                <circle cx="8.5" cy="8.5" r="1.5" fill="#00C896"/>
                <path d="M3 15l5-5 4 4 3-3 6 6" stroke="#00C896" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: 14, fontFamily: "'Space Grotesk', sans-serif" }}>
              Project screenshots &amp; demo coming soon
            </p>
          </div>
        )}

        {/* Key highlights */}
        <div style={{ marginBottom: 64 }}>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 20,
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: 20,
            }}
          >
            Key Features
          </h2>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {project.highlights.map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 14,
                  padding: "16px 20px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                }}
              >
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: "rgba(0,200,150,0.15)",
                    border: "1px solid rgba(0,200,150,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: 11,
                    color: "var(--accent-green)",
                    fontWeight: 700,
                    marginTop: 1,
                  }}
                >
                  ✓
                </span>
                <span style={{ color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.5 }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          style={{
            padding: "40px 32px",
            background: "rgba(0,200,150,0.04)",
            border: "1px solid rgba(0,200,150,0.15)",
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: 8,
              }}
            >
              Want something like this?
            </h3>
            <p style={{ color: "var(--text-secondary)", fontSize: 15 }}>
              Let's talk about your idea and what it takes to build it.
            </p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link to="/#contact" className="btn btn-outlined">
              Start a Project
            </Link>
            <Link to="/#book" className="btn btn-filled">
              Book a Free Call →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
