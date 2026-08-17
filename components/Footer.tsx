"use client";

export function Footer() {
  return (
    <footer
      style={{
        padding: "1.5rem 2rem",
        background: "#0f172a",
        color: "#94a3b8",
        textAlign: "center",
        fontSize: "0.875rem",
        borderTop: "1px solid #1e293b",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p style={{ margin: 0 }}>© 2026 SaaS App. All rights reserved.</p>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <span style={{ cursor: "pointer", transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = 'white'} onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}>Privacy Policy</span>
          <span style={{ cursor: "pointer", transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = 'white'} onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
