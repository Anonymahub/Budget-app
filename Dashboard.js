import { sum } from "../data";

export default function Dashboard({ budget, cur, tx, T, setPage }) {
  const tInc = sum(budget.income);
  const tFix = sum(budget.fixed);
  const tVar = sum(budget.variable);
  const tSav = sum(budget.savings);
  const tExp = tFix + tVar;
  const net  = tInc - tExp - tSav;
  const savRate = tInc > 0 ? Math.round((tSav/tInc)*100) : 0;
  const isEmpty = tInc===0 && tExp===0 && tSav===0;
  const f = v => `${cur} ${Math.abs(v).toLocaleString()}`;

  const kpis = [
    { label:tx.income,   value:tInc, color:"#16a34a" },
    { label:tx.expenses, value:tExp, color:"#dc2626" },
    { label:tx.savings,  value:tSav, color:T.accent  },
  ];

  const bars = [
    { label:tx.income,   value:tInc, color:"#16a34a", max:tInc||1 },
    { label:"Fixe",      value:tFix, color:"#dc2626", max:tInc||1 },
    { label:"Variable",  value:tVar, color:"#ea580c", max:tInc||1 },
    { label:tx.savings,  value:tSav, color:T.accent,  max:tInc||1 },
  ];

  return (
    <div style={{ flex:1, overflowY:"auto" }}>
      {/* Header */}
      <div style={{ background:T.accent, padding:"52px 20px 24px" }}>
        <div style={{ fontSize:14, color:"rgba(255,255,255,.8)", marginBottom:4, fontWeight:500 }}>
          {new Date().toLocaleDateString("fr-FR",{month:"long",year:"numeric"}).toUpperCase()}
        </div>
        <div style={{ fontSize:34, fontWeight:900, color:"#fff", letterSpacing:"-1px", lineHeight:1.1 }}>{tx.dashboard}</div>
      </div>

      {/* Balance card */}
      <div style={{ margin:"0 16px", marginTop:-16, background:T.bgCard, borderRadius:16, padding:"20px 20px", boxShadow:"0 4px 20px rgba(0,0,0,.12)", border:`1px solid ${T.border}` }}>
        <div style={{ fontSize:13, color:T.textMuted, fontWeight:500, marginBottom:6 }}>{tx.balance}</div>
        <div style={{ fontSize:38, fontWeight:900, color:net>=0?T.positive:T.negative, letterSpacing:"-1.5px", marginBottom:6 }}>
          {net<0?"−":""}{f(net)}
        </div>
        <div style={{ fontSize:14, color:T.textMuted, fontWeight:500 }}>
          {net>=0 ? tx.onTrack : tx.overspending}
        </div>
      </div>

      {/* KPI cards */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, margin:"16px 16px 0" }}>
        {kpis.map(k => (
          <div key={k.label} style={{ background:T.bgCard, border:`1px solid ${T.border}`, borderRadius:14, padding:"14px 12px" }}>
            <div style={{ width:10, height:10, borderRadius:"50%", background:k.color, marginBottom:8 }}/>
            <div style={{ fontSize:17, fontWeight:800, color:T.text, letterSpacing:"-.5px", marginBottom:3 }}>
              {cur} {k.value.toLocaleString()}
            </div>
            <div style={{ fontSize:12, color:T.textMuted, fontWeight:500 }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {isEmpty && (
        <div style={{ margin:"16px 16px 0", background:T.bgCard, border:`1px solid ${T.border}`, borderRadius:16, padding:"32px 24px", textAlign:"center" }}>
          <div style={{ fontSize:48, marginBottom:12 }}>💬</div>
          <div style={{ fontSize:20, fontWeight:800, color:T.text, marginBottom:8 }}>{tx.emptyTitle}</div>
          <div style={{ fontSize:15, color:T.textMuted, marginBottom:24, lineHeight:1.6 }}>{tx.emptyDesc}</div>
          <button onClick={()=>setPage("assistant")}
            style={{ background:T.accent, color:"#fff", padding:"14px 32px", borderRadius:50, fontSize:15, fontWeight:700 }}>
            {tx.startAI}
          </button>
        </div>
      )}

      {/* Bar chart */}
      {!isEmpty && (
        <div style={{ margin:"16px 16px 0", background:T.bgCard, border:`1px solid ${T.border}`, borderRadius:16, padding:"20px" }}>
          <div style={{ fontSize:15, fontWeight:700, color:T.text, marginBottom:16 }}>Répartition</div>
          {bars.filter(b=>b.value>0).map(b => (
            <div key={b.label} style={{ marginBottom:14 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                <span style={{ fontSize:14, color:T.textSub, fontWeight:500 }}>{b.label}</span>
                <span style={{ fontSize:14, fontWeight:700, color:T.text }}>{cur} {b.value.toLocaleString()}</span>
              </div>
              <div style={{ height:8, background:T.bgHover, borderRadius:4 }}>
                <div style={{ height:"100%", width:`${Math.min((b.value/b.max)*100,100)}%`, background:b.color, borderRadius:4, transition:"width .5s ease" }}/>
              </div>
            </div>
          ))}
          {tInc>0 && (
            <div style={{ marginTop:12, padding:"10px 14px", background:T.accentDim, borderRadius:10, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ fontSize:14, color:T.accent, fontWeight:600 }}>Taux d'épargne</span>
              <span style={{ fontSize:20, fontWeight:900, color:T.accent }}>{savRate}%</span>
            </div>
          )}
        </div>
      )}
      <div style={{ height:24 }}/>
    </div>
  );
}
