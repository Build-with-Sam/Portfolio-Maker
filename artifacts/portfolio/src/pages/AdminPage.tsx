import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ADMIN_PASSWORD = "buildwithsam2025";
const ADMIN_HEADER = {
  "Content-Type": "application/json",
  "x-admin-password": ADMIN_PASSWORD,
};

interface Project {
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

const emptyForm = {
  title: "",
  tagline: "",
  description: "",
  tags: "",
  imageUrl: "",
  liveUrl: "",
  year: "",
  featured: false,
};

function Toast({ message, type, onDone }: { message: string; type: "green" | "red"; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 999,
        padding: "14px 24px",
        borderRadius: 10,
        fontSize: 14,
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 500,
        animation: "slideIn 0.3s ease",
        ...(type === "green"
          ? { background: "rgba(0,200,150,0.15)", border: "1px solid #00C896", color: "#00C896" }
          : { background: "rgba(255,80,80,0.1)", border: "1px solid #ff5050", color: "#ff5050" }),
      }}
    >
      {message}
    </div>
  );
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem("bws_auth") === "true");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [shake, setShake] = useState(false);

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [formHeading, setFormHeading] = useState("Add New Project");
  const [toast, setToast] = useState<{ message: string; type: "green" | "red" } | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      setProjects(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authed) fetchProjects();
  }, [authed]);

  const unlock = () => {
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem("bws_auth", "true");
      setAuthed(true);
    } else {
      setAuthError("Incorrect password");
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const logout = () => {
    sessionStorage.removeItem("bws_auth");
    setAuthed(false);
    setPassword("");
  };

  const clearForm = () => {
    setEditingId("");
    setForm(emptyForm);
    setFormHeading("Add New Project");
  };

  const editProject = (id: string) => {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    setEditingId(p.id);
    setFormHeading("Edit Project");
    setForm({
      title: p.title || "",
      tagline: p.tagline || "",
      description: p.description || "",
      tags: (p.tags || []).join(", "),
      imageUrl: p.imageUrl || "",
      liveUrl: p.liveUrl || "",
      year: p.year || "",
      featured: p.featured || false,
    });
  };

  const saveProject = async () => {
    setSaving(true);
    const data = {
      title: form.title,
      tagline: form.tagline,
      description: form.description,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      imageUrl: form.imageUrl,
      liveUrl: form.liveUrl,
      year: form.year,
      featured: form.featured,
    };
    try {
      const res = editingId
        ? await fetch(`/api/projects/${editingId}`, { method: "PUT", headers: ADMIN_HEADER, body: JSON.stringify(data) })
        : await fetch("/api/projects", { method: "POST", headers: ADMIN_HEADER, body: JSON.stringify(data) });
      if (res.ok) {
        setToast({ message: editingId ? "✓ Project updated!" : "✓ Project saved!", type: "green" });
        clearForm();
        fetchProjects();
      } else {
        setToast({ message: "Something went wrong. Try again.", type: "red" });
      }
    } catch {
      setToast({ message: "Something went wrong. Try again.", type: "red" });
    } finally {
      setSaving(false);
    }
  };

  const deleteProject = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE", headers: ADMIN_HEADER });
      if (res.ok) {
        setToast({ message: "Project deleted.", type: "green" });
        fetchProjects();
      } else {
        setToast({ message: "Something went wrong.", type: "red" });
      }
    } catch {
      setToast({ message: "Something went wrong.", type: "red" });
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "#080A0D",
    border: "1px solid rgba(255,255,255,0.07)",
    color: "#EDF2F7",
    padding: "12px 16px",
    borderRadius: 8,
    fontFamily: "'Inter', sans-serif",
    fontSize: 14,
    marginTop: 6,
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 12,
    letterSpacing: "2px",
    textTransform: "uppercase",
    color: "#6B7A90",
    fontWeight: 500,
    display: "block",
    marginTop: 16,
    fontFamily: "'Space Grotesk', sans-serif",
  };

  if (!authed) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#080A0D",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <style>{`
          @keyframes shake {
            0%,100% { transform: translateX(0); }
            25% { transform: translateX(-8px); }
            75% { transform: translateX(8px); }
          }
          @keyframes slideIn {
            from { transform: translateX(40px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
        `}</style>
        <div
          style={{
            background: "#0F1318",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 20,
            padding: 48,
            maxWidth: 400,
            width: "100%",
            textAlign: "center",
          }}
        >
          <img src="/logo.png" alt="Build With Sam" style={{ height: 64, marginBottom: 24 }} />
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 700, color: "#EDF2F7", marginBottom: 6 }}>
            Admin Panel
          </h1>
          <p style={{ fontSize: 14, color: "#6B7A90", marginBottom: 0 }}>Build With Sam</p>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && unlock()}
            style={{
              ...inputStyle,
              marginTop: 24,
              marginBottom: 0,
              textAlign: "center",
              animation: shake ? "shake 0.4s ease" : "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#00C896")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.07)")}
          />
          <button
            onClick={unlock}
            style={{
              width: "100%",
              background: "#00C896",
              color: "#080A0D",
              padding: 14,
              borderRadius: 10,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: 15,
              border: "none",
              cursor: "pointer",
              marginTop: 16,
            }}
          >
            Unlock
          </button>
          {authError && (
            <p style={{ fontSize: 13, color: "#ff5050", marginTop: 12 }}>{authError}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#080A0D", fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(40px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        input:focus, textarea:focus, select:focus { border-color: #00C896 !important; }
        .project-row:last-child { border-bottom: none !important; }
      `}</style>

      {/* Top bar */}
      <div
        style={{
          background: "#0F1318",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          padding: "16px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img src="/logo.png" alt="Logo" style={{ height: 32 }} />
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 700, color: "#EDF2F7" }}>
            Admin Panel
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Link
            to="/"
            target="_blank"
            style={{ fontSize: 14, color: "#6B7A90", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#EDF2F7")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#6B7A90")}
          >
            ← View Site
          </Link>
          <button
            onClick={logout}
            style={{
              fontSize: 13,
              padding: "7px 14px",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 6,
              background: "transparent",
              color: "#6B7A90",
              cursor: "pointer",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            Log Out
          </button>
        </div>
      </div>

      {/* Main grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: 32,
          padding: 32,
          maxWidth: 1200,
          margin: "0 auto",
        }}
        className="admin-grid"
      >
        {/* Left — project list */}
        <div
          style={{
            background: "#0F1318",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 16,
            padding: 24,
            alignSelf: "start",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 700, color: "#EDF2F7" }}>
              Projects
            </span>
            <button
              onClick={clearForm}
              style={{
                fontSize: 13,
                padding: "7px 14px",
                background: "#00C896",
                color: "#080A0D",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
              }}
            >
              + New
            </button>
          </div>

          {loading ? (
            <p style={{ color: "#6B7A90", fontSize: 14 }}>Loading…</p>
          ) : projects.length === 0 ? (
            <p style={{ color: "#6B7A90", fontSize: 14 }}>No projects yet.</p>
          ) : (
            projects.map((p) => (
              <div
                key={p.id}
                className="project-row"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "14px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#EDF2F7", marginBottom: 2 }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: "#6B7A90" }}>{p.year}</div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => editProject(p.id)}
                    style={{ fontSize: 12, padding: "6px 12px", borderRadius: 6, border: "1px solid #00C896", color: "#00C896", background: "transparent", cursor: "pointer" }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteProject(p.id, p.title)}
                    style={{ fontSize: 12, padding: "6px 12px", borderRadius: 6, border: "1px solid #ff5050", color: "#ff5050", background: "transparent", cursor: "pointer" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right — form */}
        <div
          style={{
            background: "#0F1318",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 16,
            padding: 32,
          }}
        >
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700, color: "#EDF2F7", marginBottom: 8 }}>
            {formHeading}
          </h2>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={labelStyle}>Title *</label>
            <input style={inputStyle} type="text" placeholder="App name" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} onFocus={(e) => (e.target.style.borderColor = "#00C896")} onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.07)")} />

            <label style={labelStyle}>Tagline</label>
            <input style={inputStyle} type="text" placeholder="One-line summary" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} onFocus={(e) => (e.target.style.borderColor = "#00C896")} onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.07)")} />

            <label style={labelStyle}>Description</label>
            <textarea
              style={{ ...inputStyle, resize: "vertical" }}
              rows={5}
              placeholder="Full project description..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              onFocus={(e) => (e.target.style.borderColor = "#00C896")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.07)")}
            />

            <label style={labelStyle}>Tags</label>
            <input style={inputStyle} type="text" placeholder="Mobile App, Firebase, iOS" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} onFocus={(e) => (e.target.style.borderColor = "#00C896")} onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.07)")} />

            <label style={labelStyle}>Image URL</label>
            <input style={inputStyle} type="text" placeholder="Paste image URL here" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} onFocus={(e) => (e.target.style.borderColor = "#00C896")} onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.07)")} />

            <label style={labelStyle}>Live App URL</label>
            <input style={inputStyle} type="text" placeholder="https://..." value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} onFocus={(e) => (e.target.style.borderColor = "#00C896")} onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.07)")} />

            <label style={labelStyle}>Year</label>
            <input style={inputStyle} type="text" placeholder="2024" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} onFocus={(e) => (e.target.style.borderColor = "#00C896")} onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.07)")} />

            <label style={{ ...labelStyle, display: "flex", alignItems: "center", gap: 10, marginTop: 20, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                style={{ width: 16, height: 16, accentColor: "#00C896", cursor: "pointer" }}
              />
              Featured on homepage
            </label>

            <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
              <button
                onClick={saveProject}
                disabled={saving || !form.title}
                style={{
                  padding: "12px 24px",
                  background: saving || !form.title ? "rgba(0,200,150,0.4)" : "#00C896",
                  color: "#080A0D",
                  border: "none",
                  borderRadius: 8,
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  cursor: saving || !form.title ? "not-allowed" : "pointer",
                  transition: "opacity 0.2s",
                }}
              >
                {saving ? "Saving…" : "Save Project"}
              </button>
              <button
                onClick={clearForm}
                style={{
                  padding: "12px 24px",
                  background: "transparent",
                  color: "#6B7A90",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 14,
                }}
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <Toast message={toast.message} type={toast.type} onDone={() => setToast(null)} />
      )}

      <style>{`
        @media (max-width: 768px) {
          .admin-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
