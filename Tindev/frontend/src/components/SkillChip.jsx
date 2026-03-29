export default function SkillChip({ label, color = "#00d4ff" }) {
  return (
    <span style={{
      fontSize: "11px",
      padding: "3px 10px",
      borderRadius: "20px",
      border: `1px solid ${color}40`,
      color: color,
      background: `${color}10`,
      fontWeight: "600",
    }}>
      {label}
    </span>
  );
}