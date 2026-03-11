import { useState } from "react";
import { emptyBudget, CURRENCIES, TX } from "./data";
import Dashboard from "./pages/Dashboard";
import Assistant from "./pages/Assistant";
import Budget from "./pages/Budget";
import History from "./pages/History";
import Settings from "./pages/Settings";

const PAGES = ["dashboard","assistant","budget","history","settings"];
const ICONS = {
  dashboard: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  assistant: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  budget:    "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",
  history:   "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  settings:  "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z",
};

const LIGHT = {
  bg:"#f0f2f5", bgCard:"#ffffff", bgInput:"#f0f2f5", bgHover:"#e4e6eb",
  border:"#dde1e7", text:"#050505", textSub:"#1c1e21", textMuted:"#65676b",
  accent:"#1877f2", accentDark:"#0d6efd", accentText:"#ffffff", accentDim:"#e7f3ff",
  navBg:"#ffffff", navBorder:"#dde1e7",
  msgUser:"#1877f2", msgUserText:"#ffffff", msgAI:"#f0f2f5", msgAIText:"#050505",
  positive:"#1a7f37", negative:"#d32f2f",
  tabActive:"#1877f2", tabActiveTxt:"#ffffff", tabInactive:"#f0f2f5", tabInactiveTxt:"#65676b",
};
const DARK = {
  bg:"#18191a", bgCard:"#242526", bgInput:"#3a3b3c", bgHover:"#3a3b3c",
  border:"#3a3b3c", text:"#e4e6eb", textSub:"#b0b3b8", textMuted:"#b0b3b8",
  accent:"#2d88ff", accentDark:"#1877f2", accentText:"#ffffff", accentDim:"#263951",
  navBg:"#242526", navBorder:"#3a3b3c",
  msgUser:"#2d88ff", msgUserText:"#ffffff", msgAI:"#3a3b3c", msgAIText:"#e4e6eb",
  positive:"#3ddc84", negative:"#ff6b6b",
  tabActive:"#2d88ff", tabActiveTxt:"#ffffff", tabInactive:"#3a3b3c", tabInactiveTxt:"#b0b3b8",
};

export default function App() {
  const [page, setPage]           = useState("dashboard");
  const [budget, setBudget]       = useState(emptyBudget());
  const [cur, setCur]             = useState("FCFA");
  const [lang, setLang]           = useState("fr");
  const [isDark, setIsDark]       = useState(false);
  const [activeTab, setActiveTab] = useState("income");

  const tx = TX[lang];
  const T  = isDark ? DARK : LIGHT;

  const navLabels = { dashboard:tx.dashboard, assistant:tx.assistant, budget:tx.budget, history:tx.history, settings:tx.settings };
  const props = { budget, setBudget, cur, setCur, lang, setLang, isDark, setIsDark, activeTab, setActiveTab, setPage, tx, T, CURRENCIES };

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100dvh", background:T.bg, color:T.text, fontFamily:"'Outfit',sans-serif", overflow:"hidden", transition:"background .2s,color .2s" }}>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        body{background:${T.bg};overscroll-behavior:none;-webkit-tap-highlight-color:transparent;}
        ::-webkit-scrollbar{width:0;}
        input,button,select,textarea{font-family:'Outfit',sans-serif;}
        input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;}
        input[type=number]{-moz-appearance:textfield;}
        button{cursor:pointer;border:none;background:none;}
        button:active{opacity:.8;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}
        @keyframes msgIn{from{opacity:0;transform:translateY(8px)scale(.97);}to{opacity:1;transform:translateY(0)scale(1);}}
        @keyframes dot{0%,100%{opacity:.25;transform:scale(.7);}50%{opacity:1;transform:scale(1);}}
        .page{animation:fadeUp .25s cubic-bezier(.22,1,.36,1) both;}
        .msg{animation:msgIn .2s cubic-bezier(.22,1,.36,1) both;}
        .d1{animation:dot 1.2s ease-in-out 0s infinite;}
        .d2{animation:dot 1.2s ease-in-out .2s infinite;}
        .d3{animation:dot 1.2s ease-in-out .4s infinite;}
      `}</style>

      <div key={page} className="page" style={{ flex:1, overflow:"hidden", display:"flex", flexDirection:"column" }}>
        {page==="dashboard" && <Dashboard {...props}/>}
        {page==="assistant" && <Assistant {...props}/>}
        {page==="budget"    && <Budget    {...props}/>}
        {page==="history"   && <History   {...props}/>}
        {page==="settings"  && <Settings  {...props}/>}
      </div>

      {/* Bottom nav */}
      <nav style={{ flexShrink:0, background:T.navBg, borderTop:`1px solid ${T.navBorder}`, display:"flex", paddingBottom:"env(safe-area-inset-bottom,6px)", transition:"background .2s" }}>
        {PAGES.map(id => {
          const active = page === id;
          return (
            <button key={id} onClick={()=>setPage(id)}
              style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:4, padding:"10px 4px 8px", color:active?T.accent:T.textMuted, transition:"color .15s" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active?2.2:1.8} strokeLinecap="round" strokeLinejoin="round">
                <path d={ICONS[id]}/>
              </svg>
              <span style={{ fontSize:11, fontWeight:active?700:400, letterSpacing:.2 }}>{navLabels[id]}</span>
              {active && <div style={{ width:18, height:3, borderRadius:2, background:T.accent, marginTop:1 }}/>}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
