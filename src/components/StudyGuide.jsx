import { theme } from "../theme";
import { SECTIONS } from "../data/sections";

export default function StudyGuide({ sec, setSec, open, setOpen, done, markDone }) {
  const section = SECTIONS[sec];

  return (
    <div style={{ padding:"28px 36px", maxWidth:820 }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:24 }}>
        <span style={{ fontSize:28 }}>{section.icon}</span>
        <div>
          <div style={{ fontSize:20, fontWeight:800 }}>{section.title}</div>
          <div style={{ fontSize:12, color:theme.muted }}>Click a topic to expand · Progress saves to browser</div>
        </div>
      </div>

      {section.topics.map((topic, ti) => {
        const k = `${sec}-${ti}`;
        const isOpen = open[k] !== false;
        return (
          <div key={ti} style={{ background:theme.card, border:`1px solid ${done[k]?theme.accent+"44":theme.border}`, borderRadius:10, marginBottom:12, overflow:"hidden" }}>
            <button onClick={() => { setOpen(p => ({...p,[k]:!isOpen})); markDone(k); }}
              style={{ width:"100%", padding:"14px 18px", background:"transparent", border:"none", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:done[k]?theme.green:theme.muted, flexShrink:0, transition:"background 0.3s" }} />
                <span style={{ fontSize:14, fontWeight:700, color:done[k]?theme.accent2:theme.text }}>{topic.heading}</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                {done[k] && <span style={{ fontSize:10, color:theme.green, fontWeight:600 }}>reviewed</span>}
                <span style={{ color:theme.muted, transform:isOpen?"rotate(180deg)":"rotate(0)", transition:"0.2s" }}>▾</span>
              </div>
            </button>
            {isOpen && (
              <div style={{ padding:"4px 18px 18px", borderTop:`1px solid ${theme.border}` }}>
                {topic.body.split('\n').map((line, li) => {
                  if (!line.trim()) return <div key={li} style={{ height:6 }} />;
                  const parts = line.split(/(\*\*.*?\*\*)/g);
                  return (
                    <p key={li} style={{ margin:"3px 0", fontSize:13.5, lineHeight:1.8, color:"#cbd5e1" }}>
                      {parts.map((p, pi) =>
                        p.startsWith('**') && p.endsWith('**')
                          ? <strong key={pi} style={{ color:"#e2e8f0" }}>{p.slice(2,-2)}</strong>
                          : p
                      )}
                    </p>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      <div style={{ display:"flex", gap:10, marginTop:20 }}>
        <button onClick={() => setSec(p => Math.max(0, p-1))} disabled={sec===0}
          style={{ flex:1, padding:"11px", background:sec===0?theme.surface:theme.surface2, border:`1px solid ${theme.border}`, borderRadius:8, cursor:sec===0?"default":"pointer", color:sec===0?theme.muted:theme.text, fontWeight:600, fontSize:13 }}>
          ← Prev
        </button>
        <button onClick={() => setSec(p => Math.min(SECTIONS.length-1, p+1))} disabled={sec===SECTIONS.length-1}
          style={{ flex:1, padding:"11px", background:sec===SECTIONS.length-1?theme.surface:`linear-gradient(135deg,${theme.accent},${theme.accent2})`, border:"none", borderRadius:8, cursor:sec===SECTIONS.length-1?"default":"pointer", color:"white", fontWeight:700, fontSize:13 }}>
          Next →
        </button>
      </div>
    </div>
  );
}