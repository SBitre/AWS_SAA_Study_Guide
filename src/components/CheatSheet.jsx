import { useState } from "react";
import { theme } from "../theme";
import { CHEATSHEET } from "../data/cheatsheet";

export default function CheatSheet() {
  const [search, setSearch] = useState("");

  const filtered = CHEATSHEET.filter(c =>
    c.trigger.toLowerCase().includes(search.toLowerCase()) ||
    c.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding:"28px 36px", maxWidth:900 }}>
      <div style={{ fontSize:22, fontWeight:800, marginBottom:6 }}>⚡ Decision Cheat Sheet</div>
      <div style={{ color:theme.muted, marginBottom:20, fontSize:13 }}>{CHEATSHEET.length} exam patterns. See trigger → know answer.</div>

      <div style={{ position:"relative", marginBottom:20 }}>
        <input
          placeholder="Search triggers or services..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ width:"100%", padding:"11px 16px 11px 36px", background:theme.card, border:`1px solid ${theme.border}`, borderRadius:9, color:theme.text, fontSize:13, outline:"none", boxSizing:"border-box" }}
        />
        <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:theme.muted }}>🔍</span>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
        {filtered.map((c, i) => (
          <div key={i} style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:9, padding:"12px 14px" }}>
            <div style={{ fontSize:10, color:theme.muted, fontWeight:700, letterSpacing:0.8, marginBottom:3 }}>IF YOU SEE:</div>
            <div style={{ fontSize:12.5, color:theme.text, fontWeight:500, lineHeight:1.4, marginBottom:7 }}>{c.trigger}</div>
            <div style={{ fontSize:10, color:theme.accent, fontWeight:700, letterSpacing:0.8, marginBottom:2 }}>→ THINK:</div>
            <div style={{ fontSize:12.5, color:theme.accent2, fontWeight:600, lineHeight:1.4 }}>{c.answer}</div>
          </div>
        ))}
      </div>
    </div>
  );
}