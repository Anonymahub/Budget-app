import { sum, MONTHS_FR, MONTHS_EN } from "../data";

export default function History({ budget, cur, lang, tx, T }) {
  const tInc = sum(budget.income);
  const tExp = sum(budget.fixed)+sum(budget.variable);
  const tSav = sum(budget.savings);
  const net  = tInc-tExp-tSav;
  const curMonthIdx = new Date().getMonth();
  const months = lang==="fr" ? MONTHS_FR : MONTHS_EN;

  return (
    <div style={{ flex:1, overflowY:"auto" }}>
      <div style={{ background:T.accent, padding:"52px 20px 20px" }}>
        <div style={{ fontSize:28, fontWeight:900, color:"#fff", letterSpacing:"-.8px", marginBottom:4 }}>{tx.historyTitle}</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,.8)" }}>Suivi mensuel de votre budget</div>
      </div>

      {/* Current month card */}
      <div style={{ margin:"16px 16px 12px", background:T.bgCard, border:`2px solid ${T.accent}`, borderRadius:16, overflow:"hidden" }}>
        <div style={{ background:T.accent, padding:"14px 18px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ fontSize:16, fontWeight:800, color:"#fff" }}>{months[curMonthIdx]} 2026</div>
          <div style={{ background:"rgba(255,255,255,.25)", borderRadius:50, padding:"4px 12px", fontSize:12, color:"#fff", fontWeight:700 }}>
            {tx.currentMonth}
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:1, background:T.border }}>
          {[
            {l:tx.income,   v:tInc, c:"#16a34a"},
            {l:tx.expenses, v:tExp, c:"#dc2626"},
            {l:tx.savings,  v:tSav, c:T.accent},
            {l:tx.balance,  v:net,  c:net>=0?"#16a34a":"#dc2626"},
          ].map(k=>(
            <div key={k.l} style={{ background:T.bgCard, padding:"16px 18px" }}>
              <div style={{ fontSize:12, color:T.textMuted, marginBottom:4, fontWeight:500 }}>{k.l}</div>
              <div style={{ fontSize:18, fontWeight:800, color:k.c }}>{cur} {Math.abs(k.v).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Other months */}
      <div style={{ padding:"0 16px" }}>
        <div style={{ fontSize:13, fontWeight:700, color:T.textMuted, letterSpacing:1.5, textTransform:"uppercase", marginBottom:10 }}>Mois précédents</div>
        {months.map((m,i)=> i!==curMonthIdx && (
          <div key={i} style={{ background:T.bgCard, border:`1px solid ${T.border}`, borderRadius:14, padding:"16px 18px", marginBottom:10, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <div style={{ fontSize:16, fontWeight:700, color:T.text, marginBottom:3 }}>{m} 2026</div>
              <div style={{ fontSize:13, color:T.textMuted }}>{tx.noData}</div>
            </div>
            <div style={{ background:T.bgHover, borderRadius:50, padding:"4px 14px", fontSize:12, color:T.textMuted, fontWeight:500 }}>—</div>
          </div>
        ))}
      </div>
      <div style={{ height:16 }}/>
    </div>
  );
}
