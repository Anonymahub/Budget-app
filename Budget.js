import { CATEGORIES, TABS, EXCEL_MAP, MONTHS_EN, sum, emptyBudget } from "../data";
import EXCEL_TEMPLATE from "../excelTemplate";

const exportToExcel = (budget, cur, monthIndex) => {
  const XLSX = window.XLSX;
  if (!XLSX) { alert("Chargement en cours, réessayez dans 2 secondes."); return; }

  // Decode the template
  const binary = atob(EXCEL_TEMPLATE);
  const bytes  = new Uint8Array(binary.length);
  for (let i=0;i<binary.length;i++) bytes[i]=binary.charCodeAt(i);
  const wb = XLSX.read(bytes, {type:"array"});

  const monthName = MONTHS_EN[monthIndex];
  const ws = wb.Sheets[monthName];
  if (!ws) { alert("Feuille introuvable: "+monthName); return; }

  // Fill income
  for (const [cat, val] of Object.entries(budget.income)) {
    const map = EXCEL_MAP.income[cat];
    if (map && val) {
      const n = parseFloat(val)||0;
      ws[map.planned+map.row] = {v:n,t:"n"};
      ws[map.actual+map.row]  = {v:n,t:"n"};
    }
  }
  // Fill fixed
  for (const [cat, val] of Object.entries(budget.fixed)) {
    const map = EXCEL_MAP.fixed[cat];
    if (map && val) {
      const n = parseFloat(val)||0;
      ws[map.planned+map.row] = {v:n,t:"n"};
      ws[map.actual+map.row]  = {v:n,t:"n"};
    }
  }
  // Fill variable
  for (const [cat, val] of Object.entries(budget.variable)) {
    const map = EXCEL_MAP.variable[cat];
    if (map && val) {
      const n = parseFloat(val)||0;
      ws[map.planned+map.row] = {v:n,t:"n"};
      ws[map.actual+map.row]  = {v:n,t:"n"};
    }
  }
  // Fill savings
  for (const [cat, val] of Object.entries(budget.savings)) {
    const map = EXCEL_MAP.savings[cat];
    if (map && val) {
      const n = parseFloat(val)||0;
      ws[map.planned+map.row] = {v:n,t:"n"};
      ws[map.actual+map.row]  = {v:n,t:"n"};
    }
  }

  XLSX.writeFile(wb, `Budget_${monthName}_2026.xlsx`);
};

export default function Budget({ budget, setBudget, cur, lang, tx, T, activeTab, setActiveTab }) {
  const tInc = sum(budget.income);
  const tFix = sum(budget.fixed);
  const tVar = sum(budget.variable);
  const tSav = sum(budget.savings);
  const net  = tInc - tFix - tVar - tSav;
  const currentMonth = new Date().getMonth();

  const handleExport = () => {
    if (!window.XLSX) {
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
      script.onload = () => exportToExcel(budget, cur, currentMonth);
      document.head.appendChild(script);
    } else {
      exportToExcel(budget, cur, currentMonth);
    }
  };

  const currentTab = TABS.find(t=>t.key===activeTab);

  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      {/* Header */}
      <div style={{ background:T.accent, padding:"52px 20px 20px", flexShrink:0 }}>
        <div style={{ fontSize:28, fontWeight:900, color:"#fff", letterSpacing:"-.8px", marginBottom:4 }}>{tx.budgetTitle}</div>
        <div style={{ fontSize:14, color:"rgba(255,255,255,.8)" }}>{tx.budgetDesc}</div>
      </div>

      {/* Summary strip */}
      <div style={{ background:T.bgCard, borderBottom:`1px solid ${T.border}`, padding:"12px 16px", flexShrink:0, display:"flex", gap:10, overflowX:"auto", scrollbarWidth:"none" }}>
        {[
          {label:tx.income,   value:tInc, color:"#16a34a"},
          {label:tx.expenses, value:tFix+tVar, color:"#dc2626"},
          {label:tx.savings,  value:tSav, color:T.accent},
          {label:tx.balance,  value:net,  color:net>=0?"#16a34a":"#dc2626"},
        ].map(k=>(
          <div key={k.label} style={{ flexShrink:0, textAlign:"center", minWidth:90, padding:"8px 12px", background:T.bg, borderRadius:12, border:`1px solid ${T.border}` }}>
            <div style={{ fontSize:11, color:T.textMuted, marginBottom:3, fontWeight:500 }}>{k.label}</div>
            <div style={{ fontSize:15, fontWeight:800, color:k.color }}>{cur} {Math.abs(k.value).toLocaleString()}</div>
          </div>
        ))}
      </div>

      {/* Action buttons */}
      <div style={{ display:"flex", gap:10, padding:"12px 16px", flexShrink:0, background:T.bg }}>
        <button onClick={handleExport}
          style={{ flex:1, padding:"13px", background:T.accent, color:"#fff", borderRadius:12, fontSize:15, fontWeight:700, transition:"opacity .15s" }}
          onMouseEnter={e=>e.currentTarget.style.opacity=".88"}
          onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
          {tx.exportExcel}
        </button>
        <button onClick={()=>setBudget(emptyBudget())}
          style={{ padding:"13px 20px", background:T.bgCard, border:`1px solid ${T.border}`, color:T.textMuted, borderRadius:12, fontSize:15, fontWeight:600, transition:"all .15s" }}
          onMouseEnter={e=>{e.currentTarget.style.borderColor="#dc2626";e.currentTarget.style.color="#dc2626";}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor=T.border;e.currentTarget.style.color=T.textMuted;}}>
          {tx.reset}
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", gap:8, padding:"0 16px 12px", flexShrink:0, background:T.bg }}>
        {TABS.map(t=>{
          const active = activeTab===t.key;
          const tabSum = sum(budget[t.key]);
          return (
            <button key={t.key} onClick={()=>setActiveTab(t.key)}
              style={{ flex:1, padding:"10px 6px", borderRadius:12, background:active?t.color:T.bgCard, border:`1.5px solid ${active?t.color:T.border}`, color:active?"#fff":T.textMuted, fontSize:13, fontWeight:active?700:500, transition:"all .2s", display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
              <span>{t.label[lang]}</span>
              {tabSum>0 && <span style={{ fontSize:11, opacity:.85 }}>{cur} {tabSum.toLocaleString()}</span>}
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div style={{ flex:1, overflowY:"auto", padding:"0 16px 16px" }}>
        <div style={{ background:T.bgCard, border:`1px solid ${T.border}`, borderRadius:16, overflow:"hidden" }}>
          {CATEGORIES[activeTab].map((cat,i)=>{
            const val = budget[activeTab][cat];
            const filled = !!val;
            return (
              <div key={cat} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"15px 18px", borderBottom:i<CATEGORIES[activeTab].length-1?`1px solid ${T.border}`:"none" }}>
                <div style={{ flex:1, display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:filled?currentTab?.color:T.border, flexShrink:0, transition:"background .3s" }}/>
                  <span style={{ fontSize:15, color:filled?T.text:T.textMuted, fontWeight:filled?600:400, lineHeight:1.3 }}>{cat}</span>
                </div>
                <input type="number" placeholder="—" value={budget[activeTab][cat]}
                  onChange={e=>{const nb={...budget};nb[activeTab]={...nb[activeTab],[cat]:e.target.value};setBudget(nb);}}
                  style={{ width:130, textAlign:"right", padding:"9px 12px", background:filled?T.accentDim:"transparent", border:`1.5px solid ${filled?currentTab?.color+"88":"transparent"}`, borderRadius:10, color:filled?currentTab?.color:T.textMuted, fontSize:15, fontWeight:filled?700:400, outline:"none", transition:"all .2s" }}
                  onFocus={e=>{e.target.style.borderColor=currentTab?.color;e.target.style.background=T.accentDim;e.target.style.boxShadow=`0 0 0 3px ${currentTab?.color}22`;}}
                  onBlur={e=>{e.target.style.boxShadow="none";}}/>
              </div>
            );
          })}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"16px 18px", background:T.bgHover, borderTop:`2px solid ${T.border}` }}>
            <span style={{ fontSize:13, color:T.textMuted, fontWeight:700, letterSpacing:1.5, textTransform:"uppercase" }}>{tx.subtotal}</span>
            <span style={{ fontSize:22, fontWeight:900, color:currentTab?.color, letterSpacing:"-.5px" }}>
              {cur} {sum(budget[activeTab]).toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
