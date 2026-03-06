import { useState } from "react";
import Head from "next/head";

/* ─── TOKENS ─── */
const LIGHT = {
  bg:"#f4f1ec",surface:"#ffffff",surface2:"#f9f7f4",border:"#e4ddd4",
  text:"#1c1917",text2:"#6b6560",accent:"#1a6b5a",accent2:"#2d9b7e",
  accentBg:"#e8f5f1",amber:"#c47a0a",amberBg:"#fef9ec",red:"#c0392b",redBg:"#fdf0ee",
};
const DARK = {
  bg:"#0e1117",surface:"#161b22",surface2:"#1c2230",border:"#2a3344",
  text:"#e8edf5",text2:"#7a8799",accent:"#2dd4a0",accent2:"#1aac82",
  accentBg:"#0f2620",amber:"#f4a832",amberBg:"#1e1700",red:"#f07070",redBg:"#200e0e",
};

/* ─── MARKDOWN RENDERER ─── */
function MdView({ text, C }) {
  if (!text) return null;
  return (
    <div>
      {text.split("\n").map((raw, i) => {
        const t = raw.trim();
        if (!t) return <div key={i} style={{ height: 8 }} />;

        const inlineBold = (str) => {
          const parts = str.replace(/\*\*(.*?)\*\*/g, "|||$1|||").split("|||");
          return parts.map((p, j) =>
            j % 2 === 1 ? <strong key={j} style={{ color: C.accent, fontWeight: 700 }}>{p}</strong> : p
          );
        };

        if (t.startsWith("## ")) return (
          <h2 key={i} style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:20,color:C.text,margin:"24px 0 10px",paddingBottom:8,borderBottom:`1.5px solid ${C.border}` }}>
            {t.slice(3)}
          </h2>
        );
        if (t.startsWith("### ")) return (
          <h3 key={i} style={{ fontSize:15,fontWeight:700,color:C.accent,margin:"18px 0 7px" }}>
            {t.slice(4)}
          </h3>
        );
        if (t.startsWith("- ") || t.startsWith("• ")) return (
          <div key={i} style={{ display:"flex",gap:9,margin:"5px 0",alignItems:"flex-start",paddingLeft:4 }}>
            <span style={{ color:C.accent,fontSize:17,fontWeight:700,lineHeight:1.35,flexShrink:0 }}>·</span>
            <span style={{ fontSize:14,color:C.text,lineHeight:1.72 }}>{inlineBold(t.replace(/^[-•]\s*/,""))}</span>
          </div>
        );
        if (/^\*\*[^*]+\*\*$/.test(t)) return (
          <p key={i} style={{ fontWeight:700,color:C.text,fontSize:14,margin:"12px 0 3px" }}>{t.replace(/\*\*/g,"")}</p>
        );
        return <p key={i} style={{ fontSize:14,color:C.text,lineHeight:1.72,margin:"3px 0" }}>{inlineBold(t)}</p>;
      })}
    </div>
  );
}

/* ─── FIELD ─── */
function Field({ label, hint, value, onChange, type = "text", placeholder, C }) {
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ marginBottom: 17 }}>
      <label style={{ display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:hint?3:5 }}>{label}</label>
      {hint && <span style={{ display:"block",fontSize:11,color:C.text2,marginBottom:5 }}>{hint}</span>}
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          width:"100%",padding:"11px 14px",borderRadius:9,
          border:`1.5px solid ${focus ? C.accent : C.border}`,
          background:C.surface,color:C.text,
          fontSize:14,fontFamily:"'Outfit',sans-serif",
          boxShadow: focus ? `0 0 0 3px ${C.accent}22` : "none",
          outline:"none",transition:"all 0.2s",
        }}
      />
    </div>
  );
}

/* ─── CARD GRID ─── */
function CardGrid({ label, options, groupKey, value, onChange, cols, C }) {
  return (
    <div style={{ marginBottom: 18 }}>
      {label && <span style={{ display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:9 }}>{label}</span>}
      <div style={{ display:"grid",gridTemplateColumns:`repeat(${cols},1fr)`,gap:8 }}>
        {options.map((o) => {
          const sel = value === o.value;
          return (
            <button key={o.value} type="button" onClick={() => onChange(groupKey, o.value)}
              style={{
                padding:"11px 8px 9px",borderRadius:9,
                border:`1.5px solid ${sel ? C.accent : C.border}`,
                background: sel ? C.accentBg : C.surface,
                display:"flex",flexDirection:"column",alignItems:"center",gap:3,
                cursor:"pointer",fontFamily:"'Outfit',sans-serif",transition:"all 0.18s",
              }}>
              {o.icon && <span style={{ fontSize:20,lineHeight:1 }}>{o.icon}</span>}
              <span style={{ fontSize:13,fontWeight:sel?700:500,color:sel?C.accent:C.text }}>{o.label}</span>
              {o.sub && <span style={{ fontSize:10,color:C.text2,textAlign:"center",lineHeight:1.3 }}>{o.sub}</span>}
              <span style={{ fontSize:10,color:C.accent,fontWeight:700,minHeight:13 }}>{sel ? "✓" : ""}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── OBJ CARD ─── */
function ObjCard({ label, desc, icon, value, selected, onSelect, C }) {
  return (
    <div onClick={() => onSelect(value)} style={{
      display:"flex",alignItems:"center",gap:14,padding:"13px 16px",borderRadius:9,marginBottom:9,
      border:`1.5px solid ${selected ? C.accent : C.border}`,
      background: selected ? C.accentBg : C.surface,
      cursor:"pointer",transition:"all 0.18s",
    }}>
      <span style={{ fontSize:24,flexShrink:0 }}>{icon}</span>
      <div>
        <p style={{ fontWeight:600,fontSize:14,color:selected?C.accent:C.text,marginBottom:2 }}>{label}</p>
        <p style={{ fontSize:12,color:C.text2 }}>{desc}</p>
      </div>
      <span style={{ marginLeft:"auto",color:C.accent,fontSize:16,fontWeight:700,visibility:selected?"visible":"hidden",flexShrink:0 }}>✓</span>
    </div>
  );
}

/* ─── STEPPER ─── */
function Stepper({ label, value, onInc, onDec, C }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <span style={{ display:"block",fontSize:13,fontWeight:600,color:C.text,marginBottom:11 }}>{label}</span>
      <div style={{ display:"flex",alignItems:"center",gap:16 }}>
        <button type="button" onClick={onDec} style={{ width:42,height:42,borderRadius:"50%",border:`1.5px solid ${C.border}`,background:C.surface2,color:C.text,fontSize:22,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>−</button>
        <span style={{ fontSize:26,fontWeight:700,color:C.accent,minWidth:80,textAlign:"center" }}>{value} {value === 1 ? "dia" : "dias"}</span>
        <button type="button" onClick={onInc} style={{ width:42,height:42,borderRadius:"50%",border:"none",background:C.accent,color:"#fff",fontSize:22,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>+</button>
      </div>
    </div>
  );
}

/* ─── PROMPTS ─── */
function buildBase(f, s) {
  return [
    `Nome: ${f.nome} | Idade: ${f.idade} anos | Sexo: ${s.sexo}`,
    `Altura: ${f.alt}cm | Peso: ${f.peso}kg | Meta: ${f.meta}kg`,
    `Gordura: ${f.gord || "não informado"}% | Cintura: ${f.cin || "não informado"}cm`,
    `Atividade: ${s.atv} | Trabalho: ${s.trab} | Sono: ${s.sono}`,
    `Doenças: ${f.doe || "nenhuma"} | Remédios: ${f.med || "nenhum"}`,
    `Restrições: ${f.rest || "nenhuma"} | Alergias: ${f.al || "nenhuma"}`,
    `Objetivo: ${s.obj}`,
    `Treino: ${s.dias} dias/semana | Duração: ${s.tempo} | Local: ${s.local}`,
  ].join("\n");
}

function buildPrompts(base) {
  const pre = `Você é nutricionista especialista. Responda SEMPRE em português do Brasil. Use linguagem SIMPLES — explique como se fosse para alguém que nunca foi ao médico. Evite termos técnicos; se usar algum, explique com exemplo do cotidiano. Use ## para títulos, ### para subtítulos, **texto** para destacar, e - para listas.\n\nDados do paciente:\n${base}\n\n`;
  return {
    dx: pre + `Análise corporal simples e encorajadora:\n## 📊 Seus números em linguagem simples\nCalcule metabolismo basal (explique o que é), gasto diário total, IMC (diga o que significa na prática). Mostre os números mas sempre explique o que significam para a vida real.\n## 💡 Como está seu corpo hoje\nExplique a situação atual de forma positiva.\n## 🚀 O que você pode alcançar\nSeja específico e realista: "Em 4 semanas você pode...", "Em 3 meses..."`,
    al: pre + `Plano alimentar personalizado em linguagem simples:\n## 🎯 Quanto você deve comer por dia\nCalorias totais. Explique proteína, carboidrato e gordura de forma simples. Mostre em gramas E exemplos práticos.\n## 🍽️ Suas 6 refeições do dia\nPara cada refeição: horário, alimentos com quantidade e calorias. Use alimentos baratos e fáceis de encontrar.\n## 💡 Dicas que você pode começar hoje\n4 dicas práticas e fáceis de aplicar imediatamente.`,
    sm: pre + `Cardápio para os 7 dias da semana. Para cada dia use ### com o nome do dia e liste as 6 refeições com alimentos e quantidades. Use APENAS alimentos fáceis de encontrar em qualquer mercado brasileiro. Varie os alimentos ao longo da semana.`,
    tr: pre + `Plano de treino completo e explicado de forma simples:\n## 📅 Sua programação semanal\nMostre claramente o que fazer em cada dia.\n## 🏋️ O que fazer em cada treino\nExercícios com séries e repetições. Explique o que é série e repetição.\n## 🏃 Cardio para queimar gordura\nQual atividade, duração e por que ajuda no objetivo.\n## 🥗 O que comer antes e depois do treino\nExemplos práticos e baratos.`,
    sp: pre + `Suplementação de forma simples e honesta:\n## ✅ O que vale a pena para seu objetivo\nPara cada suplemento: o que é, para que serve, quanto tomar, quando. Marque se é ESSENCIAL ou OPCIONAL.\n## ⚠️ Atenção importante\nQuando NÃO tomar ou quando consultar o médico. Reforce que suplemento não substitui alimentação.`,
    pj: pre + `Projeção de resultados clara e motivadora:\n## 📅 O que esperar mês a mês\nMês 1, Mês 2, Mês 3 com resultado esperado. Seja honesto e encorajador.\n## ⚡ 5 coisas simples que aceleram os resultados\nDicas práticas sem fórmulas complexas.\n## 🔍 Como saber se está funcionando\nOutros sinais de progresso além da balança.\n## 🛑 E se parar de evoluir?\nO que é platô e 3 soluções práticas.`,
  };
}

/* ─── PDF ─── */
function gerarPDF(f, s, results) {
  const today = new Date().toLocaleDateString("pt-BR", { day:"2-digit", month:"long", year:"numeric" });

  function md2p(text) {
    if (!text) return "<p>Conteúdo não disponível.</p>";
    const b = (x) => x.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    return text.split("\n").map((raw) => {
      const t = raw.trim();
      if (!t) return '<div style="height:7px"></div>';
      if (t.startsWith("## "))  return `<h2>${t.slice(3)}</h2>`;
      if (t.startsWith("### ")) return `<h3>${t.slice(4)}</h3>`;
      if (t.startsWith("- ") || t.startsWith("• ")) return `<div class="li"><span class="d">·</span><span>${b(t.replace(/^[-•]\s*/, ""))}</span></div>`;
      if (/^\*\*[^*]+\*\*$/.test(t)) return `<p class="bl">${t.replace(/\*\*/g,"")}</p>`;
      return `<p>${b(t)}</p>`;
    }).join("");
  }

  const secs = [
    { k:"dx", icon:"🔬", title:"Diagnóstico e Análise Corporal" },
    { k:"al", icon:"🥗", title:"Plano Alimentar Personalizado" },
    { k:"sm", icon:"📅", title:"Cardápio da Semana" },
    { k:"tr", icon:"🏋️", title:"Plano de Treino" },
    { k:"sp", icon:"💊", title:"Suplementação Recomendada" },
    { k:"pj", icon:"📈", title:"Projeção de Resultados" },
  ];

  const body = secs.map((sec, i) => `
    <section class="sec">
      <div class="sh"><span class="si">${sec.icon}</span>
        <div><div class="sn">Seção ${i + 1}</div><div class="st">${sec.title}</div></div>
      </div>
      ${md2p(results[sec.k])}
    </section>`).join("");

  const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8">
    <title>Plano NutriIA — ${f.nome}</title>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Outfit:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
      *{box-sizing:border-box;margin:0;padding:0}body{font-family:'Outfit',sans-serif;background:#f4f1ec;color:#1c1917;font-size:14px;line-height:1.72}.page{max-width:820px;margin:0 auto;background:#fff}
      .pbar{background:#1a6b5a;padding:12px 36px;display:flex;justify-content:space-between;align-items:center}.pbar span{color:#fff;font-size:13px;font-weight:600}.pbtn{background:#fff;color:#1a6b5a;border:none;border-radius:8px;padding:9px 20px;font-size:13px;font-weight:700;cursor:pointer}
      .cover{background:linear-gradient(145deg,#0d3d31 0%,#1a6b5a 55%,#2d9b7e 100%);padding:64px 52px 52px;color:#fff}.cbadge{display:inline-flex;align-items:center;background:rgba(255,255,255,.15);border-radius:30px;padding:6px 15px;font-size:11px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:28px}.cover h1{font-family:'Cormorant Garamond',serif;font-size:44px;font-weight:700;line-height:1.1;margin-bottom:12px}.csub{font-size:15px;opacity:.72;margin-bottom:40px}.cgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.ci{background:rgba(255,255,255,.12);border-radius:12px;padding:14px 18px}.cl{font-size:10px;text-transform:uppercase;letter-spacing:1px;opacity:.6;margin-bottom:4px}.cv{font-size:17px;font-weight:700}.cline{height:1px;background:rgba(255,255,255,.2);margin:32px 0 18px}.cdate{font-size:12px;opacity:.5}
      .sec{padding:44px 52px;border-bottom:1px solid #e4ddd4;page-break-inside:avoid}.sec:last-child{border-bottom:none}.sh{display:flex;align-items:center;gap:12px;margin-bottom:24px;padding-bottom:14px;border-bottom:2px solid #e8f5f1}.si{font-size:28px}.sn{font-size:11px;color:#1a6b5a;font-weight:700;letter-spacing:1px;text-transform:uppercase;margin-bottom:2px}.st{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:700;color:#0d3d31}
      h2{font-family:'Cormorant Garamond',serif;font-size:19px;color:#0d3d31;margin:22px 0 10px;padding-bottom:6px;border-bottom:1.5px solid #e4ddd4}h3{font-size:14px;font-weight:700;color:#1a6b5a;margin:16px 0 6px}p{margin:4px 0}p.bl{font-weight:700;color:#0d3d31;margin:12px 0 3px}strong{color:#1a6b5a;font-weight:700}.li{display:flex;gap:8px;margin:5px 0;align-items:flex-start}.d{color:#1a6b5a;font-size:17px;font-weight:700;line-height:1.3;flex-shrink:0}
      .foot{background:#0d3d31;color:rgba(255,255,255,.55);padding:20px 52px;font-size:12px;display:flex;justify-content:space-between}.foot strong{color:#fff}
      @media print{.pbar{display:none!important}.cover,.sec{-webkit-print-color-adjust:exact;print-color-adjust:exact}.cover{page-break-after:always}}
    </style></head><body>
    <div class="page">
      <div class="pbar"><span>📄 Plano NutriIA — ${f.nome}</span><button class="pbtn" onclick="window.print()">🖨️ Imprimir / Salvar como PDF</button></div>
      <div class="cover">
        <div class="cbadge">🌿 NutriIA — Plano Personalizado</div>
        <h1>Plano de<br>Transformação<br>Corporal</h1>
        <div class="csub">Gerado com inteligência artificial · 100% personalizado</div>
        <div class="cgrid">
          <div class="ci"><div class="cl">Paciente</div><div class="cv">${f.nome}</div></div>
          <div class="ci"><div class="cl">Objetivo</div><div class="cv">${s.obj}</div></div>
          <div class="ci"><div class="cl">Peso Atual → Meta</div><div class="cv">${f.peso}kg → ${f.meta}kg</div></div>
          <div class="ci"><div class="cl">Idade · Sexo · Altura</div><div class="cv">${f.idade} anos · ${s.sexo} · ${f.alt}cm</div></div>
        </div>
        <div class="cline"></div><div class="cdate">Gerado em ${today}</div>
      </div>
      ${body}
      <div class="foot"><div><strong>${f.nome}</strong> — Plano NutriIA</div><div>${today}</div></div>
    </div></body></html>`;

  const w = window.open("", "_blank");
  if (!w) { alert("Permita pop-ups para baixar o PDF."); return; }
  w.document.write(html);
  w.document.close();
}

/* ════════════════════════════════════════
   MAIN APP
════════════════════════════════════════ */
export default function Home() {
  const [dark, setDark] = useState(false);
  const C = dark ? DARK : LIGHT;

  const [f, setF] = useState({ nome:"",idade:"",alt:"",peso:"",meta:"",gord:"",cin:"",doe:"",med:"",rest:"",al:"" });
  const fld = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const [s, setS] = useState({ sexo:"",atv:"",trab:"",sono:"",obj:"",tempo:"",local:"",dias:3 });
  const sel = (k, v) => setS((p) => ({ ...p, [k]: v }));

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState({});
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState("dx");
  const [errMsg, setErrMsg] = useState("");

  const STEPS = [
    { icon:"👤", label:"Quem é você?" },
    { icon:"🫀", label:"Seu corpo e saúde" },
    { icon:"☀️", label:"Seu dia a dia" },
    { icon:"🎯", label:"Seu objetivo" },
    { icon:"💪", label:"Seu treino" },
  ];
  const TABS = [
    { k:"dx", label:"🔬 Diagnóstico" },
    { k:"al", label:"🥗 Alimentação" },
    { k:"sm", label:"📅 Dieta Semanal" },
    { k:"tr", label:"🏋️ Treino" },
    { k:"sp", label:"💊 Suplementos" },
    { k:"pj", label:"📈 Resultados" },
  ];

  const canNext = () => {
    if (step === 1) return f.nome && f.idade && s.sexo && f.alt && f.peso && f.meta;
    if (step === 3) return s.atv && s.trab && s.sono;
    if (step === 4) return !!s.obj;
    if (step === 5) return s.tempo && s.local;
    return true;
  };

  async function generate() {
    setLoading(true); setErrMsg(""); setDone({}); setResults(null);
    const base = buildBase(f, s);
    const ps = buildPrompts(base);
    const keys = ["dx","al","sm","tr","sp","pj"];
    const res = {};
    try {
      for (const k of keys) {
        const r = await fetch("/api/gerar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: ps[k] }),
        });
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || `Erro ${r.status}`);
        res[k] = data.text;
        setDone((prev) => ({ ...prev, [k]: true }));
      }
      setResults(res);
    } catch (e) {
      setErrMsg("Erro ao gerar o plano: " + (e.message || "tente novamente."));
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setF({ nome:"",idade:"",alt:"",peso:"",meta:"",gord:"",cin:"",doe:"",med:"",rest:"",al:"" });
    setS({ sexo:"",atv:"",trab:"",sono:"",obj:"",tempo:"",local:"",dias:3 });
    setStep(1); setResults(null); setDone({}); setErrMsg(""); setActiveTab("dx");
  }

  const pct = ((step - 1) / 4) * 80 + 20;

  const btnP = (dis) => ({ padding:"11px 28px",borderRadius:9,border:"none",background:dis?C.border:C.accent,color:dis?"#999":"#fff",fontSize:14,fontWeight:600,cursor:dis?"not-allowed":"pointer",fontFamily:"'Outfit',sans-serif",transition:"all 0.2s",opacity:dis?0.6:1 });
  const btnG = (dis) => ({ padding:"12px 28px",borderRadius:9,border:"none",background:dis?C.border:`linear-gradient(135deg,${C.accent},${C.accent2})`,color:dis?"#999":"#fff",fontSize:15,fontWeight:700,cursor:dis?"not-allowed":"pointer",fontFamily:"'Outfit',sans-serif",boxShadow:dis?"none":`0 4px 14px ${C.accent}44`,transition:"all 0.2s",opacity:dis?0.6:1 });
  const btnOut = { padding:"10px 20px",borderRadius:9,border:`1.5px solid ${C.border}`,background:"transparent",fontSize:13,color:C.text2,cursor:"pointer",fontFamily:"'Outfit',sans-serif",transition:"all 0.2s" };

  /* ── topbar ── */
  const Topbar = () => (
    <div style={{ position:"fixed",top:0,left:0,right:0,zIndex:100,background:C.surface,borderBottom:`1px solid ${C.border}`,height:56,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 24px" }}>
      <span style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:20,fontWeight:700,color:C.accent }}>🌿 NutriIA</span>
      <button onClick={() => setDark(!dark)} style={{ width:36,height:36,borderRadius:"50%",border:`1.5px solid ${C.border}`,background:C.surface2,cursor:"pointer",fontSize:16 }}>
        {dark ? "☀️" : "🌙"}
      </button>
    </div>
  );

  /* ── LOADING ── */
  if (loading) return (
    <div style={{ minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",padding:"40px 20px",fontFamily:"'Outfit',sans-serif" }}>
      <Head><title>NutriIA — Gerando seu plano…</title></Head>
      <Topbar />
      <div style={{ width:62,height:62,border:`4px solid ${C.border}`,borderTopColor:C.accent,borderRadius:"50%",marginBottom:28,animation:"spin 0.9s linear infinite" }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <h2 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:26,color:C.text,marginBottom:8 }}>Preparando seu plano…</h2>
      <p style={{ color:C.text2,fontSize:14,marginBottom:32 }}>A IA está analisando seu perfil e montando tudo para você</p>
      <div style={{ display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",maxWidth:480 }}>
        {[["dx","🔬 Diagnóstico"],["al","🥗 Alimentação"],["sm","📅 Dieta Semanal"],["tr","🏋️ Treino"],["sp","💊 Suplementos"],["pj","📈 Resultados"]].map(([k,label]) => (
          <div key={k} style={{ display:"flex",alignItems:"center",gap:6,padding:"7px 14px",borderRadius:30,background:done[k]?C.accentBg:C.surface,border:`1px solid ${done[k]?C.accent:C.border}`,color:done[k]?C.accent:C.text2,fontSize:13,fontWeight:done[k]?600:400,transition:"all 0.4s" }}>
            {done[k] ? "✓" : "·"} {label}
          </div>
        ))}
      </div>
    </div>
  );

  /* ── RESULTS ── */
  if (results) return (
    <div style={{ minHeight:"100vh",background:C.bg,fontFamily:"'Outfit',sans-serif" }}>
      <Head><title>NutriIA — Plano de {f.nome}</title></Head>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <Topbar />
      <div style={{ background:C.surface,borderBottom:`1px solid ${C.border}`,padding:"14px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10,position:"sticky",top:56,zIndex:50 }}>
        <div>
          <div style={{ fontSize:10,fontWeight:700,color:C.accent,letterSpacing:"1.5px",textTransform:"uppercase",marginBottom:3 }}>Plano Personalizado</div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:20,color:C.text }}>{f.nome} · {s.obj}</div>
        </div>
        <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
          <button onClick={() => gerarPDF(f, s, results)} style={{ padding:"9px 16px",borderRadius:9,border:"none",background:C.accent,color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Outfit',sans-serif" }}>📄 Baixar PDF</button>
          <button onClick={reset} style={btnOut}>↩ Nova consulta</button>
        </div>
      </div>
      <div style={{ background:C.surface,borderBottom:`1px solid ${C.border}`,overflowX:"auto",position:"sticky",top:118,zIndex:40 }}>
        <div style={{ display:"flex",padding:"0 12px",minWidth:"max-content" }}>
          {TABS.map((t) => (
            <button key={t.k} onClick={() => setActiveTab(t.k)} style={{ padding:"13px 15px",border:"none",borderBottom:`3px solid ${activeTab===t.k?C.accent:"transparent"}`,background:"none",cursor:"pointer",fontSize:13,fontWeight:activeTab===t.k?700:500,color:activeTab===t.k?C.accent:C.text2,whiteSpace:"nowrap",fontFamily:"'Outfit',sans-serif",transition:"all 0.18s" }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div style={{ maxWidth:820,margin:"0 auto",padding:"28px 16px 80px" }}>
        <div key={activeTab} style={{ background:C.surface,borderRadius:14,border:`1px solid ${C.border}`,padding:28,animation:"fadeUp 0.3s ease" }}>
          <MdView text={results[activeTab]} C={C} />
        </div>
      </div>
    </div>
  );

  /* ── FORM ── */
  const g2 = { display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px" };

  const renderStep = () => {
    if (step === 1) return (
      <div key="s1">
        <Field label="Como você se chama?" value={f.nome} onChange={fld("nome")} placeholder="Ex: Maria Silva" C={C} />
        <div style={g2}>
          <Field label="Sua idade" type="number" value={f.idade} onChange={fld("idade")} placeholder="Ex: 35" C={C} />
          <CardGrid label="Sexo" groupKey="sexo" value={s.sexo} onChange={sel} cols={2} C={C} options={[{value:"masculino",icon:"♂️",label:"Masculino"},{value:"feminino",icon:"♀️",label:"Feminino"}]} />
        </div>
        <div style={g2}>
          <Field label="Altura" hint="em centímetros" type="number" value={f.alt} onChange={fld("alt")} placeholder="Ex: 170" C={C} />
          <Field label="Peso atual" hint="em quilos" type="number" value={f.peso} onChange={fld("peso")} placeholder="Ex: 80" C={C} />
        </div>
        <Field label="Qual peso você quer atingir?" hint="Sua meta — seja realista para um plano mais eficiente" type="number" value={f.meta} onChange={fld("meta")} placeholder="Ex: 70" C={C} />
      </div>
    );
    if (step === 2) return (
      <div key="s2">
        <div style={{ background:C.amberBg,border:`1px solid ${C.amber}`,borderRadius:9,padding:"10px 14px",marginBottom:18,fontSize:13,color:C.amber }}>
          💡 <strong>Preencha o que souber</strong> — campos em branco não impedem a geração do plano
        </div>
        <div style={g2}>
          <Field label="% de gordura corporal" hint="Se você souber" type="number" value={f.gord} onChange={fld("gord")} placeholder="Ex: 25" C={C} />
          <Field label="Cintura (cm)" type="number" value={f.cin} onChange={fld("cin")} placeholder="Ex: 90" C={C} />
        </div>
        <div style={{ borderTop:`1px solid ${C.border}`,margin:"4px 0 16px",paddingTop:16 }}>
          <p style={{ fontSize:12,fontWeight:700,color:C.text2,letterSpacing:"1px",textTransform:"uppercase",marginBottom:14 }}>Saúde</p>
          <Field label="Tem algum problema de saúde?" value={f.doe} onChange={fld("doe")} placeholder="Ex: diabetes, pressão alta... ou Nenhum" C={C} />
          <Field label="Toma algum remédio?" value={f.med} onChange={fld("med")} placeholder="Ex: metformina... ou Nenhum" C={C} />
          <Field label="Tem restrição alimentar?" value={f.rest} onChange={fld("rest")} placeholder="Ex: não como carne, sem glúten... ou Nenhuma" C={C} />
          <Field label="Tem alergia a algum alimento?" value={f.al} onChange={fld("al")} placeholder="Ex: leite, amendoim... ou Nenhuma" C={C} />
        </div>
      </div>
    );
    if (step === 3) return (
      <div key="s3">
        <CardGrid label="Quanto você se move no dia a dia? (fora do treino)" groupKey="atv" value={s.atv} onChange={sel} cols={2} C={C} options={[{value:"sedentário",icon:"🪑",label:"Fico sentado",sub:"Escritório, home office"},{value:"levemente ativo",icon:"🚶",label:"Me movo um pouco",sub:"Caminhadas, 1–2x/semana"},{value:"moderadamente ativo",icon:"🏃",label:"Me exercito",sub:"Treinos regulares 3–5x"},{value:"muito ativo",icon:"⚡",label:"Treino pesado",sub:"Quase todo dia, intenso"}]} />
        <CardGrid label="Como é seu trabalho?" groupKey="trab" value={s.trab} onChange={sel} cols={3} C={C} options={[{value:"sentado o dia todo",icon:"💻",label:"Sentado",sub:"Escritório"},{value:"em pé ou andando",icon:"🏪",label:"Em pé",sub:"Comércio/saúde"},{value:"trabalho físico pesado",icon:"🏗️",label:"Esforço físico",sub:"Construção"}]} />
        <CardGrid label="Quantas horas você dorme por noite?" groupKey="sono" value={s.sono} onChange={sel} cols={4} C={C} options={[{value:"menos de 5h",icon:"😴",label:"< 5h"},{value:"5 a 6h",icon:"😪",label:"5–6h"},{value:"7 a 8h",icon:"😊",label:"7–8h"},{value:"mais de 8h",icon:"🛌",label:"> 8h"}]} />
      </div>
    );
    if (step === 4) return (
      <div key="s4">
        <p style={{ fontSize:14,color:C.text2,marginBottom:16 }}>O que você mais quer alcançar com esse plano?</p>
        {[
          {value:"emagrecer e perder gordura",icon:"🔥",label:"Emagrecer",desc:"Quero perder gordura e diminuir o peso"},
          {value:"ganhar músculos e força",icon:"💪",label:"Ganhar músculo",desc:"Quero ficar mais forte e com o corpo definido"},
          {value:"emagrecer e ganhar músculo ao mesmo tempo",icon:"⚖️",label:"Emagrecer e ganhar músculo",desc:"Quero os dois ao mesmo tempo"},
          {value:"definir e deixar o corpo mais firme",icon:"✨",label:"Definir o corpo",desc:"Já estou bem, só quero ficar mais firme"},
          {value:"melhorar a saúde, energia e bem-estar",icon:"🌿",label:"Melhorar minha saúde",desc:"Quero mais energia, disposição e qualidade de vida"},
        ].map((o) => <ObjCard key={o.value} {...o} selected={s.obj === o.value} onSelect={(v) => sel("obj", v)} C={C} />)}
      </div>
    );
    if (step === 5) return (
      <div key="s5">
        <Stepper label="Quantos dias por semana você pode treinar?" value={s.dias} onInc={() => sel("dias", Math.min(7, s.dias + 1))} onDec={() => sel("dias", Math.max(1, s.dias - 1))} C={C} />
        <CardGrid label="Quanto tempo disponível por treino?" groupKey="tempo" value={s.tempo} onChange={sel} cols={4} C={C} options={[{value:"30 minutos",icon:"⚡",label:"30 min"},{value:"45 minutos",icon:"🕐",label:"45 min"},{value:"1 hora",icon:"💪",label:"1 hora"},{value:"1h30",icon:"🏆",label:"1h30"}]} />
        <CardGrid label="Onde você vai treinar?" groupKey="local" value={s.local} onChange={sel} cols={3} C={C} options={[{value:"academia",icon:"🏋️",label:"Academia"},{value:"em casa sem equipamentos",icon:"🏠",label:"Em casa",sub:"Sem equipamentos"},{value:"em casa com equipamentos básicos",icon:"🏡",label:"Em casa",sub:"Com equipamentos"}]} />
      </div>
    );
  };

  return (
    <div style={{ minHeight:"100vh",background:C.bg,fontFamily:"'Outfit',sans-serif",display:"flex",flexDirection:"column",alignItems:"center",padding:"76px 16px 60px" }}>
      <Head>
        <title>NutriIA — Plano de Nutrição Personalizado</title>
        <meta name="description" content="Gere seu plano alimentar e de treino personalizado com inteligência artificial" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Outfit:wght@300;400;500;600;700&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        body{background:${C.bg};color:${C.text}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        input::placeholder{color:${dark?"#4a5568":"#a0998f"}}
        input:focus{outline:none}
        button{cursor:pointer}
      `}</style>
      <Topbar />

      {/* Hero */}
      <div style={{ textAlign:"center",marginBottom:32,animation:"fadeUp 0.5s ease" }}>
        <div style={{ display:"inline-flex",alignItems:"center",gap:6,background:C.accentBg,color:C.accent,borderRadius:30,padding:"5px 14px",fontSize:11,fontWeight:600,letterSpacing:"1.5px",textTransform:"uppercase",marginBottom:16 }}>
          ✦ Sistema de Nutrição com IA
        </div>
        <h1 style={{ fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(28px,5vw,40px)",fontWeight:700,color:C.text,lineHeight:1.15,marginBottom:10 }}>
          Seu plano de saúde{" "}
          <span style={{ color:C.accent }}>personalizado</span>
        </h1>
        <p style={{ color:C.text2,fontSize:15 }}>Responda 5 perguntas rápidas e receba um plano completo e gratuito</p>
      </div>

      {/* Card */}
      <div style={{ width:"100%",maxWidth:540,background:C.surface,borderRadius:14,border:`1px solid ${C.border}`,boxShadow:`0 8px 40px rgba(0,0,0,${dark?0.4:0.10})`,overflow:"hidden",animation:"fadeUp 0.4s ease 0.1s both" }}>
        {/* Progress */}
        <div style={{ padding:"20px 28px 18px",borderBottom:`1px solid ${C.border}`,background:C.surface2 }}>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10 }}>
            <span style={{ fontSize:14,fontWeight:600,color:C.text }}>{STEPS[step-1].icon} {STEPS[step-1].label}</span>
            <span style={{ fontSize:11,fontWeight:600,color:C.accent,background:C.accentBg,borderRadius:20,padding:"3px 10px" }}>Etapa {step} de 5</span>
          </div>
          <div style={{ height:5,background:C.border,borderRadius:10,overflow:"hidden" }}>
            <div style={{ height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${C.accent},${C.accent2})`,borderRadius:10,transition:"width 0.45s cubic-bezier(.4,0,.2,1)" }} />
          </div>
          <div style={{ display:"flex",justifyContent:"space-between",marginTop:10 }}>
            {STEPS.map((st, i) => (
              <span key={i} style={{ fontSize:17,transition:"all 0.3s",opacity:i<step?1:0.2,transform:i+1===step?"scale(1.25)":"scale(1)" }}>{st.icon}</span>
            ))}
          </div>
        </div>

        {/* Body */}
        <div style={{ padding:"24px 28px 28px" }}>
          {renderStep()}
          {errMsg && (
            <div style={{ background:C.redBg,border:`1px solid ${C.red}`,borderRadius:9,padding:"10px 14px",fontSize:13,color:C.red,marginBottom:12 }}>
              ⚠️ {errMsg}
            </div>
          )}
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:14 }}>
            {step > 1 ? <button style={btnOut} onClick={() => setStep((n) => n - 1)}>← Voltar</button> : <div />}
            {step < 5
              ? <button style={btnP(!canNext())} onClick={() => canNext() && setStep((n) => n + 1)} disabled={!canNext()}>Continuar →</button>
              : <button style={btnG(!canNext())} onClick={() => canNext() && generate()} disabled={!canNext()}>🌿 Gerar meu plano</button>
            }
          </div>
        </div>
      </div>

      <div style={{ display:"flex",flexWrap:"wrap",gap:16,marginTop:24,justifyContent:"center" }}>
        {["🔬 Diagnóstico completo","🥗 Dieta personalizada","💪 Plano de treino","📄 Download em PDF"].map((x) => (
          <span key={x} style={{ fontSize:12,color:C.text2 }}>{x}</span>
        ))}
      </div>
    </div>
  );
}
