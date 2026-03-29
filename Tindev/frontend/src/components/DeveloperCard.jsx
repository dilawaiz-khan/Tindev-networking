import { useState } from "react";
import SkillChip from "./SkillChip";

export default function DeveloperCard({ dev }) {
  const [followed, setFollowed] = useState(false);

  return (
    <div style={{
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "16px",
      padding: "24px",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      transition: "transform 0.2s ease",
      cursor: "pointer",
    }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      {/* Avatar + Name + Match Score */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <div style={{
          width: "52px", height: "52px", borderRadius: "50%",
          background: `${dev.avatarColor}25`,
          border: `2px solid ${dev.avatarColor}60`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: "800", fontSize: "15px", color: dev.avatarColor,
        }}>
          {dev.avatar}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: "700", fontSize: "15px", color: "#f1f5f9" }}>{dev.name}</div>
          <div style={{ fontSize: "12px", color: "#64748b" }}>{dev.role}</div>
        </div>
        <div style={{
          background: `${dev.avatarColor}20`,
          border: `1px solid ${dev.avatarColor}40`,
          borderRadius: "20px", padding: "4px 10px",
          fontSize: "11px", fontWeight: "700", color: dev.avatarColor,
        }}>
          {dev.match}% match
        </div>
      </div>

      {/* Bio */}
      <p style={{
        margin: 0, fontSize: "13px", color: "#94a3b8", lineHeight: "1.6",
        borderLeft: `2px solid ${dev.avatarColor}40`, paddingLeft: "12px",
      }}>
        {dev.bio}
      </p>

      {/* Skill chips */}
      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
        {dev.skills.map(skill => (
          <SkillChip key={skill} label={skill} color={dev.avatarColor} />
        ))}
      </div>

      {/* Stats */}
      <div style={{
        display: "flex", justifyContent: "space-around",
        padding: "12px 0",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        {[
          { value: dev.projects, label: "Projects" },
          { value: dev.followers, label: "Followers" },
          { value: "⭐", label: "Top Rated" },
        ].map((stat, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontWeight: "700", fontSize: "16px", color: "#e2e8f0" }}>{stat.value}</div>
            <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Top project */}
      <div style={{ fontSize: "12px", color: "#64748b", display: "flex", gap: "6px" }}>
        <span style={{ color: "#00d4ff" }}>📁</span>
        <span>{dev.topProject}</span>
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "8px" }}>
        <button
          onClick={() => setFollowed(!followed)}
          style={{
            flex: 1, padding: "9px", borderRadius: "8px",
            border: followed ? `1px solid ${dev.avatarColor}60` : "none",
            background: followed ? "transparent" : `linear-gradient(135deg, ${dev.avatarColor}, ${dev.avatarColor}bb)`,
            color: followed ? dev.avatarColor : "#0a0a14",
            fontWeight: "700", fontSize: "13px", cursor: "pointer",
          }}
        >
          {followed ? "✓ Following" : "Follow"}
        </button>
        <button style={{
          padding: "9px 14px", borderRadius: "8px",
          border: "1px solid rgba(255,255,255,0.1)",
          background: "rgba(255,255,255,0.04)",
          color: "#94a3b8", fontSize: "13px", cursor: "pointer",
        }}>
          💬
        </button>
      </div>
    </div>
  );
}