import { CURRENCIES } from "../data";

export default function Settings({ cur, setCur, lang, setLang, isDark, setIsDark, tx, T }) {
  const Toggle = ({ value, onChange }) => (
    <button onClick={()=>onChange(!value)}
      style={{ width:52, height:30, borderRadius:15, background:value?T.accent:T.border, border:"none", position:"relative", cursor:"pointer", transition:"background .25s", flexShrink:0 }}>
      <div style={{ width:24, height:24, borderRadius:"50%", background:"#fff", position:"absolute", top:3, left:value?25:3, transition:"left .22s", boxShadow:"0 1px 5px rgba(0,0,0,.3)" }}/>
    </button>
  );

  const Row = ({ label, desc, children }) => (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"18px 20px", borderBottom:`1px solid ${T.border}` }}>
      <div>
        <div style={{ fontSize:16, fontWeight:600, color:T.text, marginBottom:desc?2:0 }}>{label}</div>
        {desc && <div style={{ fontSize:13, color:T.textMuted, marginTop:2 }}>{desc}</div>}
      </div>
      {children}
    </div>
  );

  return (
    <div style={{ flex:1, overflowY:"auto" }}>
      <div style={{ background:T.accent, padding:"52px 20px 20px" }}>
        <div style={{ fontSize:28, fontWeight:900, color:"#fff", letterSpacing:"-.8px", marginBottom:4 }}>{tx.settingsTitle}</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,.8)" }}>Personnalisez votre expérience</div>
      </div>

      {/* App identity */}
      <div style={{ margin:"16px 16px 0", background:T.accent, borderRadius:16, padding:"20px", display:"flex", alignItems:"center", gap:16 }}>
        <div style={{ width:56, height:56, borderRadius:14, background:"rgba(255,255,255,.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, fontWeight:900, color:"#fff" }}>B</div>
        <div>
          <div style={{ fontSize:22, fontWeight:900, color:"#fff", letterSpacing:"-.5px" }}>Budget Assistant</div>
          <div style={{ fontSize:13, color:"rgba(255,255,255,.7)", marginTop:2 }}>Version 3.0 · AI-Powered</div>
        </div>
      </div>

      {/* Settings */}
      <div style={{ margin:"16px 16px 0", background:T.bgCard, border:`1px solid ${T.border}`, borderRadius:16, overflow:"hidden" }}>
        <div style={{ padding:"14px 20px 10px", fontSize:11, fontWeight:700, color:T.textMuted, letterSpacing:2, textTransform:"uppercase" }}>PRÉFÉRENCES</div>

        <Row label={tx.theme} desc={isDark ? tx.dark : tx.light}>
          <Toggle value={isDark} onChange={setIsDark}/>
        </Row>

        <Row label={tx.language}>
          <div style={{ display:"flex", background:T.bgHover, borderRadius:10, padding:3 }}>
            {["fr","en"].map(l=>(
              <button key={l} onClick={()=>setLang(l)}
                style={{ padding:"8px 20px", borderRadius:8, background:lang===l?T.accent:"transparent", color:lang===l?"#fff":T.textMuted, fontSize:15, fontWeight:lang===l?800:500, transition:"all .2s" }}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </Row>

        <Row label={tx.currency}>
          <select value={cur} onChange={e=>setCur(e.target.value)}
            style={{ background:T.bgHover, border:`1.5px solid ${T.border}`, color:T.text, padding:"9px 16px", borderRadius:10, fontSize:15, fontWeight:600, cursor:"pointer", outline:"none" }}>
            {CURRENCIES.map(c=><option key={c}>{c}</option>)}
          </select>
        </Row>
      </div>

      {/* AI Status */}
      <div style={{ margin:"16px 16px 24px", background:T.bgCard, border:`1px solid ${T.border}`, borderRadius:16, overflow:"hidden" }}>
        <div style={{ padding:"14px 20px 10px", fontSize:11, fontWeight:700, color:T.textMuted, letterSpacing:2, textTransform:"uppercase" }}>INTELLIGENCE ARTIFICIELLE</div>
        <Row label="Modèle IA" desc="Google Gemini 2.0 Flash">
          <div style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(22,163,74,.1)", border:"1px solid rgba(22,163,74,.25)", borderRadius:50, padding:"5px 14px" }}>
            <div style={{ width:8, height:8, borderRadius:"50%", background:"#16a34a", boxShadow:"0 0 6px #16a34a" }}/>
            <span style={{ fontSize:12, color:"#16a34a", fontWeight:700 }}>ACTIF</span>
          </div>
        </Row>
        <div style={{ padding:"0 20px 18px" }}>
          <div style={{ background:T.bgHover, borderRadius:12, padding:"12px 16px", fontSize:13, color:T.textMuted, lineHeight:1.6 }}>
            ⚡ Limite gratuite : ~50 requêtes/jour. Si quota dépassé, réessayez après quelques secondes.
          </div>
        </div>
      </div>
    </div>
  );
}
