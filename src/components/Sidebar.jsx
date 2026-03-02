import { theme } from "../theme";
import { SECTIONS } from "../data/sections";

const NAV = [
  { id:"study", label:"Study Guide", icon:"📚" },
  { id:"quiz",  label:"Mock Exam",   icon:"🎯" },
  { id:"cheat", label:"Cheat Sheet", icon:"⚡" },
  { id:"prog",  label:"Progress",    icon:"📈" },
];

export default function Sidebar({ nav, setNav, sec, setSec, done, doneCount, totalTopics, saving }) {
  return (
    <div style={{ width:200, background:theme.surface, borderRight:`1px solid ${theme.border}`, display:"flex", flexDirection:"column", flexShrink:0 }}>
      <div style={{ padding:"18px 14px 12px" }}>
        <div style={{ fontSize:10, fontWeight:700, color:theme.accent, letterSpacing:2, marginBottom:3 }}>AWS SAA-C03</div>
        <div style={{ fontSize:15, fontWeight:800, lineHeight:1.3 }}>Ultimate<br/>Study App</div>
        {saving && <div style={{ fontSize:9, color:theme.green, marginTop:4 }}>● saved</div>}
      </div>

      <div style={{ padding:"0 6px" }}>
        {NAV.map(n => (
          <button key={n.id} onClick={() => setNav(n.id)} style={{ width:"100%", textAlign:"left", padding:"9px 10px", marginBottom:2, background:nav===n.id?`${theme.accent}22`:"transparent", border:`1px solid ${nav===n.id?theme.accent+"44":"transparent"}`, borderRadius:7, cursor:"pointer", color:nav===n.id?theme.accent2:theme.muted, fontSize:13, fontWeight:nav===n.id?600:400, display:"flex", alignItems:"center", gap:7 }}>
            <span>{n.icon}</span>{n.label}
          </button>
        ))}
      </div>

      {nav === "study" && (
        <div style={{ marginTop:8, padding:"0 6px 8px", borderTop:`1px solid ${theme.border}`, overflowY:"auto", flex:1 }}>
          <div style={{ fontSize:10, color:theme.muted, padding:"8px 6px 4px", letterSpacing:1, fontWeight:600 }}>SECTIONS</div>
          {SECTIONS.map((section, i) => (
            <button key={i} onClick={() => setSec(i)} style={{ width:"100%", textAlign:"left", padding:"7px 8px", background:sec===i?`${theme.accent}22`:"transparent", border:`1px solid ${sec===i?theme.accent+"33":"transparent"}`, borderRadius:6, cursor:"pointer", color:sec===i?theme.accent2:"#94a3b8", fontSize:11, display:"flex", gap:5, marginBottom:1, alignItems:"center" }}>
              <span>{section.icon}</span>
              <span style={{ fontWeight:sec===i?600:400 }}>{section.title}</span>
              {section.topics.every((_, ti) => done[`${i}-${ti}`]) && <span style={{ marginLeft:"auto", fontSize:10 }}>✅</span>}
            </button>
          ))}
        </div>
      )}

      <div style={{ padding:"10px 14px", borderTop:`1px solid ${theme.border}` }}>
        <div style={{ fontSize:10, color:theme.muted, marginBottom:4 }}>Topics reviewed</div>
        <div style={{ height:3, background:theme.border, borderRadius:2 }}>
          <div style={{ height:"100%", width:`${(doneCount/totalTopics)*100}%`, background:theme.accent, borderRadius:2, transition:"width 0.3s" }} />
        </div>
        <div style={{ fontSize:10, color:theme.muted, marginTop:3 }}>{doneCount}/{totalTopics}</div>
      </div>
    </div>
  );
}