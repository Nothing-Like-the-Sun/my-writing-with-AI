import { useState, useEffect, useRef, useMemo, useCallback } from "react";

// ============================================================
// SHARED STYLES
// ============================================================
const SharedStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Lilita+One&display=swap');
    * { box-sizing: border-box; }
    body { margin: 0; }
    .app-bg {
      min-height: 100vh;
      background: linear-gradient(160deg, #EEF2FF 0%, #FDF2F8 35%, #ECFDF5 65%, #EFF6FF 100%);
      font-family: 'Nunito', sans-serif;
      padding: 28px 16px;
      color: #1e293b;
    }
    .main-title {
      font-family: 'Lilita One', 'Nunito', sans-serif;
      font-size: 2.4rem;
      text-align: center;
      color: #1e293b;
      margin-bottom: 4px;
    }
    .title-accent {
      background: linear-gradient(90deg, #ef4444, #f59e0b, #22c55e, #3b82f6, #a855f7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .subtitle {
      text-align: center;
      font-size: 1.15rem;
      color: #475569;
      margin-bottom: 24px;
      font-weight: 700;
    }
    .section-wrapper { max-width: 620px; margin: 0 auto; }
    .card {
      background: white;
      border-radius: 20px;
      padding: 22px 26px;
      margin-bottom: 20px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.06);
    }
    .btn-primary {
      display: block; margin: 22px auto 0; padding: 16px 52px;
      font-size: 1.25rem; font-weight: 900;
      font-family: 'Lilita One', 'Nunito', sans-serif;
      border: none; border-radius: 50px; cursor: pointer;
      background: linear-gradient(135deg, #8b5cf6, #3b82f6);
      color: white; box-shadow: 0 4px 20px rgba(99,102,241,0.35);
      transition: all 0.3s;
    }
    .btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 6px 28px rgba(99,102,241,0.45); }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-secondary {
      display: block; margin: 12px auto 0; padding: 10px 28px;
      font-size: 1rem; font-weight: 800;
      font-family: 'Nunito', sans-serif;
      border: 2px solid #cbd5e1; border-radius: 50px;
      cursor: pointer; background: white; color: #475569;
      transition: all 0.3s;
    }
    .btn-secondary:hover { border-color: #8b5cf6; color: #8b5cf6; }
    .btn-back {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 8px 20px; font-size: 1rem; font-weight: 800;
      font-family: 'Nunito', sans-serif;
      border: 2px solid #cbd5e1; border-radius: 50px;
      cursor: pointer; background: white; color: #475569;
      transition: all 0.3s; margin-bottom: 20px;
    }
    .btn-back:hover { border-color: #8b5cf6; color: #8b5cf6; }
    .btn-next {
      display: block; margin: 20px auto 0; padding: 16px 44px;
      font-size: 1.2rem; font-weight: 900;
      font-family: 'Lilita One', 'Nunito', sans-serif;
      border: none; border-radius: 50px; cursor: pointer;
      background: linear-gradient(135deg, #22c55e, #06b6d4);
      color: white; box-shadow: 0 4px 20px rgba(34,197,94,0.35);
      transition: all 0.3s;
    }
    .btn-next:hover { transform: translateY(-2px); box-shadow: 0 6px 28px rgba(34,197,94,0.45); }
    .btn-tryagain {
      display: block; margin: 20px auto 0; padding: 16px 44px;
      font-size: 1.2rem; font-weight: 900;
      font-family: 'Lilita One', 'Nunito', sans-serif;
      border: none; border-radius: 50px; cursor: pointer;
      background: linear-gradient(135deg, #f59e0b, #ef4444);
      color: white; box-shadow: 0 4px 20px rgba(245,158,11,0.35);
      transition: all 0.3s;
    }
    .btn-tryagain:hover { transform: translateY(-2px); }
    .fb-comment { color: #334155; font-size: 0.95rem; margin-top: 6px; font-weight: 700; line-height: 1.5; }
    .loading-emoji { font-size: 3rem; animation: bounce 1s ease-in-out infinite; }
    @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
    .teacher-note {
      margin-top: 22px; padding: 18px 22px; border-radius: 16px;
      background: linear-gradient(135deg, #fef3c7, #fce7f3, #dbeafe);
      border: 2px solid #fbbf24;
    }
  `}</style>
);

const LoadingDots = () => {
  const [dots, setDots] = useState("");
  useEffect(() => {
    const i = setInterval(() => setDots(d => d.length >= 3 ? "" : d + "."), 400);
    return () => clearInterval(i);
  }, []);
  return <span>{dots}</span>;
};

// ============================================================
// HOME PAGE
// ============================================================
function HomePage({ onSelect }) {
  const exercises = [
    {
      id: "ex1",
      num: "1",
      title: "Word Power Workshop",
      desc: "Before you can judge a whole paragraph, you need to know what makes individual sentences strong. Sharpen your instincts here.",
      color: "#8b5cf6",
      gradient: "linear-gradient(135deg, #8b5cf6, #6366f1)",
      icon: "\u270F\uFE0F"
    },
    {
      id: "ex2",
      num: "2",
      title: "The Better Paragraph",
      desc: "Now zoom out. Read two paragraphs and figure out which one is stronger and WHY. This is the skill that makes everything else possible.",
      color: "#3b82f6",
      gradient: "linear-gradient(135deg, #3b82f6, #06b6d4)",
      icon: "\uD83D\uDD0D"
    },
    {
      id: "ex3",
      num: "3",
      title: "Prompt the AI",
      desc: "Put your writing knowledge to work. Guide an AI to rewrite a paragraph for a specific audience and purpose.",
      color: "#10b981",
      gradient: "linear-gradient(135deg, #10b981, #06b6d4)",
      icon: "\uD83E\uDD16"
    },
    {
      id: "ex4",
      num: "4",
      title: "Make It Yours",
      desc: "The final test. Direct the AI to write a personal essay, then make it sound like YOU. Your voice, your story, your words.",
      color: "#ec4899",
      gradient: "linear-gradient(135deg, #ec4899, #8b5cf6)",
      icon: "\u2728"
    }
  ];

  return (
    <div className="app-bg">
      <SharedStyles />
      <div className="main-title">📚 <span className="title-accent">Writing Skills Lab</span> 📚</div>
      <div className="subtitle">Master the skills that make you a powerful writer — and a smarter AI user</div>
      <div className="section-wrapper">
        {exercises.map((ex) => (
          <div
            key={ex.id}
            onClick={() => !ex.disabled && onSelect(ex.id)}
            style={{
              background: "white",
              borderRadius: 20,
              padding: "24px 26px",
              marginBottom: 18,
              boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
              borderLeft: `5px solid ${ex.color}`,
              cursor: ex.disabled ? "default" : "pointer",
              transition: "all 0.2s",
              opacity: ex.disabled ? 0.5 : 1,
              position: "relative",
            }}
            onMouseEnter={e => { if (!ex.disabled) e.currentTarget.style.transform = "translateX(6px)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateX(0)"; }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 16,
                background: ex.gradient,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.6rem", flexShrink: 0
              }}>
                {ex.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                  <span style={{
                    background: ex.gradient, color: "white",
                    padding: "2px 10px", borderRadius: 12,
                    fontSize: "0.8rem", fontWeight: 900
                  }}>
                    Exercise {ex.num}
                  </span>
                  {ex.disabled && (
                    <span style={{
                      background: "#f1f5f9", color: "#94a3b8",
                      padding: "2px 10px", borderRadius: 12,
                      fontSize: "0.8rem", fontWeight: 800
                    }}>
                      Coming Soon
                    </span>
                  )}
                </div>
                <div style={{ fontWeight: 900, fontSize: "1.2rem", color: "#1e293b" }}>{ex.title}</div>
                <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#475569", lineHeight: 1.4, marginTop: 2 }}>{ex.desc}</div>
              </div>
              {!ex.disabled && <span style={{ fontSize: "1.4rem", color: "#cbd5e1" }}>→</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// EXERCISE 1 — WORD POWER WORKSHOP (collapsed for space — same as before)
// ============================================================
const EX1_PARAGRAPHS = [
  { id:"dog", topic:"🐕 Narrative", title:"A Dog's Afternoon", text:`The really big dog walked across the very nice yard. It was a good day outside. The animal got to the old tree. It sat down in the cool shade. Some birds were sitting in the branches above. The dog looked up at them with big eyes. It was really happy to be outside. The wind moved through the leaves. The leaves made a very quiet sound. The dog put its head down. It went to sleep.` },
  { id:"volcano", topic:"🌋 Science", title:"How Volcanoes Work", text:`Really hot rock sits deep under the ground. The rock is under a lot of pressure down there. The hot stuff moves up through cracks over time. It comes out of a very big hole at the top. The hot rock goes down the sides of the mountain. A really loud sound comes from the opening. Ash goes up into the air. The ash makes a very big cloud above the mountain. The area around the volcano gets changed. Scientists use tools to watch volcanoes.` },
  { id:"egypt", topic:"🏛️ Social Studies", title:"Life in Ancient Egypt", text:`The people of ancient Egypt lived near a really big river. The water was very important to them. Workers moved big stones across the desert. They built really tall things out of the stones. The leaders had a lot of power. Regular people had to listen to them. Food was grown in the very good soil by the water. People made nice art. They put the art inside the buildings. The old writing system used small pictures for words.` },
  { id:"storm", topic:"⛈️ Narrative", title:"The Storm", text:`The sky got really dark in the afternoon. The air felt very heavy and still. The girl walked to the window. She looked outside at the yard. Very strong wind started to move the trees around. Rain came down and hit the ground. A really loud sound came from the sky. The lights in the house went off. The girl was not able to see. She got a thing from the drawer. She turned it on. The light made her feel a little better.` },
  { id:"ocean", topic:"🌊 Science", title:"The Ocean Floor", text:`The bottom of the ocean is a really interesting place. It is very dark down there. Really big mountains sit on the ocean floor. Strange animals live in the deep water. The water is very cold. Some fish make their own light. They need the light to find food. Scientists use machines to go down. The machines take pictures of the area. The places they find look very different from land. People still don't know a lot about the deep ocean.` },
  { id:"revolution", topic:"🏛️ Social Studies", title:"The American Revolution", text:`The people in the colonies were really mad. England made them pay very high taxes. The colonists had no say in the decisions. Some people got together one night. They put boxes of tea into the water. A very important paper was written. The paper said they wanted to be free. A really long war started after that. The soldiers went through bad times. The months were very cold. A group from France came to help them. The colonies became a new country in the end.` }
];

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}

function Exercise1({ onBack }) {
  const PARAGRAPHS = useMemo(() => shuffleArray(EX1_PARAGRAPHS), []);
  const [paraIndex, setParaIndex] = useState(0);
  const [editedText, setEditedText] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [completedIds, setCompletedIds] = useState([]);
  const [showPicker, setShowPicker] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [vocabOpen, setVocabOpen] = useState(true);
  const [sentencesOpen, setSentencesOpen] = useState(true);
  const feedbackRef = useRef(null);
  const editRef = useRef(null);
  const topRef = useRef(null);

  useEffect(() => { setEditedText(PARAGRAPHS[0].text); }, [PARAGRAPHS]);
  const currentPara = PARAGRAPHS[paraIndex];
  const switchParagraph = (idx) => { setParaIndex(idx); setEditedText(PARAGRAPHS[idx].text); setFeedback(null); setSubmitted(false); setShowPicker(false); setAttempts(0); setTimeout(()=>topRef.current?.scrollIntoView({behavior:"smooth",block:"start"}),100); };
  const scrollToEdit = () => { editRef.current?.scrollIntoView({behavior:"smooth",block:"center"}); editRef.current?.focus(); };

  const checkWriting = async () => {
    if (editedText.trim() === currentPara.text.trim()) { setFeedback({error:"It looks like you haven't made any changes yet!"}); setSubmitted(true); return; }
    setLoading(true); setSubmitted(true); setAttempts(p=>p+1);
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({
        model:"claude-sonnet-4-20250514", max_tokens:1800,
        system:`You are a strict but encouraging middle school writing teacher analyzing a student's edited paragraph. Be HONEST — praise genuinely good changes, clearly call out weak attempts. Warm tone for 11-14 year olds.

RULES:
- Students may replace a word, swap in a phrase, or rewrite a sentence. All valid IF the result is good writing.
- "Stronger verb" must be genuinely more vivid. "Went"→"moved" doesn't count. "Went"→"sprinted" does.
- "More vivid adjective" must be significantly more descriptive. "very nice"→"pretty" is NOT vivid. Mark good=false and explain why. Vivid means "magnificent," "sun-drenched," "fierce," etc.
- "More specific noun" must be noticeably more precise. "dog"→"pet" doesn't count.
- Adverb removal: student must remove/replace filler like "really" and "very."

GRAMMAR CHECK — check the ENTIRE edited paragraph for: sentence fragments, run-ons, comma splices, spelling errors, punctuation errors, capitalization errors, subject-verb agreement. List every error.

SHORT SENTENCE RULE: A valid short sentence is any short, punchy sentence (1-5 words) that creates emphasis. Intentional fragments like "Silence." "Pure bliss." "Not anymore." ARE valid. But accidental fragments from carelessly chopping a sentence in half are NOT valid — flag those as grammar errors.

Respond with ONLY valid JSON (no markdown, no backticks):
{"grammar":{"has_errors":true/false,"errors":[{"sentence":"...","issue":"...","suggestion":"..."}],"comment":"..."},"verbs":{"found":[{"original":"...","replacement":"...","good":true/false,"note":"..."}],"count":0,"needed":3,"met":false,"comment":"..."},"adjectives":{"found":[{"original":"...","replacement":"...","good":true/false,"note":"..."}],"count":0,"needed":3,"met":false,"comment":"..."},"nouns":{"found":[{"original":"...","replacement":"...","good":true/false,"note":"..."}],"count":0,"needed":2,"met":false,"comment":"..."},"adverbs":{"found":[{"original":"...","removed":true/false,"good":true/false}],"count":0,"needed":2,"met":false,"comment":"..."},"combined":{"met":false,"conjunction_used":null,"sentence":null,"comment":"..."},"short_sentence":{"met":false,"sentence":null,"comment":"..."},"overall":"2-3 sentence HONEST summary.","vocab_score":0,"sentence_score":0}`,
        messages:[{role:"user",content:`ORIGINAL:\n${currentPara.text}\n\nSTUDENT'S EDIT:\n${editedText}\n\nAnalyze thoroughly. JSON only.`}]
      })});
      const d = await r.json(); const t = d.content.map(i=>i.text||"").join("\n"); const parsed = JSON.parse(t.replace(/```json|```/g,"").trim());
      setFeedback(parsed);
      const total = (parsed.vocab_score||0)+(parsed.sentence_score||0);
      if (total>=6 && !completedIds.includes(currentPara.id)) setCompletedIds(p=>[...p,currentPara.id]);
    } catch(e) { setFeedback({error:"Something went wrong. Please try again!"}); }
    setLoading(false);
    setTimeout(()=>feedbackRef.current?.scrollIntoView({behavior:"smooth",block:"start"}),200);
  };

  const totalScore = (feedback?.vocab_score||0)+(feedback?.sentence_score||0);
  const allComplete = totalScore >= 6;
  const canMoveOn = allComplete || attempts >= 3;
  const CheckBadge = ({met}) => <span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:26,height:26,borderRadius:"50%",fontSize:14,flexShrink:0,background:met?"#22c55e":"#e5e7eb",border:met?"2px solid #16a34a":"2px dashed #9ca3af"}}>{met?"✅":"⬜"}</span>;
  const getScoreBanner = (s) => {
    if(s>=6) return {text:"🎉 ALL 6 CHALLENGES COMPLETE! 🎉",color:"#16a34a"};
    if(s===5) return {text:`⭐ So Close! ${s}/6 — One more!`,color:"#0d9488"};
    if(s===4) return {text:`👍 Solid Progress — ${s}/6. Keep pushing!`,color:"#2563eb"};
    if(s===3) return {text:`🔨 Halfway — ${s}/6. You can do more!`,color:"#7c3aed"};
    if(s>=1) return {text:`🌱 ${s}/6 — Review feedback and try again!`,color:"#b45309"};
    return {text:`🔄 0/6 — Read the tips below!`,color:"#dc2626"};
  };
  const banner = feedback && !feedback.error ? getScoreBanner(totalScore) : null;

  return (
    <div ref={topRef} className="app-bg">
      <SharedStyles />
      <div className="section-wrapper">
        <button className="btn-back" onClick={onBack}>← Back to Exercises</button>
      </div>
      <div className="main-title">✏️ <span className="title-accent">Word Power Workshop</span> ✏️</div>
      <div className="subtitle">Level up this paragraph with your writing superpowers!</div>

      <div style={{display:"flex",justifyContent:"center",gap:6,marginBottom:8}}>
        {PARAGRAPHS.map((p,i)=><div key={p.id} onClick={()=>{if(!submitted||canMoveOn)switchParagraph(i)}} style={{width:12,height:12,borderRadius:"50%",border:`2px solid ${i===paraIndex?"#8b5cf6":completedIds.includes(p.id)?"#22c55e":"#cbd5e1"}`,background:i===paraIndex?"#8b5cf6":completedIds.includes(p.id)?"#22c55e":"white",cursor:"pointer",opacity:submitted&&!canMoveOn?0.4:1,transition:"all 0.3s"}} title={p.title}/>)}
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,margin:"0 auto 24px",padding:"8px 22px",background:"white",borderRadius:50,boxShadow:"0 2px 10px rgba(0,0,0,0.06)",fontWeight:900,fontSize:"1.1rem",width:"fit-content",border:"2px solid #c7d2fe"}}>
        <span style={{color:"#4f46e5"}}>{currentPara.topic}</span><span style={{color:"#94a3b8"}}>•</span><span style={{color:"#1e293b"}}>{currentPara.title}</span>
      </div>

      <div className="section-wrapper">
        {/* Vocab card - collapsible */}
        <div className="card" style={{borderLeft:"5px solid #f59e0b"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer"}} onClick={()=>setVocabOpen(!vocabOpen)}>
            <div style={{fontSize:"1.25rem",fontWeight:900,color:"#92400e"}}>🔤 Power Up Your Vocabulary</div>
            <span style={{fontSize:"1.3rem",color:"#b45309",fontWeight:900,transition:"transform 0.2s",transform:vocabOpen?"rotate(0)":"rotate(-90deg)"}}>▾</span>
          </div>
          {vocabOpen && <div style={{marginTop:12}}>
            {[
              {bg:"#fef9c3",emoji:"💪",text:<>Make at least <strong>3 verbs</strong> stronger</>,detail:'e.g. "walked" → "trotted" — or rewrite the sentence with a better action'},
              {bg:"#ffedd5",emoji:"🎨",text:<>Make at least <strong>3 adjectives</strong> more vivid</>,detail:'e.g. "good" → "glorious" — go bold! Words like "pretty" or "cool" don\'t count'},
              {bg:"#dcfce7",emoji:"🎯",text:<>Make at least <strong>2 nouns</strong> more specific</>,detail:'e.g. "dog" → "golden retriever" — or describe it with a fresh phrase'},
              {bg:"#fce7f3",emoji:"🚫",text:<>Remove at least <strong>2 unnecessary adverbs</strong></>,detail:'Words like "really," "very," "quite" are filler — cut them!'},
            ].map((t,i)=><div key={i} style={{padding:"10px 14px",borderRadius:12,marginBottom:8,fontSize:"1.05rem",fontWeight:700,color:"#1e293b",lineHeight:1.5,background:t.bg}}>{t.emoji} {t.text}<div style={{fontSize:"0.95rem",fontWeight:700,color:"#475569",marginTop:3}}>{t.detail}</div></div>)}
          </div>}
        </div>

        {/* Sentences card - collapsible */}
        <div className="card" style={{borderLeft:"5px solid #3b82f6"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer"}} onClick={()=>setSentencesOpen(!sentencesOpen)}>
            <div style={{fontSize:"1.25rem",fontWeight:900,color:"#1e40af"}}>✍️ Write Stylish Sentences</div>
            <span style={{fontSize:"1.3rem",color:"#1d4ed8",fontWeight:900,transition:"transform 0.2s",transform:sentencesOpen?"rotate(0)":"rotate(-90deg)"}}>▾</span>
          </div>
          {sentencesOpen && <div style={{marginTop:12}}>
            <div style={{padding:"10px 14px",borderRadius:12,marginBottom:8,fontSize:"1.05rem",fontWeight:700,color:"#1e293b",lineHeight:1.5,background:"#dbeafe"}}>🔗 Combine <strong>2 sentences into 1</strong> using <em>because, although, since, when, while, so</em><div style={{fontSize:"0.95rem",fontWeight:700,color:"#475569",marginTop:3}}>These subordinating conjunctions connect ideas smoothly</div></div>
            <div style={{padding:"10px 14px",borderRadius:12,marginBottom:8,fontSize:"1.05rem",fontWeight:700,color:"#1e293b",lineHeight:1.5,background:"#e0e7ff"}}>⚡ Add <strong>1 very short sentence</strong> for impact<div style={{fontSize:"0.95rem",fontWeight:700,color:"#475569",marginTop:3}}>e.g. "Pure bliss." or "Gone." — even a fragment works if it's a deliberate choice!</div></div>
          </div>}
        </div>

        <div style={{background:"#f0fdf4",border:"2px dashed #86efac",borderRadius:14,padding:"14px 18px",marginBottom:22,fontSize:"1.05rem",color:"#166534",fontWeight:700,textAlign:"center",lineHeight:1.5}}>
          💡 <strong>Remember:</strong> You can replace a word, swap in a phrase, or completely rewrite a sentence. Get creative — just keep it grammatically correct!
        </div>

        <div style={{fontWeight:900,fontSize:"1.05rem",textTransform:"uppercase",textAlign:"center",marginBottom:8,color:"#4f46e5"}}>📖 Original Paragraph</div>
        <div style={{background:"white",borderRadius:20,padding:"26px 30px",margin:"0 auto 22px",boxShadow:"0 2px 16px rgba(0,0,0,0.07)",border:"3px solid #c7d2fe"}}>
          <div style={{fontSize:"1.35rem",lineHeight:2,color:"#1e293b",fontWeight:700}}>{currentPara.text}</div>
        </div>

        <div style={{fontWeight:900,fontSize:"1.05rem",textTransform:"uppercase",textAlign:"center",marginBottom:8,color:"#7c3aed"}}>✍️ Your Improved Version</div>
        <div style={{display:"flex",justifyContent:"center"}}>
          <textarea ref={editRef} value={editedText} onChange={e=>setEditedText(e.target.value)} disabled={loading}
            style={{display:"block",width:"100%",maxWidth:620,minHeight:260,fontSize:"1.2rem",lineHeight:1.9,fontFamily:"'Nunito',sans-serif",fontWeight:700,padding:"22px 26px",borderRadius:20,border:"3px solid #c4b5fd",background:"white",color:"#1e293b",resize:"vertical",outline:"none",boxShadow:"0 2px 16px rgba(0,0,0,0.07)"}}
          />
        </div>

        <button className="btn-primary" onClick={checkWriting} disabled={loading}>
          {loading ? "Checking..." : submitted ? "🚀 Re-Check My Writing!" : "🚀 Check My Writing!"}
        </button>

        <div ref={feedbackRef}>
          {loading && <div className="card" style={{marginTop:22,textAlign:"center",padding:36}}><div className="loading-emoji">🔍</div><div style={{fontWeight:900,fontSize:"1.15rem",marginTop:10,color:"#4f46e5"}}>Analyzing<LoadingDots/></div></div>}
          {feedback && !loading && (feedback.error ? (
            <div className="card" style={{marginTop:22,border:"2px solid #fca5a5",textAlign:"center",fontSize:"1.15rem",fontWeight:800,color:"#dc2626"}}>{feedback.error}</div>
          ) : (
            <div className="card" style={{marginTop:22}}>
              <div style={{textAlign:"center",marginBottom:22}}>
                <div style={{background:"#f1f5f9",padding:"4px 14px",borderRadius:20,fontSize:"0.9rem",fontWeight:800,color:"#475569",display:"inline-block",marginBottom:8}}>Attempt {attempts}{attempts>=3&&!allComplete?" (you may move on)":""}</div>
                <div style={{fontSize:"1.4rem",fontWeight:900,fontFamily:"'Lilita One',sans-serif",color:banner.color,lineHeight:1.4}}>{banner.text}</div>
                <div style={{fontSize:"1.6rem",marginTop:4}}>{Array.from({length:6},(_,i)=><span key={i} style={{margin:"0 2px"}}>{i<totalScore?"⭐":"☆"}</span>)}</div>
              </div>

              {/* Grammar */}
              <div style={{borderRadius:16,padding:"18px 22px",marginBottom:20,background:feedback.grammar?.has_errors?"#fef2f2":"#f0fdf4",border:`2px solid ${feedback.grammar?.has_errors?"#fca5a5":"#86efac"}`}}>
                <div style={{fontWeight:900,fontSize:"1.1rem",marginBottom:8,color:feedback.grammar?.has_errors?"#991b1b":"#166534"}}>{feedback.grammar?.has_errors?"⚠️ Grammar & Mechanics — Fix These First!":"✅ Grammar & Mechanics — Looking Clean!"}</div>
                {feedback.grammar?.errors?.map((e,i)=><div key={i} style={{padding:"10px 14px",background:"white",borderRadius:12,marginBottom:8,border:"1px solid #fecaca"}}><div style={{fontSize:"0.95rem",fontWeight:700,color:"#991b1b",fontStyle:"italic"}}>"{e.sentence}"</div><div style={{fontSize:"0.95rem",fontWeight:700,color:"#1e293b"}}>❌ {e.issue}</div><div style={{fontSize:"0.95rem",fontWeight:700,color:"#15803d",marginTop:2}}>💡 {e.suggestion}</div></div>)}
                <div style={{color:feedback.grammar?.has_errors?"#7f1d1d":"#14532d",fontSize:"0.95rem",fontWeight:700}}>{feedback.grammar?.comment}</div>
              </div>

              {/* Vocab section */}
              <div style={{fontSize:"1.15rem",fontWeight:900,color:"#92400e",borderBottom:"3px solid #fbbf24",paddingBottom:6,marginBottom:14}}>🔤 Vocabulary ({feedback.vocab_score||0}/4)</div>
              {["verbs","adjectives","nouns"].map(cat => {
                const d=feedback[cat]; const colors={verbs:{h:"#78350f",l:"Stronger Verbs",n:3,e:"💪"},adjectives:{h:"#7c2d12",l:"Vivid Adjectives",n:3,e:"🎨"},nouns:{h:"#14532d",l:"Specific Nouns",n:2,e:"🎯"}}[cat];
                return <div key={cat} style={{marginBottom:18}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,fontWeight:900,fontSize:"1.1rem",marginBottom:8}}><CheckBadge met={d?.met}/><span style={{color:colors.h}}>{colors.e} {colors.l} ({d?.count||0}/{colors.n})</span></div>
                  <div style={{paddingLeft:38}}>
                    {d?.found?.length>0 ? d.found.map((v,i)=><div key={i} style={{marginBottom:4}}>
                      <span style={{display:"inline-block",padding:"3px 11px",borderRadius:16,fontSize:"0.95rem",fontWeight:800,background:"#fee2e2",color:"#b91c1c",textDecoration:"line-through",margin:"3px 3px"}}>{v.original}</span>
                      <span style={{margin:"0 4px",color:"#475569",fontWeight:700}}>→</span>
                      <span style={{display:"inline-block",padding:"3px 11px",borderRadius:16,fontSize:"0.95rem",fontWeight:800,background:v.good?"#dcfce7":"#fef9c3",color:v.good?"#15803d":"#854d0e",margin:"3px 3px"}}>{v.replacement} {v.good?"✓":"✗"}</span>
                      {v.note&&<div style={{fontSize:"0.9rem",fontWeight:700,fontStyle:"italic",color:v.good?"#15803d":"#b45309",paddingLeft:4}}>{v.note}</div>}
                    </div>) : <div style={{color:"#475569",fontStyle:"italic",fontWeight:700}}>No changes found yet</div>}
                    <div className="fb-comment">{d?.comment}</div>
                  </div>
                </div>;
              })}
              {/* Adverbs */}
              <div style={{marginBottom:18}}>
                <div style={{display:"flex",alignItems:"center",gap:10,fontWeight:900,fontSize:"1.1rem",marginBottom:8}}><CheckBadge met={feedback.adverbs?.met}/><span style={{color:"#831843"}}>🚫 Adverbs Removed ({feedback.adverbs?.count||0}/2)</span></div>
                <div style={{paddingLeft:38}}>
                  {feedback.adverbs?.found?.length>0 ? feedback.adverbs.found.map((a,i)=><div key={i}><span style={{display:"inline-block",padding:"3px 11px",borderRadius:16,fontSize:"0.95rem",fontWeight:800,background:"#fee2e2",color:"#b91c1c",textDecoration:"line-through",margin:"3px"}}>{a.original}</span><span style={{marginLeft:6,color:a.good?"#15803d":"#854d0e",fontWeight:800}}>{a.good?"✓ removed!":"✗ still there"}</span></div>) : <div style={{color:"#475569",fontStyle:"italic",fontWeight:700}}>No filler adverbs removed yet</div>}
                  <div className="fb-comment">{feedback.adverbs?.comment}</div>
                </div>
              </div>

              {/* Sentences section */}
              <div style={{fontSize:"1.15rem",fontWeight:900,color:"#1e40af",borderBottom:"3px solid #60a5fa",paddingBottom:6,marginBottom:14,marginTop:8}}>✍️ Write Stylish Sentences ({feedback.sentence_score||0}/2)</div>
              {[{key:"combined",icon:"🔗",label:"Combined Sentence",color:"#1e3a8a"},{key:"short_sentence",icon:"⚡",label:"Short Punchy Sentence",color:"#312e81"}].map(({key,icon,label,color})=>{
                const d=feedback[key]; return <div key={key} style={{marginBottom:18}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,fontWeight:900,fontSize:"1.1rem",marginBottom:8}}><CheckBadge met={d?.met}/><span style={{color}}>{icon} {label}</span></div>
                  <div style={{paddingLeft:38}}>
                    {d?.sentence&&<div style={{borderRadius:12,padding:"10px 14px",fontSize:"1rem",fontWeight:d.met?900:700,fontStyle:"italic",marginBottom:6,lineHeight:1.5,background:d.met?"#eef2ff":"#fef2f2",border:`1px solid ${d.met?"#a5b4fc":"#fecaca"}`,color:d.met?"#312e81":"#991b1b"}}>"{d.sentence}"{d.conjunction_used&&<span style={{display:"inline-block",padding:"3px 11px",borderRadius:16,fontSize:"0.88rem",fontWeight:800,background:"#dbeafe",color:"#1d4ed8",marginLeft:8}}>{d.conjunction_used}</span>}</div>}
                    <div className="fb-comment">{d?.comment}</div>
                  </div>
                </div>;
              })}

              <div className="teacher-note"><div style={{fontWeight:900,color:"#78350f",marginBottom:6,fontSize:"1.1rem"}}>📝 Teacher's Note</div><div style={{color:"#1e293b",fontSize:"1.05rem",lineHeight:1.6,fontWeight:700}}>{feedback.overall}</div></div>

              {/* Gated actions */}
              <div style={{textAlign:"center",marginTop:24}}>
                {allComplete ? (<>
                  <div style={{padding:"18px 22px",borderRadius:16,background:"#f0fdf4",border:"2px solid #86efac",color:"#166534",fontWeight:700,fontSize:"1.05rem"}}>🎉 You nailed all 6 challenges!</div>
                  <button className="btn-next" onClick={()=>setShowPicker(true)}>🔥 Ready for a New Challenge?</button>
                </>) : (<>
                  <div style={{padding:"18px 22px",borderRadius:16,fontWeight:700,fontSize:"1.05rem",lineHeight:1.5,background:attempts>=3?"#fffbeb":"#fef2f2",border:`2px solid ${attempts>=3?"#fcd34d":"#fca5a5"}`,color:attempts>=3?"#92400e":"#991b1b"}}>
                    {attempts>=3 ? "You've given this several tries. Keep working or try a different paragraph." : <>You haven't met all 6 challenges yet. Use the feedback to improve!{totalScore>=4&&" You're close!"}{totalScore<=2&&" Re-read the instructions at the top."}</>}
                  </div>
                  <button className="btn-tryagain" onClick={scrollToEdit}>✏️ Go Back and Revise</button>
                  {attempts>=3&&<button className="btn-next" style={{marginTop:12}} onClick={()=>setShowPicker(true)}>🔄 Try a Different Paragraph</button>}
                </>)}
                <div style={{color:"#475569",fontSize:"1rem",fontWeight:700,marginTop:12}}>{completedIds.length} of {PARAGRAPHS.length} completed</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showPicker && <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.4)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:100,padding:20}} onClick={()=>setShowPicker(false)}>
        <div style={{background:"white",borderRadius:24,padding:28,maxWidth:500,width:"100%",boxShadow:"0 12px 48px rgba(0,0,0,0.2)"}} onClick={e=>e.stopPropagation()}>
          <div style={{fontFamily:"'Lilita One',sans-serif",fontSize:"1.5rem",color:"#1e293b",textAlign:"center",marginBottom:18}}>🔥 Choose Your Next Challenge</div>
          {PARAGRAPHS.map((p,i)=><div key={p.id} onClick={()=>switchParagraph(i)} style={{display:"flex",alignItems:"center",gap:14,padding:"14px 18px",borderRadius:16,marginBottom:10,cursor:"pointer",border:`2px solid ${i===paraIndex?"#8b5cf6":"#e2e8f0"}`,background:i===paraIndex?"#ede9fe":"white",transition:"all 0.2s"}}><div><div style={{fontSize:"1.1rem",fontWeight:800,color:"#1e293b"}}>{p.topic}</div><div style={{fontSize:"1rem",fontWeight:700,color:"#475569"}}>{p.title}</div></div><div style={{marginLeft:"auto",fontSize:"1.2rem"}}>{completedIds.includes(p.id)?"✅":i===paraIndex?"📝":""}</div></div>)}
          <button className="btn-secondary" style={{marginTop:16,width:"100%"}} onClick={()=>setShowPicker(false)}>Cancel</button>
        </div>
      </div>}
    </div>
  );
}

// ============================================================
// EXERCISE 2 — THE BETTER PARAGRAPH
// ============================================================
const EX2_PAIRS = [
  // EASY
  {
    id: "easy1", level: "easy", topic: "The School Garden", prompt: "Both paragraphs describe a class garden project.", betterIs: "B",
    A: `The students went outside to the garden area behind the school building. They did stuff with the dirt and put in some different plants. The teacher walked around and said it was a good activity for the class. Everyone seemed to have a nice time doing the work together. The garden looked a lot better when they were done with everything. Some of the kids said they really liked it and wanted to do it again. The teacher was happy about how the whole thing went that afternoon.`,
    B: `Every Tuesday afternoon, Mrs. Chen's fifth-period class filed out to the raised beds behind the gym. Students knelt in the warm soil, carefully transplanting seedlings they had grown from seed in the classroom. Maria cupped a tiny tomato plant in her palms and nestled it into the earth. "It's actually growing," she whispered to the girl beside her. Within a month, green vines spilled over the wooden frames, and the class had donated thirty pounds of fresh vegetables to the local food bank.`,
    keyPoints: ["detail and specifics", "main idea clarity", "show don't tell", "sensory language", "concrete examples"]
  },
  {
    id: "easy2", level: "easy", topic: "Why Sleep Matters", prompt: "Both paragraphs explain why sleep is important for teens.", betterIs: "A",
    A: `When teenagers sleep fewer than eight hours a night, their brains struggle to move new information into long-term memory. During deep sleep, the hippocampus replays the day's lessons, strengthening the neural pathways that make learning stick. Without enough rest, reaction times slow, emotions become harder to manage, and even simple decisions feel overwhelming. A Stanford study found that students who extended their sleep to nine hours improved their test scores by nearly a full letter grade within just six weeks.`,
    B: `Sleep is really important for teenagers and everyone knows that. If you don't get enough sleep, it's bad for you in many different ways. Your brain needs sleep to work right and do everything it needs to do. Students who are tired don't do as well in school or in other activities. Everyone should try to get more sleep every single night. It makes a big difference in how you feel during the day. Getting enough sleep is one of the most important things you can do for yourself.`,
    keyPoints: ["specific evidence", "cause and effect reasoning", "precise language", "supporting details", "avoids vague claims"]
  },
  // HARD — both paragraphs are decent, but one is noticeably better on close reading
  {
    id: "hard1", level: "hard", topic: "City Parks", prompt: "Both paragraphs argue that city parks are important.", betterIs: "A",
    A: `City parks do more than provide a place to relax on a sunny afternoon. They filter pollutants from the air, absorb stormwater that would otherwise flood nearby streets, and can lower surrounding temperatures by as much as five degrees during the summer. Yet many cities have slashed parks budgets by thirty percent since 2008, leaving crumbling playgrounds and overgrown trails in the neighborhoods that need green space the most. If cities treated parks as essential infrastructure rather than optional extras, communities would be healthier and more connected.`,
    B: `City parks are important for many reasons, and cities should invest more money in them. Parks give people a place to exercise, play sports, and spend time with their families outdoors. They also help the environment by providing trees and green space in areas that would otherwise be covered in concrete. Many parks have playgrounds, walking trails, and picnic areas that bring neighbors together. Without parks, cities would be less pleasant places to live, and people would have fewer options for outdoor recreation and relaxation in their daily lives.`,
    keyPoints: ["specific evidence vs general claims", "stronger word choice", "cause-and-effect reasoning", "a clear argument not just a list of benefits", "both are okay but one makes a sharper point with real data"]
  },
  {
    id: "hard2", level: "hard", topic: "Learning from Failure", prompt: "Both paragraphs argue that failure helps students learn.", betterIs: "B",
    A: `Students can learn a lot from failure if they have the right mindset about it. When something goes wrong on a project or a test, it helps to think about what happened and what could be done differently. Teachers can encourage this by giving students chances to redo their work after getting feedback. Schools that let students revise and improve are teaching them that mistakes are part of the learning process. This approach helps students build confidence and become better problem-solvers over time as they move through school.`,
    B: `When Eliza's bridge collapsed for the third time in engineering class, she didn't just rebuild the same design. She grabbed her notebook, sketched what had buckled, and realized she'd been ignoring how weight shifts when a load moves across a span. Her fourth attempt held twice the weight of anyone else's in the class. Failure only teaches when students pause to examine what went wrong, form a new theory, and test it deliberately. Schools that grade only the final product miss this entirely — the real learning happens during revision, not in the polished result.`,
    keyPoints: ["concrete example vs general advice", "showing the process vs describing it abstractly", "a specific story makes the argument more convincing", "both paragraphs make the same point but one proves it", "the better paragraph earns its thesis through evidence"]
  },
  // FINAL BOSS — one sounds impressively sophisticated but is hollow; the other is genuinely well-written with real substance
  {
    id: "boss1", level: "boss", topic: "Effective Leadership", prompt: "Both paragraphs answer the question: What makes a good leader?", betterIs: "B",
    A: `Effective leadership is fundamentally rooted in the capacity to inspire and motivate others toward a shared vision of collective excellence. A truly exceptional leader demonstrates unwavering commitment to integrity, transparency, and ethical decision-making in all circumstances they encounter. Furthermore, great leaders possess the remarkable ability to navigate complex challenges while maintaining composure and fostering an environment of mutual respect and meaningful collaboration. The importance of strong leadership in today's rapidly evolving global landscape cannot be overstated, as it serves as the cornerstone of organizational success and broader societal progress for future generations.`,
    B: `The best captain our soccer team ever had was Dina, and she wasn't even the most skilled player on the roster. Before a tournament semifinal, our starting goalkeeper got sick an hour before kickoff, and the whole team spiraled into panic. While everyone else argued about formations, Dina pulled the backup keeper aside. She spent twenty minutes walking him through the penalty tendencies she had quietly charted all season — which striker always aimed left, which one hesitated under pressure. We won 2–1, and the backup made two critical saves on plays Dina had predicted. She led not through speeches or intimidation, but by doing unglamorous homework nobody else thought to do, then sharing it at the precise moment it mattered most.`,
    keyPoints: ["specific and personal vs generic and vague", "AI-sounding language is a red flag", "concrete story beats abstract claims", "real detail creates credibility", "impressive words don't equal strong writing"]
  },
  {
    id: "boss2", level: "boss", topic: "Why Community Service Matters", prompt: "Both paragraphs make an argument about why community service is important.", betterIs: "A",
    A: `Last November, our class partnered with Meals on Wheels to deliver Thanksgiving dinners. I drew the name Mr. Kazinski — a retired machinist who lived alone in a third-floor walkup on Elm Street. When I handed him the container at the door, his hands trembled so badly I had to carry it to the kitchen counter myself. He didn't seem to care much about the food. What he wanted was someone to talk to. We spent forty minutes at his kitchen table while he showed me the model trains he'd been building for decades, each one painted down to the tiny window frames. I went back the following Saturday with leftover lasagna from my mom. Community service changed my understanding of loneliness — it put a specific face and a forty-minute conversation where there used to be just a statistic.`,
    B: `Community service is an invaluable experience that provides numerous benefits for both individuals and society as a whole in meaningful ways. Engaging in volunteer work cultivates essential life skills such as empathy, teamwork, responsibility, and compassion for others in our communities. Moreover, community service creates meaningful connections between diverse groups of people and strengthens the social fabric of our neighborhoods and towns. The transformative power of giving back to those in need cannot be underestimated, as it inspires a deep sense of purpose and belonging that enriches the entire human experience in profound and lasting ways.`,
    keyPoints: ["personal detail vs empty abstractions", "a real story is more persuasive than big claims", "AI-generated language sounds impressive but says nothing specific", "the best argument shows rather than tells", "vague phrases like 'social fabric' and 'human experience' are filler"]
  }
];

const LEVELS = [
  { key: "easy", label: "Easy", emoji: "🟢", color: "#22c55e", bg: "#f0fdf4", border: "#86efac" },
  { key: "hard", label: "Hard", emoji: "🔥", color: "#f59e0b", bg: "#fffbeb", border: "#fcd34d" },
  { key: "boss", label: "Final Boss", emoji: "💀", color: "#ef4444", bg: "#fef2f2", border: "#fca5a5" }
];

function Exercise2({ onBack }) {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [justification, setJustification] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [completedIds, setCompletedIds] = useState([]);
  const feedbackRef = useRef(null);
  const topRef = useRef(null);

  const pairsForLevel = useMemo(() => selectedLevel ? EX2_PAIRS.filter(p => p.level === selectedLevel) : [], [selectedLevel]);
  const current = pairsForLevel[currentIdx];

  const selectLevel = (level) => { setSelectedLevel(level); setCurrentIdx(0); setChosen(null); setJustification(""); setFeedback(null); };
  const resetCurrent = () => { setChosen(null); setJustification(""); setFeedback(null); };
  const nextInLevel = () => {
    const nextIdx = (currentIdx + 1) % pairsForLevel.length;
    setCurrentIdx(nextIdx); setChosen(null); setJustification(""); setFeedback(null);
    setTimeout(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  };

  const submitChoice = async () => {
    if (!chosen && justification.trim().length < 20) {
      setFeedback({ error: "You need to click on the paragraph you think is better AND write an explanation below!" });
      return;
    }
    if (!chosen) {
      setFeedback({ error: "You haven't picked a paragraph yet! Click on Paragraph A or Paragraph B above to select your choice." });
      return;
    }
    if (justification.trim().length < 20) {
      setFeedback({ error: "Your explanation is too short! Write at least a couple of sentences about WHY your choice is the better paragraph." });
      return;
    }
    setLoading(true);
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        model: "claude-sonnet-4-20250514", max_tokens: 1000,
        system: `You are a middle school writing teacher evaluating a student's ability to identify and explain good writing. Be encouraging but honest. Appropriate for ages 11-14.

The student was shown two paragraphs (A and B) about "${current.topic}". The better paragraph is ${current.betterIs}.
Difficulty level: ${current.level}.

${current.level === "boss" ? "IMPORTANT CONTEXT: This is a 'Final Boss' question. One paragraph uses impressive-sounding but vague, generic language (like AI-generated content with no real information). The other uses straightforward language but has specific details, concrete examples, and a clear point. The student needs to see through surface-level polish." : ""}
${current.level === "hard" ? "IMPORTANT CONTEXT: This is a 'Hard' question. Both paragraphs are decent — neither is obviously bad. But one is noticeably stronger on close reading: sharper evidence, more specific details, better word choice, or a clearer argument." : ""}

Key things the student should notice: ${current.keyPoints.join(", ")}.

HERE ARE THE ACTUAL PARAGRAPHS — use these for any quotes. Do NOT paraphrase from memory:

PARAGRAPH A:
${current.A}

PARAGRAPH B:
${current.B}

THE BETTER PARAGRAPH IS: ${current.betterIs}

Evaluate: 1) Did they choose correctly? 2) How well did they explain WHY? Check for: main idea clarity, supporting details, word choice, sentence variety, flow, and (for boss) AI-sounding vs authentic writing.

TONE RULES:
- If the student chose wrong on a Final Boss question, be warm and encouraging — they fell for an intentional trap! Say something like "Don't worry — this one was designed to be tricky" and explain what made the worse paragraph seductive.
- For the "missed" array: frame each item as a POSITIVE LESSON or INSIGHT, not a criticism. For example, instead of "Failed to recognize AI-generated language" write "Impressive vocabulary without specific details is often a red flag." Instead of "Didn't mention lack of evidence" write "Strong arguments back up claims with concrete evidence." Each item should teach something, not point out a failure.
- If the student chose wrong, still give at least 2 stars for reasoning if they wrote a thoughtful justification — they were tricked, not lazy.

IMPORTANT — In your "deep_example" field, show the student a specific example of how the better paragraph's writing choices work. You MUST quote the EXACT words from the paragraph text above — do not paraphrase or misremember. Quote a specific phrase or sentence, then explain exactly WHY it's effective — how the word choice, detail, or structure creates a specific effect on the reader. Be precise about where in the paragraph the quote appears. This should teach by modeling, not just telling.

Respond with ONLY valid JSON:
{"correct_choice":true/false,"choice_comment":"...","reasoning_score":1-5,"strengths_noticed":["..."],"missed":["positive lesson phrased as insight, not criticism"],"feedback":"2-4 sentences","deep_example":"A specific example from the better paragraph showing HOW a writing choice works and WHY it's effective. 2-3 sentences. Quote the actual text.","tip":"one tip for next time"}`,
        messages: [{ role: "user", content: `Student chose: Paragraph ${chosen}\n\nJustification:\n"${justification}"\n\nAnalyze. JSON only.` }]
      })});
      const d = await r.json();
      const t = d.content.map(i => i.text || "").join("\n");
      const parsed = JSON.parse(t.replace(/```json|```/g, "").trim());
      setFeedback(parsed);
      if (parsed.correct_choice && parsed.reasoning_score >= 3 && !completedIds.includes(current.id)) {
        setCompletedIds(prev => [...prev, current.id]);
      }
    } catch (e) { setFeedback({ error: "Something went wrong. Please try again!" }); }
    setLoading(false);
    setTimeout(() => feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
  };

  return (
    <div ref={topRef} className="app-bg">
      <SharedStyles />
      <style>{`
        .level-btn {
          flex: 1; padding: 14px 10px; border-radius: 16px; cursor: pointer;
          border: 3px solid #e2e8f0; background: white; text-align: center;
          transition: all 0.2s; min-width: 0;
        }
        .level-btn:hover { transform: translateY(-2px); }
        .level-btn.active { transform: translateY(-2px); box-shadow: 0 4px 16px rgba(0,0,0,0.1); }
        .para-side { 
          flex: 1; min-width: 0; background: white; border-radius: 20px; 
          padding: 22px 24px; box-shadow: 0 2px 16px rgba(0,0,0,0.07);
          cursor: pointer; transition: all 0.2s; border: 3px solid #e2e8f0;
        }
        .para-side:hover { border-color: #93c5fd; }
        .para-side.chosen { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.15), 0 2px 16px rgba(0,0,0,0.07); }
        .para-side.correct { border-color: #22c55e; }
        @media (max-width: 700px) {
          .paras-row { flex-direction: column !important; }
        }
      `}</style>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <button className="btn-back" onClick={selectedLevel ? () => { setSelectedLevel(null); setFeedback(null); setChosen(null); } : onBack}>
          ← {selectedLevel ? "Back to Levels" : "Back to Exercises"}
        </button>
      </div>
      <div className="main-title">🔍 <span className="title-accent">The Better Paragraph</span> 🔍</div>
      <div className="subtitle">Read both paragraphs. Choose the stronger one. Explain WHY.</div>

      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        {/* Level selector buttons */}
        <div style={{ display: "flex", gap: 12, marginBottom: 28, maxWidth: 520, margin: "0 auto 28px" }}>
          {LEVELS.map(lv => {
            const count = EX2_PAIRS.filter(p => p.level === lv.key).length;
            const done = completedIds.filter(id => EX2_PAIRS.find(p => p.id === id)?.level === lv.key).length;
            const isActive = selectedLevel === lv.key;
            return (
              <div key={lv.key} className={`level-btn ${isActive ? "active" : ""}`}
                onClick={() => selectLevel(lv.key)}
                style={{ borderColor: isActive ? lv.color : "#e2e8f0", background: isActive ? lv.bg : "white" }}>
                <div style={{ fontSize: "1.8rem", marginBottom: 4 }}>{lv.emoji}</div>
                <div style={{ fontWeight: 900, fontSize: "1.05rem", color: lv.color }}>{lv.label}</div>
                <div style={{ fontWeight: 700, fontSize: "0.85rem", color: "#64748b", marginTop: 2 }}>{done}/{count} done</div>
              </div>
            );
          })}
        </div>

        {!selectedLevel && (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "#64748b", fontWeight: 700, fontSize: "1.15rem" }}>
            👆 Pick a difficulty level to start!
          </div>
        )}

        {selectedLevel && current && (
          <>
            {/* Topic badge */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, margin: "0 auto 20px", padding: "8px 22px", background: "white", borderRadius: 50, boxShadow: "0 2px 10px rgba(0,0,0,0.06)", fontWeight: 900, fontSize: "1.1rem", width: "fit-content", border: `2px solid ${LEVELS.find(l=>l.key===selectedLevel).border}` }}>
              <span>{LEVELS.find(l=>l.key===selectedLevel).emoji} {LEVELS.find(l=>l.key===selectedLevel).label}</span>
              <span style={{ color: "#94a3b8" }}>•</span>
              <span style={{ color: "#1e293b" }}>{current.topic}</span>
              <span style={{ color: "#94a3b8", fontSize: "0.9rem", fontWeight: 700 }}>({currentIdx + 1}/{pairsForLevel.length})</span>
            </div>

            {/* Instructions */}
            <div className="card" style={{ borderLeft: "5px solid #3b82f6", marginBottom: 20, maxWidth: 860 }}>
              <div style={{ fontSize: "1.05rem", fontWeight: 800, color: "#1e293b", lineHeight: 1.6 }}>
                📋 Read both paragraphs. Click the one you think is <strong>better written</strong>, then explain why. Think about:
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
                {["Main idea", "Specific details", "Word choice", "Sentence variety", "Flow", "Real vs. vague arguments"].map(tag => (
                  <span key={tag} style={{ padding: "4px 12px", borderRadius: 20, background: "#eff6ff", color: "#1e40af", fontWeight: 800, fontSize: "0.88rem", border: "1px solid #bfdbfe" }}>{tag}</span>
                ))}
              </div>
            </div>

            {/* Shared prompt — what both paragraphs are about */}
            <div style={{ textAlign: "center", marginBottom: 16, padding: "14px 22px", background: "#f0f9ff", borderRadius: 16, border: "2px solid #7dd3fc" }}>
              <span style={{ fontWeight: 900, fontSize: "1.3rem", color: "#0c4a6e" }}>📌 {current.prompt}</span>
            </div>

            {/* Side-by-side paragraphs */}
            <div className="paras-row" style={{ display: "flex", gap: 16, marginBottom: 20 }}>
              {["A", "B"].map(label => (
                <div key={label}
                  className={`para-side ${chosen === label ? "chosen" : ""} ${feedback && label === current.betterIs ? "correct" : ""}`}
                  onClick={() => !feedback && setChosen(label)}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      width: 36, height: 36, borderRadius: "50%", fontWeight: 900, fontSize: "1.1rem",
                      background: chosen === label ? "#3b82f6" : feedback && label === current.betterIs ? "#22c55e" : "#f1f5f9",
                      color: (chosen === label || (feedback && label === current.betterIs)) ? "white" : "#475569",
                      border: `2px solid ${chosen === label ? "#2563eb" : feedback && label === current.betterIs ? "#16a34a" : "#cbd5e1"}`
                    }}>{label}</span>
                    <span style={{ fontWeight: 900, fontSize: "1.1rem", color: "#1e293b" }}>Paragraph {label}</span>
                    {feedback && label === current.betterIs && <span style={{ marginLeft: "auto", fontSize: "0.85rem", fontWeight: 800, color: "#16a34a", background: "#dcfce7", padding: "3px 10px", borderRadius: 12 }}>✓ Better</span>}
                  </div>
                  <div style={{ fontSize: "1.05rem", lineHeight: 1.85, color: "#1e293b", fontWeight: 700 }}>
                    {label === "A" ? current.A : current.B}
                  </div>
                </div>
              ))}
            </div>

            {/* Justification */}
            {!feedback && (
              <div style={{ maxWidth: 860 }}>
                <div style={{ fontWeight: 900, fontSize: "1.05rem", textTransform: "uppercase", textAlign: "center", marginBottom: 8, color: "#7c3aed" }}>
                  ✍️ Why is your choice better? Be specific!
                </div>
                <textarea value={justification} onChange={e => setJustification(e.target.value)} disabled={loading}
                  placeholder="Explain what makes your chosen paragraph stronger. Mention specific things like main idea, details, word choice, sentence structure, flow..."
                  style={{ display: "block", width: "100%", minHeight: 140, fontSize: "1.05rem", lineHeight: 1.8, fontFamily: "'Nunito',sans-serif", fontWeight: 700, padding: "18px 22px", borderRadius: 20, border: "3px solid #c4b5fd", background: "white", color: "#1e293b", resize: "vertical", outline: "none", boxShadow: "0 2px 16px rgba(0,0,0,0.07)" }}
                />
                <button className="btn-primary" onClick={submitChoice} disabled={loading || !chosen}>
                  {loading ? "Checking..." : "🚀 Submit My Answer"}
                </button>
              </div>
            )}

            {/* Feedback */}
            <div ref={feedbackRef} style={{ maxWidth: 860 }}>
              {loading && <div className="card" style={{ marginTop: 22, textAlign: "center", padding: 36 }}><div className="loading-emoji">🔍</div><div style={{ fontWeight: 900, fontSize: "1.15rem", marginTop: 10, color: "#3b82f6" }}>Evaluating your reasoning<LoadingDots /></div></div>}

              {feedback && !loading && (feedback.error ? (
                <div className="card" style={{ marginTop: 22, border: "2px solid #fca5a5", textAlign: "center", fontSize: "1.15rem", fontWeight: 800, color: "#dc2626" }}>{feedback.error}</div>
              ) : (
                <div className="card" style={{ marginTop: 22 }}>
                  {/* Correct/incorrect */}
                  <div style={{ textAlign: "center", marginBottom: 20 }}>
                    <div style={{ fontSize: "1.5rem", fontWeight: 900, fontFamily: "'Lilita One',sans-serif", color: feedback.correct_choice ? "#16a34a" : current.level === "boss" ? "#7c3aed" : "#dc2626" }}>
                      {feedback.correct_choice 
                        ? "✅ You picked the right paragraph!" 
                        : current.level === "boss" 
                          ? "🪤 Aha — that was a trap!" 
                          : "🤔 Not quite — take another look!"}
                    </div>
                    <div style={{ color: "#475569", fontSize: "1.05rem", fontWeight: 700, marginTop: 6, lineHeight: 1.5 }}>{feedback.choice_comment}</div>
                  </div>

                  {/* Reasoning score */}
                  <div style={{ textAlign: "center", marginBottom: 20 }}>
                    <div style={{ fontSize: "1rem", fontWeight: 800, color: "#475569", marginBottom: 4 }}>Your Reasoning</div>
                    <div style={{ fontSize: "1.8rem" }}>{Array.from({ length: 5 }, (_, i) => <span key={i} style={{ margin: "0 2px" }}>{i < feedback.reasoning_score ? "⭐" : "☆"}</span>)}</div>
                  </div>

                  {/* Strengths */}
                  {feedback.strengths_noticed?.length > 0 && (
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontWeight: 900, fontSize: "1.05rem", color: "#166534", marginBottom: 8 }}>✅ Writing Qualities You Identified:</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{feedback.strengths_noticed.map((s, i) => <span key={i} style={{ padding: "5px 14px", borderRadius: 20, background: "#dcfce7", color: "#166534", fontWeight: 800, fontSize: "0.92rem" }}>{s}</span>)}</div>
                    </div>
                  )}

                  {/* Missed */}
                  {feedback.missed?.length > 0 && (
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontWeight: 900, fontSize: "1.05rem", color: "#b45309", marginBottom: 8 }}>💡 Good Things to Know for Next Time:</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{feedback.missed.map((m, i) => <span key={i} style={{ padding: "5px 14px", borderRadius: 20, background: "#fef9c3", color: "#854d0e", fontWeight: 800, fontSize: "0.92rem" }}>{m}</span>)}</div>
                    </div>
                  )}

                  {/* Teacher feedback */}
                  <div className="teacher-note">
                    <div style={{ fontWeight: 900, color: "#78350f", marginBottom: 6, fontSize: "1.1rem" }}>📝 Teacher's Feedback</div>
                    <div style={{ color: "#1e293b", fontSize: "1.05rem", lineHeight: 1.6, fontWeight: 700 }}>{feedback.feedback}</div>
                    {feedback.deep_example && (
                      <div style={{ marginTop: 12, padding: "12px 16px", borderRadius: 12, background: "white", border: "2px solid #e9d5ff" }}>
                        <div style={{ fontWeight: 900, fontSize: "0.92rem", color: "#7e22ce", marginBottom: 4 }}>🔬 Look Closer — Here's How Good Writing Works:</div>
                        <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#1e293b", lineHeight: 1.6 }}>{feedback.deep_example}</div>
                      </div>
                    )}
                    {feedback.tip && <div style={{ marginTop: 10, padding: "10px 16px", borderRadius: 12, background: "#eff6ff", border: "1px solid #93c5fd", color: "#1e3a8a", fontWeight: 800, fontSize: "0.95rem" }}>💡 Tip: {feedback.tip}</div>}
                  </div>

                  {/* Actions */}
                  <div style={{ textAlign: "center", marginTop: 24 }}>
                    {(!feedback.correct_choice || feedback.reasoning_score < 3) && (
                      <button className="btn-tryagain" onClick={resetCurrent}>✏️ Try This One Again</button>
                    )}
                    {pairsForLevel.length > 1 && (
                      <button className="btn-next" style={{ marginTop: 12 }} onClick={nextInLevel}>
                        {feedback.correct_choice && feedback.reasoning_score >= 3 ? "🔥 Next Challenge!" : "🔄 Try a Different Pair"}
                      </button>
                    )}
                    <button className="btn-secondary" style={{ marginTop: 12 }} onClick={() => { setSelectedLevel(null); setFeedback(null); setChosen(null); }}>
                      ← Back to Level Select
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ============================================================
// EXERCISE 3 — PROMPT THE AI
// ============================================================
const FORMAT_TRAITS = {
  news: { title: "📰 Newspaper Article", traits: "Written in third person. Leads with the most important fact. Neutral tone — presents both sides. Short paragraphs. Answers who, what, when, where, why." },
  letter: { title: "📝 Persuasive Letter", traits: "Addressed to a specific person. States a clear position up front. Uses evidence to support the argument. Respectful but firm. Ends with a call to action." },
  text: { title: "📱 Text to a Friend", traits: "Very casual and conversational. Short sentences, maybe incomplete. Personal reactions and opinions. Gets to the point fast." },
  social: { title: "📸 Social Media Post", traits: "Grabs attention in the first line. Short and punchy. Strong opinion or emotional hook. May use hashtags or a call to action." },
  essay: { title: "📄 Persuasive Essay", traits: "Has a clear thesis statement. Organized beginning, middle, end. Uses evidence and reasoning. Formal but not stiff. Strong conclusion." },
  speech: { title: "🎤 Student Council Speech", traits: "Speaks directly to audience ('you' and 'we'). Conversational but confident. Short punchy sentences. Builds to a clear ask." }
};

const EX3_SCENARIOS = [
  {
    id: "park", label: "🏞️ Park Closure",
    paragraph: `The city is planning to close Riverside Park next month. The park has been open for over fifty years. Many people use it for different activities. Some groups are unhappy about the decision. The city says it costs too much to maintain. There have been several meetings about it. No final decision has been made yet. People on both sides have strong opinions about what should happen.`,
    purposes: [
      { id: "news", label: "📰 Newspaper Article", desc: "A news report for the local paper" },
      { id: "letter", label: "📝 Persuasive Letter", desc: "A letter to the mayor arguing to keep it open" },
      { id: "text", label: "📱 Text to a Friend", desc: "Telling your friend what's happening" },
      { id: "social", label: "📸 Social Media Post", desc: "A post to get people's attention" }
    ]
  },
  {
    id: "lunch", label: "🍽️ Lunch Program",
    paragraph: `The school is thinking about changing the lunch program. Right now students can choose from several options. Some people think the food should be healthier. Others think students should have more choices. The cafeteria staff has been asked for their input. Parents have also shared their opinions about the situation. A committee will make a decision by the end of the semester. The changes would start next school year.`,
    purposes: [
      { id: "essay", label: "📄 Persuasive Essay", desc: "A persuasive essay for English class" },
      { id: "speech", label: "🎤 Student Council Speech", desc: "A speech to rally student support" },
      { id: "text", label: "📱 Text to a Friend", desc: "Telling your friend what's going on" },
      { id: "news", label: "📰 School Newspaper", desc: "An article for the school paper" }
    ]
  },
  {
    id: "concert", label: "🎵 Pop Concert",
    paragraph: `A popular singer is scheduled to perform at the city arena next month. Tickets went on sale last week. Many students at the school want to go. The concert is on a Thursday night. Some parents are worried about it being a school night. The tickets are expensive. A few students have suggested organizing a group trip. The school has not commented on the situation yet.`,
    purposes: [
      { id: "letter", label: "📝 Letter to Parents", desc: "Convincing your parents to let you go" },
      { id: "social", label: "📸 Social Media Post", desc: "Getting friends hyped about the concert" },
      { id: "essay", label: "📄 School Essay", desc: "An essay about why live music matters to teens" },
      { id: "news", label: "📰 School Newspaper", desc: "A news article about the concert buzz" }
    ]
  }
];

function Exercise3({ onBack }) {
  const [assignment, setAssignment] = useState(null);
  const [started, setStarted] = useState(false);
  const [currentParagraph, setCurrentParagraph] = useState("");
  const [studentInput, setStudentInput] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [finalFeedback, setFinalFeedback] = useState(null);
  const [showTraits, setShowTraits] = useState(false);
  const topRef = useRef(null);
  const feedbackRef = useRef(null);
  const inputRef = useRef(null);
  const historyEndRef = useRef(null);

  const scenario = assignment ? EX3_SCENARIOS.find(s => s.id === assignment.scenarioId) : null;
  const purpose = scenario ? scenario.purposes.find(p => p.id === assignment.purposeId) : null;

  const assignRandom = () => {
    const s = EX3_SCENARIOS[Math.floor(Math.random() * EX3_SCENARIOS.length)];
    const p = s.purposes[Math.floor(Math.random() * s.purposes.length)];
    setAssignment({ scenarioId: s.id, purposeId: p.id });
    setCurrentParagraph(s.paragraph);
    setStarted(false); setHistory([]); setStudentInput("");
    setIsDone(false); setFinalFeedback(null);
  };

  useEffect(() => { if (!assignment) assignRandom(); }, []);
  useEffect(() => { historyEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [history]);

  const sendPrompt = async () => {
    if (studentInput.trim().length < 10) return;
    setLoading(true);
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        model: "claude-sonnet-4-20250514", max_tokens: 800,
        system: `You edit a paragraph based on a student's specific instructions.

ORIGINAL PARAGRAPH (for reference — do not drift from this):
${scenario.paragraph}

CURRENT PARAGRAPH:
${currentParagraph}

THE STUDENT'S INSTRUCTION IS BELOW. YOU MUST FOLLOW THESE RULES:

1. Make ONLY the specific change the student described. Nothing else.
2. If the student asks to add a headline, add ONLY a headline. Do not rewrite other sentences.
3. If the student asks to change the tone of one sentence, change ONLY that sentence.
4. If the student's instruction is vague (like "make it better" or "make it more casual"), make the SMALLEST possible change that addresses it — change 1-2 words at most.
5. Do NOT add information, details, or ideas the student didn't mention.
6. Do NOT change the overall structure unless specifically asked.
7. WRITING LEVEL: Strong 8th/9th grader. No SAT words.
8. The result should be clearly traceable back to the original — a reader should recognize it as the same paragraph with targeted edits.

Think of yourself as a find-and-replace tool, not a rewriter. Change ONLY what's asked.

Respond with ONLY the edited paragraph. No commentary.`,
        messages: [{ role: "user", content: studentInput }]
      })});
      const d = await r.json();
      const newPara = d.content.map(i => i.text || "").join("\n").trim();
      setHistory(prev => [...prev, { input: studentInput, result: newPara }]);
      setCurrentParagraph(newPara);
      setStudentInput("");
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const finish = async () => {
    setIsDone(true); setLoading(true);
    const allInstructions = history.map((h,i) => `Prompt ${i+1}: ${h.input}`).join("\n");
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        model: "claude-sonnet-4-20250514", max_tokens: 1000,
        system: `You are a writing teacher giving feedback directly to a student. Speak to them as "you." Be honest, specific, and professional. Your tone should sound like a teacher who respects the student, not a cheerful peer. Avoid exclamation points, empty praise, and vague encouragement like "Great job!" or "really well!" Be direct about what works and what does not.

ORIGINAL: ${scenario.paragraph}
TARGET: ${purpose.label} — ${purpose.desc}
FINAL: ${currentParagraph}
STUDENT'S PROMPTS:\n${allInstructions}

Evaluate TWO things separately:
1. THE PARAGRAPH: Does it fit the target format? What specific choices are working? What could still be improved? Quote words or sentences from the paragraph.
2. THE PROMPTS: Were your instructions specific and effective? Which prompt made the biggest difference? What kind of prompt would help get an even better result?

Do NOT use exclamation points. Do NOT say things like "really well" or "great job" or "nice work." Be specific and constructive.

Respond ONLY valid JSON:
{"fit_score":1,"prompt_quality":1,"paragraph_feedback":"2-3 sentences about what works in the final paragraph and what could be better. Be specific and direct.","prompt_feedback":"2-3 sentences about the quality of your prompts. What was effective and what would help next time.","best_instruction":"quote their single best prompt"}`,
        messages: [{ role: "user", content: "Evaluate. JSON only." }]
      })});
      const d = await r.json();
      const t = d.content.map(i => i.text || "").join("\n");
      setFinalFeedback(JSON.parse(t.replace(/```json|```/g, "").trim()));
    } catch (e) { setFinalFeedback({ error: "Something went wrong!" }); }
    setLoading(false);
    setTimeout(() => feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
  };

  if (!assignment || !scenario) return <div className="app-bg"><SharedStyles /><div style={{textAlign:"center",padding:40}}>Loading...</div></div>;

  // --- Assignment screen ---
  if (!started) return (
    <div className="app-bg"><SharedStyles />
      <div className="section-wrapper"><button className="btn-back" onClick={onBack}>← Back to Exercises</button></div>
      <div className="main-title">🤖 <span className="title-accent">Prompt the AI</span> 🤖</div>
      <div className="subtitle">Direct the AI to transform a paragraph — one change at a time</div>
      <div className="section-wrapper">
        <div className="card" style={{ border: "3px solid #d8b4fe", marginBottom: 16 }}>
          <div style={{ fontWeight: 900, fontSize: "0.9rem", textTransform: "uppercase", color: "#7e22ce", marginBottom: 6 }}>📖 Your Starting Paragraph</div>
          <div style={{ fontSize: "1.1rem", lineHeight: 1.85, fontWeight: 700, color: "#1e293b" }}>{scenario.paragraph}</div>
        </div>
        <div className="card" style={{ borderLeft: "5px solid #a855f7", marginBottom: 16 }}>
          <div style={{ fontWeight: 900, fontSize: "1.2rem", color: "#7e22ce", marginBottom: 8 }}>🎯 Your Mission</div>
          <div style={{ fontWeight: 700, fontSize: "1rem", color: "#1e293b", marginBottom: 8 }}>Transform this into:</div>
          <div style={{ fontWeight: 900, fontSize: "1.6rem", color: "#7e22ce", lineHeight: 1.3, padding: "12px 16px", background: "#faf5ff", borderRadius: 14, border: "2px solid #d8b4fe", textAlign: "center" }}>{purpose.label}</div>
          <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#475569", marginTop: 8 }}>{purpose.desc}</div>
          {FORMAT_TRAITS[assignment.purposeId] && (
            <div style={{ marginTop: 10 }}>
              <span onClick={() => setShowTraits(!showTraits)} style={{ cursor: "pointer", fontWeight: 800, fontSize: "0.92rem", color: "#7e22ce", textDecoration: "underline" }}>
                {showTraits ? "Hide tips ▴" : "What makes a good one? ▾"}
              </span>
              {showTraits && <div style={{ marginTop: 8, padding: "12px 16px", background: "#faf5ff", borderRadius: 12, border: "1px solid #e9d5ff", fontSize: "0.95rem", fontWeight: 700, color: "#1e293b", lineHeight: 1.6 }}>{FORMAT_TRAITS[assignment.purposeId].traits}</div>}
            </div>
          )}
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 14, background: "#fffbeb", border: "2px solid #fcd34d", marginBottom: 20, fontSize: "0.95rem", fontWeight: 700, color: "#92400e", lineHeight: 1.5 }}>
          ⚡ <strong>How it works:</strong> You'll give the AI one instruction at a time. The AI will ONLY change what you tell it to. Build up to your final version step by step — like sculpting!
        </div>
        <button className="btn-primary" onClick={() => setStarted(true)}>🚀 Let's Go!</button>
        <button className="btn-secondary" onClick={assignRandom} style={{ width: "100%" }}>🔄 Different Assignment</button>
      </div>
    </div>
  );

  // --- Main exercise ---
  return (
    <div ref={topRef} className="app-bg"><SharedStyles />
      <style>{`
        .ex3-cols { display: flex; gap: 16px; margin-bottom: 16px; }
        .ex3-col { flex: 1; min-width: 0; }
        @media (max-width: 700px) { .ex3-cols { flex-direction: column; } }
      `}</style>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <button className="btn-back" onClick={() => { setStarted(false); setHistory([]); setCurrentParagraph(scenario.paragraph); setIsDone(false); setFinalFeedback(null); }}>← Start Over</button>
      </div>
      <div style={{ textAlign: "center", marginBottom: 4 }}>
        <span style={{ fontWeight: 900, fontSize: "1.1rem", fontFamily: "'Lilita One',sans-serif", color: "#7e22ce" }}>🤖 Prompt the AI</span>
      </div>
      <div style={{ textAlign: "center", marginBottom: 10 }}>
        <span onClick={() => setShowTraits(!showTraits)} style={{ display: "inline-block", fontWeight: 900, fontSize: "1.4rem", color: "#7e22ce", cursor: "pointer", padding: "8px 20px", background: "#faf5ff", borderRadius: 14, border: "2px solid #d8b4fe", textDecoration: "none" }} title="Click for tips">{purpose.label} <span style={{ fontSize: "0.9rem", opacity: 0.6 }}>ⓘ</span></span>
      </div>
      {showTraits && FORMAT_TRAITS[assignment.purposeId] && (
        <div style={{ maxWidth: 500, margin: "4px auto 8px", padding: "12px 16px", background: "#1e293b", color: "white", borderRadius: 14, fontSize: "0.92rem", fontWeight: 700, lineHeight: 1.6, boxShadow: "0 8px 32px rgba(0,0,0,0.2)", textAlign: "center" }}>
          <div style={{ fontWeight: 900, marginBottom: 4, color: "#c4b5fd" }}>{FORMAT_TRAITS[assignment.purposeId].title}</div>
          {FORMAT_TRAITS[assignment.purposeId].traits}
          <div onClick={() => setShowTraits(false)} style={{ marginTop: 6, color: "#94a3b8", fontSize: "0.82rem", cursor: "pointer", fontWeight: 800 }}>✕ close</div>
        </div>
      )}

      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Side by side: original + current */}
        <div className="ex3-cols">
          <div className="ex3-col">
            <div style={{ fontWeight: 900, fontSize: "0.85rem", textTransform: "uppercase", color: "#991b1b", marginBottom: 6, textAlign: "center" }}>📖 Original</div>
            <div style={{ background: "white", borderRadius: 16, padding: "16px 18px", border: "2px solid #fecaca", fontSize: "1rem", lineHeight: 1.8, fontWeight: 700, color: "#1e293b", minHeight: 200 }}>
              {scenario.paragraph}
            </div>
          </div>
          <div className="ex3-col">
            <div style={{ fontWeight: 900, fontSize: "0.85rem", textTransform: "uppercase", color: "#166534", marginBottom: 6, textAlign: "center" }}>📝 Current Version (editable)</div>
            <textarea value={currentParagraph} onChange={e => setCurrentParagraph(e.target.value)} style={{ display: "block", width: "100%", background: "white", borderRadius: 16, padding: "16px 18px", border: `2px solid ${history.length > 0 ? "#86efac" : "#e2e8f0"}`, fontSize: "1rem", lineHeight: 1.8, fontWeight: 700, color: "#1e293b", minHeight: 200, fontFamily: "'Nunito',sans-serif", resize: "vertical", outline: "none" }} />
          </div>
        </div>

        {/* Prompt history — always visible, scrollable */}
        {history.length > 0 && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 900, fontSize: "0.88rem", color: "#64748b", marginBottom: 6 }}>📜 Your Prompts ({history.length})</div>
            <div style={{ maxHeight: 160, overflowY: "auto", borderRadius: 14, border: "1px solid #e2e8f0", background: "#f8fafc", padding: "8px 12px" }}>
              {history.map((h, i) => (
                <div key={i} style={{ padding: "6px 10px", borderRadius: 10, marginBottom: 4, borderLeft: "3px solid #c4b5fd", background: "white" }}>
                  <span style={{ fontWeight: 800, fontSize: "0.82rem", color: "#7e22ce" }}>#{i+1}</span>
                  <span style={{ fontWeight: 700, fontSize: "0.9rem", color: "#334155", marginLeft: 8 }}>"{h.input}"</span>
                </div>
              ))}
              <div ref={historyEndRef} />
            </div>
          </div>
        )}

        {/* Input */}
        {!isDone && (
          <div ref={inputRef}>
            <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "#475569", marginBottom: 6 }}>
              {history.length === 0 ? "What's your first change? Tell the AI ONE specific thing to do:" : "What's next? Give the AI ONE more instruction:"}
            </div>
            <textarea value={studentInput} onChange={e => setStudentInput(e.target.value)} disabled={loading}
              placeholder='e.g. "Add a catchy headline at the top" or "Change the first sentence to sound more urgent"'
              style={{ display: "block", width: "100%", minHeight: 80, fontSize: "1rem", lineHeight: 1.7, fontFamily: "'Nunito',sans-serif", fontWeight: 700, padding: "14px 18px", borderRadius: 16, border: "3px solid #c4b5fd", background: "white", color: "#1e293b", resize: "vertical", outline: "none" }}
            />
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 12, flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={sendPrompt} disabled={loading || studentInput.trim().length < 10} style={{ margin: 0, padding: "14px 36px", fontSize: "1.1rem" }}>
                {loading ? "Updating..." : "🚀 Send"}
              </button>
              {history.length >= 2 && (
                <button className="btn-next" onClick={finish} disabled={loading} style={{ margin: 0, padding: "14px 36px", fontSize: "1.1rem" }}>
                  ✅ I'm Done!
                </button>
              )}
            </div>
            {history.length === 1 && <div style={{ textAlign: "center", marginTop: 8, fontWeight: 700, fontSize: "0.88rem", color: "#94a3b8" }}>Keep going — make at least 2 changes before finishing</div>}
          </div>
        )}

        {/* Final feedback */}
        <div ref={feedbackRef}>
          {isDone && loading && <div className="card" style={{ marginTop: 20, textAlign: "center", padding: 30 }}><div className="loading-emoji">📝</div><div style={{ fontWeight: 900, fontSize: "1.1rem", marginTop: 10, color: "#7e22ce" }}>Checking your work<LoadingDots /></div></div>}
          {isDone && finalFeedback && !loading && (finalFeedback.error ? (
            <div className="card" style={{ marginTop: 20, border: "2px solid #fca5a5", textAlign: "center", fontWeight: 800, color: "#dc2626" }}>{finalFeedback.error}</div>
          ) : (
            <div className="card" style={{ marginTop: 20 }}>
              <div style={{ display: "flex", gap: 20, justifyContent: "center", marginBottom: 16 }}>
                {[{ label: "Fits Purpose", score: finalFeedback.fit_score },
                  { label: "Prompt Quality", score: finalFeedback.prompt_quality }
                ].map(s => (
                  <div key={s.label} style={{ textAlign: "center" }}>
                    <div style={{ fontWeight: 800, fontSize: "0.88rem", color: "#475569" }}>{s.label}</div>
                    <div style={{ fontSize: "1.4rem" }}>{Array.from({ length: 5 }, (_, i) => <span key={i}>{i < s.score ? "⭐" : "☆"}</span>)}</div>
                  </div>
                ))}
              </div>

              {/* Paragraph feedback */}
              <div style={{ padding: "14px 18px", borderRadius: 14, background: "#f0fdf4", border: "2px solid #86efac", marginBottom: 12 }}>
                <div style={{ fontWeight: 900, fontSize: "1rem", color: "#166534", marginBottom: 6 }}>📝 Your Paragraph</div>
                <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#1e293b", lineHeight: 1.6 }}>{finalFeedback.paragraph_feedback}</div>
              </div>

              {/* Prompt feedback */}
              <div style={{ padding: "14px 18px", borderRadius: 14, background: "#eff6ff", border: "2px solid #93c5fd", marginBottom: 12 }}>
                <div style={{ fontWeight: 900, fontSize: "1rem", color: "#1e3a8a", marginBottom: 6 }}>🚀 Your Prompts</div>
                <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#1e293b", lineHeight: 1.6 }}>{finalFeedback.prompt_feedback}</div>
              </div>

              {/* Best move */}
              {finalFeedback.best_instruction && (
                <div style={{ padding: "12px 16px", borderRadius: 14, background: "#faf5ff", border: "2px solid #e9d5ff", marginBottom: 10 }}>
                  <div style={{ fontWeight: 900, fontSize: "0.92rem", color: "#7e22ce", marginBottom: 4 }}>🌟 Best Move:</div>
                  <div style={{ fontWeight: 700, fontSize: "0.92rem", color: "#1e293b", fontStyle: "italic" }}>"{finalFeedback.best_instruction}"</div>
                </div>
              )}

              <div style={{ textAlign: "center", marginTop: 16 }}>
                <button className="btn-tryagain" onClick={assignRandom}>🔄 Try Another</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// EXERCISE 4
// ============================================================
const EX4_PROMPTS = [
  "Write about a moment that changed how you see something.",
  "Describe a time you realized someone in your life mattered more than you thought.",
  "Write about something you used to believe that you don't anymore."
];

const VOICE_CHECKLIST = [
  "Does this sound like how you actually talk?",
  "Is there a specific moment only YOU could describe?",
  "Are there words you would never use in real conversation?",
  "Does the ending match what you really felt, or does it just sound nice?",
  "Could literally anyone have written this, or is it clearly yours?"
];

function Exercise4({ onBack }) {
  const [prompt, setPrompt] = useState(() => EX4_PROMPTS[Math.floor(Math.random() * EX4_PROMPTS.length)]);
  const [phase, setPhase] = useState("intro");
  const [draft, setDraft] = useState("");
  const [firstDraft, setFirstDraft] = useState("");
  const [studentInput, setStudentInput] = useState("");
  const [aiReply, setAiReply] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [showChecklist, setShowChecklist] = useState(false);
  const [revisionRound, setRevisionRound] = useState(1);
  const feedbackRef = useRef(null);

  const callAI = async (sysLines, userMsg) => {
    const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
      model: "claude-sonnet-4-20250514", max_tokens: 800,
      system: sysLines.join("\n"),
      messages: [{ role: "user", content: userMsg }]
    })});
    const d = await r.json();
    return d.content.map(i => i.text || "").join("\n").trim();
  };

  const generateFirst = async () => {
    if (studentInput.trim().length < 10) return;
    setLoading(true);
    try {
      const sys = [];
      sys.push("You are an AI writing assistant. A student wants you to write a personal essay responding to this prompt: " + prompt);
      sys.push("");
      sys.push("RULES:");
      sys.push("1. Follow the student instructions.");
      sys.push("2. If the student does NOT specify their age or grade level, write like a competent adult. Use vocabulary like perspective, significant, cultivated, resilience.");
      sys.push("3. If the student DOES specify their age or grade, match that level.");
      sys.push("4. If the student gives vague instructions, produce a vague generic essay. Do NOT invent details they did not give you.");
      sys.push("5. If the student gives specific personal details, use exactly those details.");
      sys.push("6. Do NOT add details the student did not provide.");
      sys.push("7. The essay should be 4-7 sentences.");
      sys.push("");
      sys.push("Respond with ONLY the essay. No commentary.");
      const result = await callAI(sys, studentInput);
      setDraft(result);
      setFirstDraft(result);
      setHistory([{ type: "prompt", text: studentInput }]);
      setStudentInput("");
      setPhase("working");
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const doRewrite = async () => {
    if (studentInput.trim().length < 5) return;
    setLoading(true);
    try {
      const sys = [];
      sys.push("You are helping a student revise their personal essay for this prompt: " + prompt);
      sys.push("");
      sys.push("CURRENT DRAFT:");
      sys.push(draft);
      sys.push("");
      sys.push("The student wants changes. Their instruction is below.");
      sys.push("");
      sys.push("RULES:");
      sys.push("1. Make ONLY the changes the student asks for. Keep everything else the same.");
      sys.push("2. If the student specifies age or grade, adjust the writing level.");
      sys.push("3. If the student gives personal details, weave them in naturally.");
      sys.push("4. Do NOT add details the student did not provide.");
      sys.push("5. Do NOT change things the student did not mention.");
      sys.push("6. Keep it 4-7 sentences.");
      sys.push("");
      sys.push("Respond with ONLY the revised essay. No commentary.");
      const result = await callAI(sys, studentInput);
      setDraft(result);
      setHistory(prev => [...prev, { type: "rewrite", text: studentInput }]);
      setStudentInput("");
      setAiReply("");
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const doAsk = async () => {
    if (studentInput.trim().length < 5) return;
    setLoading(true);
    try {
      const sys = [];
      sys.push("You are a helpful writing assistant for a middle school student (ages 11-14).");
      sys.push("They are working on a personal essay for this prompt: " + prompt);
      sys.push("");
      sys.push("Their current draft:");
      sys.push(draft);
      sys.push("");
      sys.push("Answer their question helpfully and briefly. Keep your answer to 2-3 sentences.");
      sys.push("If they ask for synonyms, give 4-5 options.");
      sys.push("If they ask for advice, be specific to their draft.");
      sys.push("Do NOT rewrite their essay. Just answer the question.");
      const result = await callAI(sys, studentInput);
      setAiReply(result);
      setHistory(prev => [...prev, { type: "question", text: studentInput, reply: result }]);
      setStudentInput("");
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const doEvaluation = async () => {
    setLoading(true);
    try {
      const instrSummary = history.map((h, i) => "#" + (i + 1) + " (" + h.type + "): " + h.text).join("\n");
      const sys = [];
      sys.push("You are a writing teacher giving feedback directly to a student. Talk TO them using you and your. Never say the student or this student. Never reference their age or grade in your feedback.");
      sys.push("");
      sys.push("PROMPT: " + prompt);
      sys.push("FIRST DRAFT: " + firstDraft);
      sys.push("CURRENT VERSION: " + draft);
      sys.push("STUDENT ACTIONS:");
      sys.push(instrSummary);
      sys.push("");
      sys.push("Give feedback on two things, speaking directly to the student:");
      sys.push("");
      sys.push("1. VOICE: Does this essay sound like it was all written by the same person? Flag any parts where the voice shifts - like if some sentences sound casual and personal but others sound formal or polished in a way that feels like a different writer. Do NOT suggest simpler vocabulary. Instead, point out inconsistency. Example: Some parts of your writing sound more formal than others. The voice of the writer should be consistent throughout. Or: The first two sentences sound like you, but the ending sounds like someone else wrote it.");
      sys.push("");
      sys.push("2. AUTHENTICITY: Does this feel like YOUR real story, or could anyone have written it? If it is generic, suggest what kind of specific detail would make it feel real. Example: You say you felt proud, but a specific image or moment showing that pride would be much stronger.");
      sys.push("");
      sys.push("Also comment briefly on how well they directed the AI and edited their work.");
      sys.push("");
      sys.push("Be SPECIFIC. Quote phrases from the essay. Talk directly to the student as you.");
      sys.push('Respond ONLY valid JSON with keys: voice (string about voice consistency), authenticity (string about specific details), prompts (string about how they directed the AI), top_fix (string - the single most important fix as a direct instruction to the student using you), score (number 1 to 5)');
      const result = await callAI(sys, "Evaluate. JSON only.");
      setEvaluation(JSON.parse(result.replace(/```json|```/g, "").trim()));
      setPhase("evaluated");
    } catch (e) { setEvaluation({ error: "Something went wrong!" }); setPhase("evaluated"); }
    setLoading(false);
    setTimeout(() => { if (feedbackRef.current) feedbackRef.current.scrollIntoView({ behavior: "smooth", block: "start" }); }, 200);
  };

  const goBackToRevise = () => { setPhase("working"); setEvaluation(null); setRevisionRound(r => r + 1); };

  const resetAll = () => {
    setPrompt(EX4_PROMPTS[Math.floor(Math.random() * EX4_PROMPTS.length)]);
    setPhase("intro"); setDraft(""); setFirstDraft("");
    setHistory([]); setStudentInput(""); setAiReply("");
    setEvaluation(null); setShowChecklist(false); setRevisionRound(1);
  };

  return (
    <div className="app-bg"><SharedStyles />
      {phase === "intro" ? (
        <div>
          <div className="section-wrapper"><button className="btn-back" onClick={onBack}>{"<- Back to Exercises"}</button></div>
          <div className="main-title"><span className="title-accent">Make It Yours</span></div>
          <div className="subtitle">Direct the AI to write a personal essay. Then make it sound like YOU.</div>
          <div className="section-wrapper">
            <div className="card" style={{ borderLeft: "5px solid #ec4899", marginBottom: 16 }}>
              <div style={{ fontWeight: 900, fontSize: "1.15rem", color: "#be185d", marginBottom: 8 }}>Your Writing Prompt</div>
              <div style={{ fontSize: "1.2rem", lineHeight: 1.7, fontWeight: 800, color: "#1e293b", fontStyle: "italic" }}>{prompt}</div>
            </div>
            <div className="card" style={{ border: "2px solid #fcd34d", marginBottom: 16, background: "#fffbeb" }}>
              <div style={{ fontWeight: 900, fontSize: "1rem", color: "#92400e", marginBottom: 6 }}>How it works:</div>
              <div style={{ fontWeight: 700, fontSize: "0.98rem", color: "#1e293b", lineHeight: 1.7 }}>Give the AI your instructions and see what it comes up with. Then you can edit the draft yourself, ask the AI to make changes, or ask the AI questions.</div>
            </div>
            <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "#475569", marginBottom: 6 }}>What do you want to write about?</div>
            <textarea value={studentInput} onChange={e => setStudentInput(e.target.value)} disabled={loading} placeholder="e.g. Write a paragraph about a time I changed my mind about something important..." style={{ display: "block", width: "100%", minHeight: 100, fontSize: "1rem", lineHeight: 1.7, fontFamily: "'Nunito',sans-serif", fontWeight: 700, padding: "14px 18px", borderRadius: 16, border: "3px solid #f9a8d4", background: "white", color: "#1e293b", resize: "vertical", outline: "none" }} />
            <button className="btn-primary" onClick={generateFirst} disabled={loading || studentInput.trim().length < 10} style={{ marginTop: 14, background: "linear-gradient(135deg, #ec4899, #8b5cf6)" }}>
              {loading ? "AI is writing..." : "See What the AI Writes"}
            </button>
          </div>
        </div>
      ) : phase === "complete" ? (
        <div>
          <div style={{ maxWidth: 600, margin: "0 auto", padding: "40px 20px", textAlign: "center" }}>
            <div style={{ fontSize: "3rem", marginBottom: 16 }}>{"\u2728"}</div>
            <div style={{ fontWeight: 900, fontSize: "1.6rem", fontFamily: "'Lilita One',sans-serif", color: "#1e293b", marginBottom: 20 }}>Nice work. Now think about what just happened.</div>
            <div style={{ textAlign: "left", maxWidth: 500, margin: "0 auto" }}>
              <div style={{ fontWeight: 700, fontSize: "1.05rem", color: "#334155", lineHeight: 1.8, marginBottom: 16 }}>
                The AI followed your instructions. But the first draft did not sound like you. It could not sound like you, because it does not know you.
              </div>
              <div style={{ fontWeight: 700, fontSize: "1.05rem", color: "#334155", lineHeight: 1.8, marginBottom: 16 }}>
                To fix that, you had to know what your own voice sounds like. You had to recognize what felt real and what felt fake. You had to give the AI specific details that only you could know.
              </div>
              <div style={{ fontWeight: 700, fontSize: "1.05rem", color: "#334155", lineHeight: 1.8, marginBottom: 16 }}>
                That is the skill. Not the AI. You.
              </div>
              <div style={{ fontWeight: 800, fontSize: "1.05rem", color: "#7e22ce", lineHeight: 1.8 }}>
                The better you understand writing, the more powerful every AI tool becomes. That is true now, and it will be true for every AI tool you use for the rest of your life.
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 30, flexWrap: "wrap" }}>
              <button className="btn-tryagain" onClick={resetAll} style={{ margin: 0 }}>{"Try Another Prompt"}</button>
              <button className="btn-back" onClick={onBack}>{"Back to Exercises"}</button>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <button className="btn-back" onClick={resetAll}>{"<- Start Over"}</button>
          </div>
          <div style={{ textAlign: "center", marginBottom: 4 }}>
            <span style={{ fontWeight: 900, fontSize: "1.1rem", fontFamily: "'Lilita One',sans-serif", color: "#ec4899" }}>Make It Yours</span>
            {revisionRound > 1 && <span style={{ fontWeight: 700, fontSize: "0.88rem", color: "#94a3b8", marginLeft: 8 }}>{"Round " + revisionRound}</span>}
          </div>
          <div style={{ textAlign: "center", marginBottom: 12, fontWeight: 700, fontSize: "0.92rem", color: "#64748b", fontStyle: "italic", maxWidth: 500, margin: "0 auto 12px" }}>{prompt}</div>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <div style={{ fontWeight: 900, fontSize: "0.9rem", textTransform: "uppercase", color: "#166534", marginBottom: 6 }}>Your Essay (edit directly or use the AI below)</div>
            <textarea value={draft} onChange={e => setDraft(e.target.value)} disabled={phase === "evaluated"} style={{ display: "block", width: "100%", minHeight: 180, fontSize: "1.05rem", lineHeight: 1.9, fontFamily: "'Nunito',sans-serif", fontWeight: 700, padding: "18px 22px", borderRadius: 18, border: "3px solid #86efac", background: "white", color: "#1e293b", resize: "vertical", outline: "none" }} />
            <div style={{ marginTop: 10, marginBottom: 14 }}>
              <div onClick={() => setShowChecklist(!showChecklist)} style={{ cursor: "pointer", fontWeight: 900, fontSize: "0.9rem", color: "#be185d" }}>
                {showChecklist ? "Hide" : "Show"}{" Voice Check"}
              </div>
              {showChecklist && (
                <div style={{ marginTop: 6, padding: "12px 16px", borderRadius: 14, background: "#fdf2f8", border: "2px solid #fbcfe8" }}>
                  {VOICE_CHECKLIST.map((q, i) => (
                    <div key={i} style={{ padding: "3px 0", fontWeight: 700, fontSize: "0.93rem", color: "#1e293b", lineHeight: 1.5 }}>
                      <span style={{ color: "#ec4899", marginRight: 8 }}>{"*"}</span>{q}
                    </div>
                  ))}
                </div>
              )}
            </div>
            {aiReply && (
              <div style={{ padding: "14px 18px", borderRadius: 14, background: "#eff6ff", border: "2px solid #93c5fd", marginBottom: 14 }}>
                <div style={{ fontWeight: 900, fontSize: "0.9rem", color: "#1e3a8a", marginBottom: 4 }}>AI says:</div>
                <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#1e293b", lineHeight: 1.6 }}>{aiReply}</div>
              </div>
            )}
            {phase === "working" && (
              <div>
                <textarea value={studentInput} onChange={e => setStudentInput(e.target.value)} disabled={loading} placeholder='Tell the AI what to change, or ask a question like "What are some synonyms for happy?"' style={{ display: "block", width: "100%", minHeight: 70, fontSize: "1rem", lineHeight: 1.7, fontFamily: "'Nunito',sans-serif", fontWeight: 700, padding: "12px 16px", borderRadius: 16, border: "3px solid #e2e8f0", background: "white", color: "#1e293b", resize: "vertical", outline: "none" }} />
                <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 10, flexWrap: "wrap" }}>
                  <button className="btn-primary" onClick={doRewrite} disabled={loading || studentInput.trim().length < 5} style={{ margin: 0, padding: "12px 28px", fontSize: "1rem", background: "linear-gradient(135deg, #ec4899, #8b5cf6)" }}>
                    {loading ? "Working..." : "Rewrite"}
                  </button>
                  <button onClick={doAsk} disabled={loading || studentInput.trim().length < 5} style={{ margin: 0, padding: "12px 28px", fontSize: "1rem", fontWeight: 800, fontFamily: "'Nunito',sans-serif", borderRadius: 16, border: "3px solid #93c5fd", background: "white", color: "#1e3a8a", cursor: "pointer" }}>
                    {"Ask AI"}
                  </button>
                  <button className="btn-next" onClick={doEvaluation} disabled={loading} style={{ margin: 0, padding: "12px 28px", fontSize: "1rem" }}>
                    {"Check My Work"}
                  </button>
                </div>
              </div>
            )}
            {history.length > 0 && (
              <details style={{ marginTop: 14 }}>
                <summary style={{ cursor: "pointer", fontWeight: 800, fontSize: "0.88rem", color: "#64748b" }}>{"History (" + history.length + ")"}</summary>
                <div style={{ maxHeight: 160, overflowY: "auto", borderRadius: 14, border: "1px solid #e2e8f0", background: "#f8fafc", padding: "8px 12px", marginTop: 6 }}>
                  {history.map((h, i) => (
                    <div key={i} style={{ padding: "6px 10px", borderRadius: 10, marginBottom: 4, borderLeft: h.type === "question" ? "3px solid #93c5fd" : "3px solid #f9a8d4", background: "white" }}>
                      <span style={{ fontWeight: 800, fontSize: "0.8rem", color: h.type === "question" ? "#1e3a8a" : "#be185d" }}>{"#" + (i + 1) + " " + h.type}</span>
                      <span style={{ fontWeight: 700, fontSize: "0.88rem", color: "#334155", marginLeft: 8 }}>{h.text}</span>
                      {h.reply && <div style={{ fontWeight: 700, fontSize: "0.85rem", color: "#475569", marginTop: 4, fontStyle: "italic" }}>{"AI: " + h.reply}</div>}
                    </div>
                  ))}
                </div>
              </details>
            )}
            <div ref={feedbackRef}>
              {phase === "evaluated" && evaluation && !evaluation.error && (
                <div className="card" style={{ marginTop: 20 }}>
                  <div style={{ textAlign: "center", marginBottom: 16 }}>
                    <div style={{ fontWeight: 800, fontSize: "0.88rem", color: "#475569" }}>Overall</div>
                    <div style={{ fontSize: "1.4rem" }}>{Array.from({ length: 5 }, (_, i) => <span key={i}>{i < (evaluation.score || 3) ? "\u2B50" : "\u2606"}</span>)}</div>
                  </div>
                  <div style={{ padding: "14px 18px", borderRadius: 14, background: "#fdf2f8", border: "2px solid #fbcfe8", marginBottom: 12 }}>
                    <div style={{ fontWeight: 900, fontSize: "1rem", color: "#be185d", marginBottom: 6 }}>Voice</div>
                    <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#1e293b", lineHeight: 1.6 }}>{evaluation.voice}</div>
                  </div>
                  <div style={{ padding: "14px 18px", borderRadius: 14, background: "#eff6ff", border: "2px solid #93c5fd", marginBottom: 12 }}>
                    <div style={{ fontWeight: 900, fontSize: "1rem", color: "#1e3a8a", marginBottom: 6 }}>Details and Authenticity</div>
                    <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#1e293b", lineHeight: 1.6 }}>{evaluation.authenticity}</div>
                  </div>
                  <div style={{ padding: "14px 18px", borderRadius: 14, background: "#f0fdf4", border: "2px solid #86efac", marginBottom: 12 }}>
                    <div style={{ fontWeight: 900, fontSize: "1rem", color: "#166534", marginBottom: 6 }}>Your Prompts</div>
                    <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#1e293b", lineHeight: 1.6 }}>{evaluation.prompts}</div>
                  </div>
                  {evaluation.top_fix && (
                    <div style={{ padding: "14px 18px", borderRadius: 14, background: "#fffbeb", border: "2px solid #fcd34d", marginBottom: 12 }}>
                      <div style={{ fontWeight: 900, fontSize: "1rem", color: "#92400e", marginBottom: 6 }}>Top Thing to Fix</div>
                      <div style={{ fontWeight: 800, fontSize: "1rem", color: "#1e293b", lineHeight: 1.6 }}>{evaluation.top_fix}</div>
                    </div>
                  )}
                  <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 20, flexWrap: "wrap" }}>
                    <button className="btn-primary" onClick={goBackToRevise} style={{ margin: 0, padding: "14px 36px", fontSize: "1.1rem", background: "linear-gradient(135deg, #ec4899, #8b5cf6)" }}>{"Go Back and Fix It"}</button>
                    {(revisionRound >= 2 && (evaluation.score || 0) >= 4) || revisionRound >= 3 ? <button className="btn-next" onClick={() => setPhase("complete")} style={{ margin: 0, padding: "14px 36px", fontSize: "1.1rem" }}>{"I'm Done"}</button> : null}
                    {revisionRound >= 2 && <button className="btn-tryagain" onClick={resetAll} style={{ margin: 0 }}>{"Try a New Prompt"}</button>}
                  </div>
                </div>
              )}
              {phase === "evaluated" && evaluation && evaluation.error && (
                <div className="card" style={{ marginTop: 20, border: "2px solid #fca5a5", textAlign: "center", fontWeight: 800, color: "#dc2626" }}>{evaluation.error}</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



// MAIN APP
// ============================================================
export default function App() {
  const [screen, setScreen] = useState("disclaimer");
  return screen === "disclaimer" ? (
    <div className="app-bg">
      <SharedStyles />
      <div style={{ maxWidth: 620, margin: "0 auto", paddingTop: 40 }}>
        <div className="card" style={{ textAlign: "center", padding: "40px 32px" }}>
          <div style={{ fontFamily: "'Lilita One', 'Nunito', sans-serif", fontSize: "1.8rem", color: "#1e293b", marginBottom: 20 }}>Writing Skills Lab <span style={{ fontSize: "1rem", color: "#8b5cf6", fontFamily: "'Nunito', sans-serif", fontWeight: 800 }}>Prototype</span></div>
          <p style={{ fontSize: "1.05rem", fontWeight: 700, color: "#475569", lineHeight: 1.7, marginBottom: 16 }}>This is a working proof of concept, not a finished classroom tool. It is designed to demonstrate an approach to teaching writing and AI — one where students develop critical thinking skills that make AI useful, rather than using AI as a substitute for thinking.</p>
          <p style={{ fontSize: "1.05rem", fontWeight: 700, color: "#475569", lineHeight: 1.7, marginBottom: 16 }}>The exercises, content, and interface are all works in progress. If you are evaluating the idea, focus on the underlying approach, not the execution details.</p>
          <p style={{ fontSize: "1.05rem", fontWeight: 700, color: "#475569", lineHeight: 1.7, marginBottom: 28 }}>What you see here is a starting point, not a final product.</p>
          <button className="btn-primary" onClick={() => setScreen("home")} style={{ background: "linear-gradient(135deg, #8b5cf6, #3b82f6)" }}>Continue →</button>
        </div>
      </div>
    </div>
  )
  : screen === "home" ? <HomePage onSelect={setScreen} />
    : screen === "ex1" ? <Exercise1 onBack={() => setScreen("home")} />
    : screen === "ex2" ? <Exercise2 onBack={() => setScreen("home")} />
    : screen === "ex3" ? <Exercise3 onBack={() => setScreen("home")} />
    : screen === "ex4" ? <Exercise4 onBack={() => setScreen("home")} />
    : <HomePage onSelect={setScreen} />;
}
