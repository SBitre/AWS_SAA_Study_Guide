import { useState, useEffect } from "react";
import { theme } from "./theme";
import { SECTIONS } from "./data/sections";
import { QUESTIONS } from "./data/questions";
import { CHEATSHEET } from "./data/cheatsheet";
import Sidebar from "./components/Sidebar";
import StudyGuide from "./components/StudyGuide";
import MockExam from "./components/MockExam";
import CheatSheet from "./components/CheatSheet";
import Progress from "./components/Progress";

const STORAGE_KEY = "saa-progress-v1";
const SCORES_KEY  = "saa-scores-v1";

const lsGet = (key) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch(_) { return null; } };
const lsSet = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch(_) {} };

export default function App() {
  const [nav, setNav]       = useState("study");
  const [sec, setSec]       = useState(0);
  const [open, setOpen]     = useState({});
  const [done, setDone]     = useState({});
  const [scores, setScores] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const savedDone   = lsGet(STORAGE_KEY);
    const savedScores = lsGet(SCORES_KEY);
    if (savedDone)   setDone(savedDone);
    if (savedScores) setScores(savedScores);
  }, []);

  const markDone = (k) => {
    if (done[k]) return;
    const newDone = { ...done, [k]: true };
    setDone(newDone);
    lsSet(STORAGE_KEY, newDone);
    setSaving(true);
    setTimeout(() => setSaving(false), 600);
  };

  const saveScore = (entry) => {
    const newScores = [entry, ...scores].slice(0, 10);
    setScores(newScores);
    lsSet(SCORES_KEY, newScores);
  };

  const resetProgress = () => {
    if (!window.confirm("Reset all progress and scores?")) return;
    setDone({});
    setScores([]);
    lsSet(STORAGE_KEY, {});
    lsSet(SCORES_KEY, []);
  };

  const totalTopics = SECTIONS.reduce((a, s) => a + s.topics.length, 0);
  const doneCount   = Object.values(done).filter(Boolean).length;

  return (
    <div style={{ display:"flex", height:"100vh", background:theme.bg, color:theme.text, fontFamily:"system-ui,sans-serif", overflow:"hidden" }}>
      <Sidebar
        nav={nav} setNav={setNav}
        sec={sec} setSec={setSec}
        done={done} doneCount={doneCount} totalTopics={totalTopics}
        saving={saving}
      />
      <div style={{ flex:1, overflowY:"auto" }}>
        {nav === "study"  && <StudyGuide sec={sec} setSec={setSec} open={open} setOpen={setOpen} done={done} markDone={markDone} />}
        {nav === "quiz"   && <MockExam scores={scores} saveScore={saveScore} />}
        {nav === "cheat"  && <CheatSheet />}
        {nav === "prog"   && <Progress done={done} doneCount={doneCount} totalTopics={totalTopics} scores={scores} resetProgress={resetProgress} />}
      </div>
    </div>
  );
}