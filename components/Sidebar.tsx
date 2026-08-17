"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  const getLinkStyle = (path: string) => ({
    textDecoration: "none",
    color: pathname === path ? "#ffffff" : "#cbd5e1",
    fontWeight: 500,
    padding: "0.75rem 1rem",
    borderRadius: "0.5rem",
    backgroundColor: pathname === path ? "#3b82f6" : "transparent",
    transition: "all 0.2s ease-in-out",
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    whiteSpace: "nowrap" as const,
    overflow: "hidden",
  });

  return (
    <aside
      style={{
        width: collapsed ? "80px" : "240px",
        padding: "1.5rem 1rem",
        backgroundColor: "#1e293b",
        color: "white",
        transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        minHeight: "calc(100vh - 120px)",
        boxSizing: "border-box",
        borderRight: "1px solid #334155",
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
      }}
    >
      <div style={{ display: "flex", justifyContent: collapsed ? "center" : "flex-end" }}>
        <button
          onClick={() => setCollapsed((c) => !c)}
          id="sidebar-toggle-btn"
          style={{
            cursor: "pointer",
            background: "transparent",
            border: "none",
            color: "#94a3b8",
            padding: "0.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "0.375rem",
            transition: "background 0.2s, color 0.2s",
          }}
          onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "#334155"; e.currentTarget.style.color = "white"; }}
          onMouseOut={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#94a3b8"; }}
        >
          {collapsed ? "▶" : "◀ Collapse"}
        </button>
      </div>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
        }}
      >
        <Link href="/dashboard" id="nav-overview-link" style={getLinkStyle("/dashboard")}>
          <span style={{ fontSize: "1.25rem" }}>📊</span>
          {!collapsed && <span style={{ opacity: 1, transition: "opacity 0.2s 0.1s" }}>Overview</span>}
        </Link>
        <Link href="/dashboard/settings" id="nav-settings-link" style={getLinkStyle("/dashboard/settings")}>
          <span style={{ fontSize: "1.25rem" }}>⚙️</span>
          {!collapsed && <span style={{ opacity: 1, transition: "opacity 0.2s 0.1s" }}>Settings</span>}
        </Link>
      </nav>
    </aside>
  );
}
