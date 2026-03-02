import { theme } from "../theme";
import { SECTIONS } from "../data/sections";

const diffColor = d => d==="Easy"?theme.green:d==="Medium"?theme.yellow:theme.red;

export default function Progress({ done, doneCount, totalTopics, scores, resetProgress }) {
  const bestPct = scores.length>0 ? Math.max(...scores.map(s=>s.pct)) : 0;

  return (
    <div style={{ padding:"28px 36px", maxWidth:780 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div style={{ fontSize:22, fontWeight:800 }}>📈 Progress</div>
        <button onClick={resetProgress} style={{ padding:"6px 14px", background:"transparent", border:`1px solid ${theme.red}44`, borderRadius:8, cursor:"pointer", color:theme.red, fontSize:12 }}>
          Reset All
        </button>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14, marginBottom:24 }}>
        {[
          { l:"Topics Done",  v:`${doneCount}/${totalTopics}`, pct:(doneCount/totalTopics)*100, c:theme.accent },
          { l:"Best Score",   v:`${bestPct}%`, pct:bestPct, c:bestPct>=72?theme.green:theme.yellow },
          { l:"Exams Taken",  v:scores.length, pct:Math.min(100,scores.length*10), c:theme.accent2 },
        ].map(s => (
          <div key={s.l} style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:12, padding:18 }}>
            <div style={{ fontSize:22, fontWeight:800, color:s.c, marginBottom:3 }}>{s.v}</div>
            <div style={{ fontSize:11, color:theme.muted, marginBottom:10 }}>{s.l}</div>
            <div style={{ height:3, background:theme.border, borderRadius:2 }}>
              <div style={{ height:"100%", width:`${Math.min(100,s.pct)}%`, background:s.c, borderRadius:2 }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:12, padding:20, marginBottom:20 }}>
        <div style={{ fontWeight:700, marginBottom:14, fontSize:14 }}>Section Progress</div>
        {SECTIONS.map((section, si) => {
          const d = section.topics.filter((_, ti) => done[`${si}-${ti}`]).length;
          const t = section.topics.length;
          const p = t>0 ? (d/t)*100 : 0;
          return (
            <div key={si} style={{ marginBottom:12 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                <span style={{ fontSize:13, color:p===100?theme.green:theme.text }}>{section.icon} {section.title}</span>
                <span style={{ fontSize:11, color:theme.muted }}>{d}/{t} {p===100?"✅":""}</span>
              </div>
              <div style={{ height:4, background:theme.border, borderRadius:3 }}>
                <div style={{ height:"100%", width:`${p}%`, background:p===100?theme.green:`linear-gradient(90deg,${theme.accent},${theme.accent2})`, borderRadius:3, transition:"width 0.4s" }} />
              </div>
            </div>
          );
        })}
      </div>

      {scores.length>0 && (
        <div style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:12, padding:20, marginBottom:20 }}>
          <div style={{ fontWeight:700, marginBottom:12, fontSize:14 }}>Score History</div>
          {scores.map((s,i) => (
            <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"7px 0", borderBottom:i<scores.length-1?`1px solid ${theme.border}`:"none" }}>
              <div>
                <span style={{ fontSize:12, color:theme.text }}>{s.date}</span>
                <span style={{ fontSize:11, color:theme.muted, marginLeft:8 }}>{s.filter.cat} · {s.filter.diff}</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ fontSize:11, color:theme.muted }}>{s.score}/{s.total}</span>
                <span style={{ fontSize:13, fontWeight:700, color:s.pct>=72?theme.green:theme.red, minWidth:36, textAlign:"right" }}>{s.pct}%</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:12, padding:20 }}>
        <div style={{ fontWeight:700, marginBottom:12, fontSize:14 }}>Exam Day Checklist</div>
        {[
          { t:"Completed all study sections",       ok: doneCount >= totalTopics },
          { t:"Scored 72%+ on mock exam",           ok: bestPct >= 72 },
          { t:"Reviewed all 44 cheat sheet patterns", ok: false },
          { t:"Know Multi-AZ vs Read Replica cold", ok: !!done["4-0"] },
          { t:"Know all S3 storage classes",        ok: !!done["2-0"] },
          { t:"Can draw a 3-tier VPC from memory",  ok: !!done["3-0"] },
        ].map((c, i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:9, padding:"7px 0", borderBottom:i<5?`1px solid ${theme.border}`:"none" }}>
            <span style={{ fontSize:15 }}>{c.ok?"✅":"⬜"}</span>
            <span style={{ fontSize:13, color:c.ok?theme.green:"#94a3b8" }}>{c.t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}