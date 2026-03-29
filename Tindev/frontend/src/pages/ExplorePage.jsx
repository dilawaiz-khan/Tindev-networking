import { useState } from "react";
import developers from "../data/developers";
import DeveloperCard from "../components/DeveloperCard";

export default function ExplorePage({ navigate }) {
  const [search, setSearch]           = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "React", "Python", "Node.js", "ML/AI", "Mobile", "DevOps"];

  const filteredDevs = developers.filter(dev => {
    const matchesFilter = activeFilter === "All" ||
      dev.skills.some(s => s.toLowerCase().includes(activeFilter.toLowerCase()));
    const matchesSearch = search === "" ||
      dev.name.toLowerCase().includes(search.toLowerCase()) ||
      dev.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#080c10", color: "#e2e8f0", fontFamily: "'Syne', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');`}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100, padding: "16px 24px",
        background: "rgba(8,12,16,0.95)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <button onClick={() => navigate("home")} style={{
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "50px", padding: "8px 18px", color: "#94a3b8",
          cursor: "pointer", fontSize: "13px",
        }}>← Home</button>
        <span style={{ fontWeight: "800" }}>⚡ TinDev</span>
        <button onClick={() => navigate("signup")} style={{
          background: "linear-gradient(135deg, #00d4ff, #a78bfa)", border: "none",
          borderRadius: "50px", padding: "8px 20px", fontWeight: "700",
          fontSize: "13px", cursor: "pointer", color: "#080c10",
        }}>Sign Up Free</button>
      </nav>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px" }}>

        {/* HEADER + SEARCH */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h1 style={{ fontSize: "52px", fontWeight: "800", color: "#f8fafc", letterSpacing: "-1.5px", marginBottom: "16px" }}>
            Explore Developers
          </h1>
          <p style={{ color: "#64748b", marginBottom: "32px" }}>
            {developers.length} developers ready to connect
          </p>
          <input
            type="text"
            placeholder="🔍  Search by name, skill, or technology..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: "100%", maxWidth: "560px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "50px", padding: "16px 24px",
              color: "#e2e8f0", fontSize: "15px", outline: "none",
            }}
          />
        </div>

        {/* FILTER CHIPS */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center", marginBottom: "40px" }}>
          {filters.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{
              padding: "8px 20px", borderRadius: "50px", cursor: "pointer",
              border: activeFilter === f ? "1px solid #00d4ff" : "1px solid rgba(255,255,255,0.1)",
              background: activeFilter === f ? "rgba(0,212,255,0.12)" : "rgba(255,255,255,0.03)",
              color: activeFilter === f ? "#00d4ff" : "#64748b",
              fontWeight: activeFilter === f ? "700" : "500", fontSize: "13px",
            }}>{f}</button>
          ))}
        </div>

        {/* RESULTS COUNT */}
        <p style={{ textAlign: "center", color: "#475569", fontSize: "13px", marginBottom: "28px" }}>
          Showing <span style={{ color: "#00d4ff", fontWeight: "700" }}>{filteredDevs.length}</span> developers
        </p>

        {/* CARDS GRID */}
        {filteredDevs.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "20px" }}>
            {filteredDevs.map(dev => <DeveloperCard key={dev.id} dev={dev} />)}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "80px", color: "#475569" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
            <p>No developers found. <button onClick={() => { setSearch(""); setActiveFilter("All"); }}
              style={{ color: "#00d4ff", background: "none", border: "none", cursor: "pointer" }}>
              Clear filters
            </button></p>
          </div>
        )}
      </div>
    </div>
  );
}