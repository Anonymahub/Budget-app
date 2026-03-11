import { useState, useRef, useEffect } from "react";
import { CATEGORIES } from "../data";

const SUGG = {
  fr:["Salaire 500 000 ce mois","Loyer 120 000 et électricité 15 000","Dépensé 80 000 en nourriture","Économisé 50 000 pour urgences","Frais de scolarité 200 000","Side hustle 150 000"],
  en:["Salary 500 this month","Rent 120 and electricity 30","Spent 80 on food","Saved 50 for emergency","School fees 200","Side hustle income 150"],
};

export default function Assistant({ budget, setBudget, lang, tx, T, setPage, setActiveTab }) {
  const [messages, setMessages] = useState([{ role:"assistant", text:tx.chatWelcome }]);
  const [input, setInput]       = useState("");
  const [loading, setLoading]   = useState(false);
  const endRef  = useRef(null);
  const inputRef= useRef(null);

  useEffect(()=>{ endRef.current?.scrollIntoView({behavior:"smooth"}); },[messages,loading]);

  const callAI = async (msg) => {
    const prompt = `Extract budget amounts from this message and map to:
INCOME: ${CATEGORIES.income.join(", ")}
FIXED EXPENSES: ${CATEGORIES.fixed.join(", ")}
VARIABLE EXPENSES: ${CATEGORIES.variable.join(", ")}
SAVINGS: ${CATEGORIES.savings.join(", ")}
Reply ONLY valid JSON no markdown:
{"updates":{"income":{},"fixed":{},"variable":{},"savings":{}},"reply":"${lang==="fr"?"Courte confirmation amicale en français 2 phrases max":"Short friendly confirmation in English 2 sentences max"}"}
Numbers only no currency symbols. Map to exact category names above.
User message: ${msg}`;

    const res = await fetch("/api/gemini", {
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({ prompt }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    return JSON.parse(data.text.replace(/```json|```/g,"").trim());
  };

  const send = async (text) => {
    const msg = (text||input).trim();
    if (!msg||loading) return;
    setInput("");
    setMessages(p=>[...p,{role:"user",text:msg}]);
    setLoading(true);
    try {
      const res = await callAI(msg);
      const nb = {...budget};
      for (const s of ["income","fixed","variable","savings"])
        if (res.updates?.[s])
          for (const [k,v] of Object.entries(res.updates[s]))
            if (k in nb[s]) nb[s][k] = v==null?"":String(v);
      setBudget(nb);
      setMessages(p=>[...p,{role:"assistant",text:res.reply}]);
      const first = Object.entries(res.updates||{}).find(([,v])=>v&&Object.keys(v).length>0);
      if (first) setActiveTab(first[0]);
    } catch(e) {
      const isQuota = e.message?.toLowerCase().includes("quota")||e.message?.toLowerCase().includes("429");
      setMessages(p=>[...p,{role:"assistant",text:isQuota?tx.apiError:"⚠️ "+e.message}]);
    }
    setLoading(false);
  };

  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      {/* Header */}
      <div style={{ background:T.accent, padding:"52px 20px 20px", flexShrink:0 }}>
        <div style={{ fontSize:28, fontWeight:900, color:"#fff", letterSpacing:"-.8px", marginBottom:4 }}>{tx.chatTitle}</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,.8)", fontWeight:400 }}>{tx.chatDesc}</div>
      </div>

      {/* Messages */}
      <div style={{ flex:1, overflowY:"auto", padding:"16px 16px 8px", background:T.bg }}>
        {messages.map((m,i)=>(
          <div key={i} className="msg" style={{ marginBottom:14, display:"flex", flexDirection:m.role==="user"?"row-reverse":"row", alignItems:"flex-end", gap:8 }}>
            {m.role==="assistant" && (
              <div style={{ width:36, height:36, borderRadius:"50%", background:T.accent, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:900, color:"#fff", flexShrink:0 }}>B</div>
            )}
            <div style={{ maxWidth:"80%", padding:"12px 16px", borderRadius:m.role==="user"?"20px 20px 4px 20px":"20px 20px 20px 4px", background:m.role==="user"?T.msgUser:T.msgAI, color:m.role==="user"?T.msgUserText:T.msgAIText, fontSize:15, lineHeight:1.65, fontWeight:400, border:m.role==="assistant"?`1px solid ${T.border}`:"none" }}>
              {m.text.split("\n").map((l,j)=><p key={j} style={{margin:"2px 0"}}>{l}</p>)}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display:"flex", alignItems:"flex-end", gap:8, marginBottom:14 }}>
            <div style={{ width:36, height:36, borderRadius:"50%", background:T.accent, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:900, color:"#fff", flexShrink:0 }}>B</div>
            <div style={{ padding:"14px 18px", background:T.msgAI, border:`1px solid ${T.border}`, borderRadius:"20px 20px 20px 4px", display:"flex", gap:6 }}>
              {["d1","d2","d3"].map(d=><span key={d} className={d} style={{ display:"block", width:8, height:8, borderRadius:"50%", background:T.accent }}/>)}
            </div>
          </div>
        )}
        <div ref={endRef}/>
      </div>

      {/* Suggestions */}
      <div style={{ padding:"8px 16px 0", background:T.bg, flexShrink:0, display:"flex", gap:8, overflowX:"auto", scrollbarWidth:"none" }}>
        {SUGG[lang].map(s=>(
          <button key={s} onClick={()=>send(s)}
            style={{ flexShrink:0, padding:"9px 14px", background:T.bgCard, border:`1px solid ${T.border}`, borderRadius:50, color:T.textSub, fontSize:13, fontWeight:500, whiteSpace:"nowrap", transition:"all .15s" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=T.accent;e.currentTarget.style.color=T.accent;}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.color=T.textSub;}}>
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding:"10px 16px 14px", background:T.bg, flexShrink:0, display:"flex", gap:10, alignItems:"center" }}>
        <input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&send()}
          placeholder={tx.chatPlaceholder}
          style={{ flex:1, background:T.bgCard, border:`2px solid ${T.border}`, borderRadius:24, color:T.text, fontSize:15, outline:"none", padding:"12px 18px", transition:"border-color .2s" }}
          onFocus={e=>e.target.style.borderColor=T.accent}
          onBlur={e=>e.target.style.borderColor=T.border}/>
        <button onClick={()=>send()} disabled={!input.trim()||loading}
          style={{ width:46, height:46, borderRadius:"50%", background:input.trim()&&!loading?T.accent:T.border, color:input.trim()&&!loading?"#fff":T.textMuted, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all .2s" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
