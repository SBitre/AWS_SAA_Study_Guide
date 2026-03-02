import { useState, useEffect } from "react";
import { theme } from "../theme";
import { QUESTIONS } from "../data/questions";

const CATS  = ["All", ...Array.from(new Set(QUESTIONS.map(q => q.category)))];
const DIFFS = ["All", "Easy", "Medium", "Hard"];
const diffColor = d => d==="Easy"?theme.green:d==="Medium"?theme.yellow:theme.red;

export default function MockExam({ scores, saveScore }) {
  const [qFilter, setQFilter] = useState({ cat:"All", diff:"All" });
  const [quiz, setQuiz]       = useState({ started:false, cur:0, ans:{}, finished:false });
  const [sel, setSel]         = useState(null);
  const [rev, setRev]         = useState(false);

  const qs = QUESTIONS.filter(q =>
    (qFilter.cat  === "All" || q.category   === qFilter.cat) &&
    (qFilter.diff === "All" || q.difficulty === qFilter.diff)
  );

  const startQuiz = () => { setQuiz({ started:true, cur:0, ans:{}, finished:false }); setSel(null); setRev(false); };
  const resetQuiz = () => { setQuiz({ started:false, cur:0, ans:{}, finished:false }); setSel(null); setRev(false); };

  const pick = (oi) => {
    if (rev) return;
    setSel(oi);
    setRev(true);
    setQuiz(p => ({ ...p, ans:{ ...p.ans, [p.cur]:oi } }));
  };

  const next = () => {
    setSel(null); setRev(false);
    if (quiz.cur+1 >= qs.length) setQuiz(p => ({...p, finished:true}));
    else setQuiz(p => ({...p, cur:p.cur+1}));
  };

  const curScore = qs.filter((q,i) => quiz.ans[i]===q.correct).length;
  const curPct   = qs.length>0 ? Math.round((curScore/qs.length)*100) : 0;
  const bestPct  = scores.length>0 ? Math.max(...scores.map(s=>s.pct)) : 0;

  useEffect(() => {
    if (!quiz.finished || qs.length===0) return;
    const sc  = qs.filter((q,i) => quiz.ans[i]===q.correct).length;
    const pct = Math.round((sc/qs.length)*100);
    saveScore({ date:new Date().toLocaleDateString(), score:sc, total:qs.length, pct, filter:{...qFilter} });
  }, [quiz.finished]);

  const labels = ["A","B","C","D"];

  return (
    <div style={{ padding:"28px 36px", maxWidth:780 }}>
      {!quiz.started && !quiz.finished && (
        <div>
          <div style={{ fontSize:22, fontWeight:800, marginBottom:6 }}>🎯 SAA-C03 Mock Exam</div>
          <div style={{ color:theme.muted, marginBottom:24, fontSize:13 }}>{QUESTIONS.length} questions · Scores saved to browser</div>

          <div style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:12, padding:20, marginBottom:16 }}>
            <div style={{ fontSize:13, fontWeight:700, marginBottom:12 }}>Filter</div>
            <div style={{ marginBottom:10 }}>
              <div style={{ fontSize:11, color:theme.muted, marginBottom:6, letterSpacing:1, fontWeight:600 }}>CATEGORY</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {CATS.map(c => (
                  <button key={c} onClick={() => setQFilter(p => ({...p,cat:c}))}
                    style={{ padding:"4px 12px", borderRadius:20, border:`1px solid ${qFilter.cat===c?theme.accent:theme.border}`, background:qFilter.cat===c?`${theme.accent}22`:"transparent", color:qFilter.cat===c?theme.accent2:theme.muted, cursor:"pointer", fontSize:12, fontWeight:qFilter.cat===c?600:400 }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize:11, color:theme.muted, marginBottom:6, letterSpacing:1, fontWeight:600 }}>DIFFICULTY</div>
              <div style={{ display:"flex", gap:6 }}>
                {DIFFS.map(d => (
                  <button key={d} onClick={() => setQFilter(p => ({...p,diff:d}))}
                    style={{ padding:"4px 12px", borderRadius:20, border:`1px solid ${qFilter.diff===d?theme.accent:theme.border}`, background:qFilter.diff===d?`${theme.accent}22`:"transparent", color:qFilter.diff===d?theme.accent2:theme.muted, cursor:"pointer", fontSize:12, fontWeight:qFilter.diff===d?600:400 }}>
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {scores.length>0 && (
            <div style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:12, padding:16, marginBottom:16 }}>
              <div style={{ fontSize:12, fontWeight:700, marginBottom:10, color:theme.muted }}>PREVIOUS SCORES</div>
              {scores.slice(0,5).map((s,i) => (
                <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"5px 0", borderBottom:i<Math.min(scores.length,5)-1?`1px solid ${theme.border}`:"none" }}>
                  <span style={{ fontSize:11, color:theme.muted }}>{s.date} · {s.filter.cat} · {s.filter.diff}</span>
                  <span style={{ fontSize:13, fontWeight:700, color:s.pct>=72?theme.green:theme.red }}>{s.pct}%</span>
                </div>
              ))}
            </div>
          )}

          <button onClick={startQuiz} disabled={qs.length===0}
            style={{ width:"100%", padding:"14px", background:`linear-gradient(135deg,${theme.accent},${theme.accent2})`, border:"none", borderRadius:10, cursor:"pointer", color:"white", fontSize:15, fontWeight:800 }}>
            Start ({qs.length} questions)
          </button>
        </div>
      )}

      {quiz.started && !quiz.finished && qs.length>0 && (() => {
        const q = qs[quiz.cur];
        return (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <span style={{ fontSize:13, color:theme.muted }}>Q {quiz.cur+1}/{qs.length}</span>
              <div style={{ display:"flex", gap:6 }}>
                <span style={{ padding:"3px 10px", borderRadius:12, background:`${theme.accent}22`, color:theme.accent2, fontSize:11, fontWeight:600 }}>{q.category}</span>
                <span style={{ padding:"3px 10px", borderRadius:12, background:`${diffColor(q.difficulty)}22`, color:diffColor(q.difficulty), fontSize:11, fontWeight:600 }}>{q.difficulty}</span>
              </div>
            </div>
            <div style={{ height:4, background:theme.border, borderRadius:2, marginBottom:20 }}>
              <div style={{ height:"100%", width:`${(quiz.cur/qs.length)*100}%`, background:`linear-gradient(90deg,${theme.accent},${theme.accent2})`, borderRadius:2 }} />
            </div>
            <div style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:12, padding:20, marginBottom:16 }}>
              <div style={{ fontSize:14.5, lineHeight:1.7, fontWeight:500 }}>{q.q}</div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:16 }}>
              {q.opts.map((opt, oi) => {
                let bg=theme.surface2, border=theme.border, color=theme.text;
                if (rev) {
                  if (oi===q.correct) { bg=`${theme.green}22`; border=theme.green; color=theme.green; }
                  else if (oi===sel && oi!==q.correct) { bg=`${theme.red}22`; border=theme.red; color=theme.red; }
                  else { color=theme.muted; }
                } else if (sel===oi) { bg=`${theme.accent}22`; border=theme.accent; color=theme.accent2; }
                return (
                  <button key={oi} onClick={() => pick(oi)}
                    style={{ padding:"13px 16px", background:bg, border:`1px solid ${border}`, borderRadius:9, cursor:rev?"default":"pointer", color, fontSize:13, textAlign:"left", display:"flex", gap:10, alignItems:"flex-start", transition:"all 0.15s" }}>
                    <span style={{ fontWeight:700, minWidth:18, flexShrink:0 }}>{labels[oi]}.</span>
                    <span style={{ lineHeight:1.5 }}>{opt}</span>
                    {rev && oi===q.correct && <span style={{ marginLeft:"auto", flexShrink:0 }}>✓</span>}
                    {rev && oi===sel && oi!==q.correct && <span style={{ marginLeft:"auto", flexShrink:0 }}>✗</span>}
                  </button>
                );
              })}
            </div>
            {rev && (
              <div style={{ background:sel===q.correct?`${theme.green}11`:`${theme.red}11`, border:`1px solid ${sel===q.correct?theme.green+"44":theme.red+"44"}`, borderRadius:10, padding:16, marginBottom:14 }}>
                <div style={{ fontWeight:700, color:sel===q.correct?theme.green:theme.red, marginBottom:6, fontSize:13 }}>{sel===q.correct?"✓ Correct!":"✗ Incorrect"}</div>
                <div style={{ fontSize:13, color:"#cbd5e1", lineHeight:1.7 }}>{q.exp}</div>
              </div>
            )}
            {rev && (
              <button onClick={next} style={{ width:"100%", padding:"13px", background:`linear-gradient(135deg,${theme.accent},${theme.accent2})`, border:"none", borderRadius:10, cursor:"pointer", color:"white", fontSize:14, fontWeight:700 }}>
                {quiz.cur+1>=qs.length ? "See Results →" : "Next →"}
              </button>
            )}
          </div>
        );
      })()}

      {quiz.finished && (
        <div style={{ textAlign:"center" }}>
          <div style={{ fontSize:52, marginBottom:12 }}>{curPct>=72?"🎉":"📚"}</div>
          <div style={{ fontSize:24, fontWeight:800, marginBottom:4 }}>{curPct>=72?"You'd Pass!":"Keep Grinding"}</div>
          <div style={{ color:theme.muted, marginBottom:24, fontSize:13 }}>{curScore}/{qs.length} correct — {curPct}% · Saved to browser</div>
          <div style={{ display:"flex", gap:12, justifyContent:"center", marginBottom:24 }}>
            {[{l:"Score",v:`${curPct}%`,c:curPct>=72?theme.green:theme.red},{l:"Correct",v:curScore,c:theme.green},{l:"Wrong",v:qs.length-curScore,c:theme.red},{l:"Best Ever",v:`${bestPct}%`,c:bestPct>=72?theme.green:theme.yellow}].map(s2 => (
              <div key={s2.l} style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:12, padding:"14px 20px" }}>
                <div style={{ fontSize:22, fontWeight:800, color:s2.c }}>{s2.v}</div>
                <div style={{ fontSize:11, color:theme.muted, marginTop:3 }}>{s2.l}</div>
              </div>
            ))}
          </div>
          <div style={{ background:theme.card, border:`1px solid ${theme.border}`, borderRadius:12, padding:16, marginBottom:20, textAlign:"left" }}>
            {qs.map((q,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:8, padding:"5px 0", borderBottom:`1px solid ${theme.border}`, fontSize:12 }}>
                <span style={{ color:quiz.ans[i]===q.correct?theme.green:theme.red, fontWeight:700, minWidth:14 }}>{quiz.ans[i]===q.correct?"✓":"✗"}</span>
                <span style={{ flex:1, color:"#94a3b8" }}>{q.q.substring(0,70)}...</span>
                <span style={{ color:diffColor(q.difficulty), fontSize:10 }}>{q.difficulty}</span>
              </div>
            ))}
          </div>
          <button onClick={resetQuiz} style={{ padding:"13px 36px", background:`linear-gradient(135deg,${theme.accent},${theme.accent2})`, border:"none", borderRadius:10, cursor:"pointer", color:"white", fontSize:14, fontWeight:700 }}>
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}