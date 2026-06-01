import { useState, useMemo } from "react";

// ─── DATOS ────────────────────────────────────────────────────────────────────

const GRUPOS_META = {
  A: { color: "#C41E3A", equipos: ["México","Sudáfrica","Corea del Sur","Chequia"] },
  B: { color: "#0033A0", equipos: ["Canadá","Bosnia y Herz.","Qatar","Suiza"] },
  C: { color: "#009C3B", equipos: ["Brasil","Marruecos","Haití","Escocia"] },
  D: { color: "#B22234", equipos: ["Estados Unidos","Paraguay","Australia","Turquía"] },
  E: { color: "#666",    equipos: ["Alemania","Curazao","Costa de Marfil","Ecuador"] },
  F: { color: "#FF6600", equipos: ["Países Bajos","Japón","Suecia","Túnez"] },
  G: { color: "#EF3340", equipos: ["Bélgica","Egipto","Irán","Nueva Zelanda"] },
  H: { color: "#AA151B", equipos: ["España","Cabo Verde","Arabia Saudí","Uruguay"] },
  I: { color: "#002395", equipos: ["Francia","Senegal","Irak","Noruega"] },
  J: { color: "#74ACDF", equipos: ["Argentina","Argelia","Austria","Jordania"] },
  K: { color: "#006600", equipos: ["Portugal","RD del Congo","Uzbekistán","Colombia"] },
  L: { color: "#CF081F", equipos: ["Inglaterra","Croacia","Ghana","Panamá"] },
};

const PARTIDOS_GRUPOS = [
  { id:1,  g:"A", fecha:"Jue 11/06", hora:"16:00", loc:"México",          vis:"Sudáfrica",      est:"Estadio Azteca",      ciu:"Cdad. de México" },
  { id:2,  g:"A", fecha:"Jue 11/06", hora:"23:00", loc:"Corea del Sur",   vis:"Chequia",         est:"Est. Akron",           ciu:"Zapopan" },
  { id:3,  g:"A", fecha:"Jue 18/06", hora:"13:00", loc:"Chequia",         vis:"Sudáfrica",       est:"Mercedes-Benz Stad.", ciu:"Atlanta" },
  { id:4,  g:"A", fecha:"Jue 18/06", hora:"22:00", loc:"México",          vis:"Corea del Sur",   est:"Est. Akron",           ciu:"Zapopan" },
  { id:5,  g:"A", fecha:"Jue 25/06", hora:"03:00", loc:"Chequia",         vis:"México",          est:"Estadio Azteca",      ciu:"Cdad. de México" },
  { id:6,  g:"A", fecha:"Jue 25/06", hora:"03:00", loc:"Sudáfrica",       vis:"Corea del Sur",   est:"Est. BBVA",            ciu:"Monterrey" },
  { id:7,  g:"B", fecha:"Vie 12/06", hora:"16:00", loc:"Canadá",          vis:"Bosnia y Herz.",  est:"BMO Field",           ciu:"Toronto" },
  { id:8,  g:"B", fecha:"Sáb 13/06", hora:"16:00", loc:"Qatar",           vis:"Suiza",           est:"Levi's Stadium",      ciu:"Santa Clara" },
  { id:9,  g:"B", fecha:"Jue 18/06", hora:"16:00", loc:"Suiza",           vis:"Bosnia y Herz.",  est:"SoFi Stadium",        ciu:"Los Ángeles" },
  { id:10, g:"B", fecha:"Jue 18/06", hora:"19:00", loc:"Canadá",          vis:"Qatar",           est:"BC Place",            ciu:"Vancouver" },
  { id:11, g:"B", fecha:"Mié 24/06", hora:"16:00", loc:"Suiza",           vis:"Canadá",          est:"BC Place",            ciu:"Vancouver" },
  { id:12, g:"B", fecha:"Mié 24/06", hora:"16:00", loc:"Bosnia y Herz.",  vis:"Qatar",           est:"Lumen Field",         ciu:"Seattle" },
  { id:13, g:"C", fecha:"Sáb 13/06", hora:"19:00", loc:"Brasil",          vis:"Marruecos",       est:"MetLife Stadium",     ciu:"Nueva Jersey" },
  { id:14, g:"C", fecha:"Sáb 13/06", hora:"22:00", loc:"Haití",           vis:"Escocia",         est:"Gillette Stadium",    ciu:"Foxborough" },
  { id:15, g:"C", fecha:"Vie 19/06", hora:"19:00", loc:"Escocia",         vis:"Marruecos",       est:"Gillette Stadium",    ciu:"Foxborough" },
  { id:16, g:"C", fecha:"Vie 19/06", hora:"22:00", loc:"Brasil",          vis:"Haití",           est:"Lincoln Financial",   ciu:"Filadelfia" },
  { id:17, g:"C", fecha:"Jue 25/06", hora:"00:00", loc:"Escocia",         vis:"Brasil",          est:"Hard Rock Stadium",   ciu:"Miami" },
  { id:18, g:"C", fecha:"Jue 25/06", hora:"00:00", loc:"Marruecos",       vis:"Haití",           est:"Mercedes-Benz Stad.", ciu:"Atlanta" },
  { id:19, g:"D", fecha:"Vie 12/06", hora:"22:00", loc:"Estados Unidos",  vis:"Paraguay",        est:"SoFi Stadium",        ciu:"Los Ángeles" },
  { id:20, g:"D", fecha:"Dom 14/06", hora:"01:00", loc:"Australia",       vis:"Turquía",         est:"BC Place",            ciu:"Vancouver" },
  { id:21, g:"D", fecha:"Vie 19/06", hora:"16:00", loc:"Estados Unidos",  vis:"Australia",       est:"Lumen Field",         ciu:"Seattle" },
  { id:22, g:"D", fecha:"Sáb 20/06", hora:"01:00", loc:"Turquía",         vis:"Paraguay",        est:"Levi's Stadium",      ciu:"Santa Clara" },
  { id:23, g:"D", fecha:"Vie 26/06", hora:"04:00", loc:"Turquía",         vis:"Estados Unidos",  est:"SoFi Stadium",        ciu:"Los Ángeles" },
  { id:24, g:"D", fecha:"Vie 26/06", hora:"04:00", loc:"Paraguay",        vis:"Australia",       est:"Levi's Stadium",      ciu:"Santa Clara" },
  { id:25, g:"E", fecha:"Dom 14/06", hora:"14:00", loc:"Alemania",        vis:"Curazao",         est:"NRG Stadium",         ciu:"Houston" },
  { id:26, g:"E", fecha:"Dom 14/06", hora:"20:00", loc:"Costa de Marfil", vis:"Ecuador",         est:"Lincoln Financial",   ciu:"Filadelfia" },
  { id:27, g:"E", fecha:"Sáb 20/06", hora:"17:00", loc:"Alemania",        vis:"Costa de Marfil", est:"BMO Field",           ciu:"Toronto" },
  { id:28, g:"E", fecha:"Dom 21/06", hora:"21:00", loc:"Ecuador",         vis:"Curazao",         est:"Arrowhead Stadium",   ciu:"Kansas City" },
  { id:29, g:"E", fecha:"Jue 25/06", hora:"22:00", loc:"Curazao",         vis:"Costa de Marfil", est:"Lincoln Financial",   ciu:"Filadelfia" },
  { id:30, g:"E", fecha:"Jue 25/06", hora:"22:00", loc:"Ecuador",         vis:"Alemania",        est:"MetLife Stadium",     ciu:"Nueva Jersey" },
  { id:31, g:"F", fecha:"Dom 14/06", hora:"17:00", loc:"Países Bajos",    vis:"Japón",           est:"AT&T Stadium",        ciu:"Arlington" },
  { id:32, g:"F", fecha:"Dom 14/06", hora:"23:00", loc:"Suecia",          vis:"Túnez",           est:"Est. BBVA",            ciu:"Monterrey" },
  { id:33, g:"F", fecha:"Sáb 20/06", hora:"14:00", loc:"Países Bajos",    vis:"Suecia",          est:"NRG Stadium",         ciu:"Houston" },
  { id:34, g:"F", fecha:"Dom 21/06", hora:"01:00", loc:"Túnez",           vis:"Japón",           est:"Est. BBVA",            ciu:"Monterrey" },
  { id:35, g:"F", fecha:"Vie 26/06", hora:"01:00", loc:"Japón",           vis:"Suecia",          est:"AT&T Stadium",        ciu:"Arlington" },
  { id:36, g:"F", fecha:"Vie 26/06", hora:"01:00", loc:"Túnez",           vis:"Países Bajos",    est:"Arrowhead Stadium",   ciu:"Kansas City" },
  { id:37, g:"G", fecha:"Lun 15/06", hora:"16:00", loc:"Bélgica",         vis:"Egipto",          est:"Lumen Field",         ciu:"Seattle" },
  { id:38, g:"G", fecha:"Lun 15/06", hora:"22:00", loc:"Irán",            vis:"Nueva Zelanda",   est:"SoFi Stadium",        ciu:"Los Ángeles" },
  { id:39, g:"G", fecha:"Dom 21/06", hora:"16:00", loc:"Bélgica",         vis:"Irán",            est:"SoFi Stadium",        ciu:"Los Ángeles" },
  { id:40, g:"G", fecha:"Dom 21/06", hora:"22:00", loc:"Nueva Zelanda",   vis:"Egipto",          est:"BC Place",            ciu:"Vancouver" },
  { id:41, g:"G", fecha:"Sáb 27/06", hora:"05:00", loc:"Egipto",          vis:"Irán",            est:"Lumen Field",         ciu:"Seattle" },
  { id:42, g:"G", fecha:"Sáb 27/06", hora:"05:00", loc:"Nueva Zelanda",   vis:"Bélgica",         est:"BC Place",            ciu:"Vancouver" },
  { id:43, g:"H", fecha:"Lun 15/06", hora:"13:00", loc:"España",          vis:"Cabo Verde",      est:"Mercedes-Benz Stad.", ciu:"Atlanta" },
  { id:44, g:"H", fecha:"Lun 15/06", hora:"19:00", loc:"Arabia Saudí",    vis:"Uruguay",         est:"Hard Rock Stadium",   ciu:"Miami" },
  { id:45, g:"H", fecha:"Dom 21/06", hora:"13:00", loc:"España",          vis:"Arabia Saudí",    est:"Mercedes-Benz Stad.", ciu:"Atlanta" },
  { id:46, g:"H", fecha:"Dom 21/06", hora:"19:00", loc:"Uruguay",         vis:"Cabo Verde",      est:"Hard Rock Stadium",   ciu:"Miami" },
  { id:47, g:"H", fecha:"Sáb 27/06", hora:"02:00", loc:"Cabo Verde",      vis:"Arabia Saudí",    est:"NRG Stadium",         ciu:"Houston" },
  { id:48, g:"H", fecha:"Sáb 27/06", hora:"02:00", loc:"Uruguay",         vis:"España",          est:"Est. Akron",           ciu:"Zapopan" },
  { id:49, g:"I", fecha:"Mar 16/06", hora:"16:00", loc:"Francia",         vis:"Senegal",         est:"MetLife Stadium",     ciu:"Nueva Jersey" },
  { id:50, g:"I", fecha:"Mar 16/06", hora:"19:00", loc:"Irak",            vis:"Noruega",         est:"Gillette Stadium",    ciu:"Foxborough" },
  { id:51, g:"I", fecha:"Lun 22/06", hora:"18:00", loc:"Francia",         vis:"Irak",            est:"Lincoln Financial",   ciu:"Filadelfia" },
  { id:52, g:"I", fecha:"Lun 22/06", hora:"21:00", loc:"Noruega",         vis:"Senegal",         est:"MetLife Stadium",     ciu:"Nueva Jersey" },
  { id:53, g:"I", fecha:"Vie 26/06", hora:"21:00", loc:"Noruega",         vis:"Francia",         est:"Gillette Stadium",    ciu:"Foxborough" },
  { id:54, g:"I", fecha:"Vie 26/06", hora:"21:00", loc:"Senegal",         vis:"Irak",            est:"BMO Field",           ciu:"Toronto" },
  { id:55, g:"J", fecha:"Mar 16/06", hora:"22:00", loc:"Argentina",       vis:"Argelia",         est:"Arrowhead Stadium",   ciu:"Kansas City", arg:true },
  { id:56, g:"J", fecha:"Mié 17/06", hora:"01:00", loc:"Austria",         vis:"Jordania",        est:"Levi's Stadium",      ciu:"Santa Clara" },
  { id:57, g:"J", fecha:"Lun 22/06", hora:"14:00", loc:"Argentina",       vis:"Austria",         est:"AT&T Stadium",        ciu:"Arlington",   arg:true },
  { id:58, g:"J", fecha:"Mar 23/06", hora:"00:00", loc:"Jordania",        vis:"Argelia",         est:"Levi's Stadium",      ciu:"Santa Clara" },
  { id:59, g:"J", fecha:"Sáb 27/06", hora:"23:00", loc:"Jordania",        vis:"Argentina",       est:"AT&T Stadium",        ciu:"Arlington",   arg:true },
  { id:60, g:"J", fecha:"Sáb 27/06", hora:"23:00", loc:"Argelia",         vis:"Austria",         est:"Arrowhead Stadium",   ciu:"Kansas City" },
  { id:61, g:"K", fecha:"Mié 17/06", hora:"14:00", loc:"Portugal",        vis:"RD del Congo",    est:"NRG Stadium",         ciu:"Houston" },
  { id:62, g:"K", fecha:"Mié 17/06", hora:"23:00", loc:"Uzbekistán",      vis:"Colombia",        est:"Estadio Azteca",      ciu:"Cdad. de México" },
  { id:63, g:"K", fecha:"Mar 23/06", hora:"14:00", loc:"Portugal",        vis:"Uzbekistán",      est:"NRG Stadium",         ciu:"Houston" },
  { id:64, g:"K", fecha:"Mar 23/06", hora:"23:00", loc:"Colombia",        vis:"RD del Congo",    est:"Est. Akron",           ciu:"Zapopan" },
  { id:65, g:"K", fecha:"Dom 28/06", hora:"01:30", loc:"Colombia",        vis:"Portugal",        est:"Hard Rock Stadium",   ciu:"Miami" },
  { id:66, g:"K", fecha:"Dom 28/06", hora:"01:30", loc:"RD del Congo",    vis:"Uzbekistán",      est:"Mercedes-Benz Stad.", ciu:"Atlanta" },
  { id:67, g:"L", fecha:"Mié 17/06", hora:"17:00", loc:"Inglaterra",      vis:"Croacia",         est:"AT&T Stadium",        ciu:"Arlington" },
  { id:68, g:"L", fecha:"Mié 17/06", hora:"20:00", loc:"Ghana",           vis:"Panamá",          est:"BMO Field",           ciu:"Toronto" },
  { id:69, g:"L", fecha:"Mar 23/06", hora:"17:00", loc:"Inglaterra",      vis:"Ghana",           est:"Gillette Stadium",    ciu:"Foxborough" },
  { id:70, g:"L", fecha:"Mar 23/06", hora:"20:00", loc:"Panamá",          vis:"Croacia",         est:"BMO Field",           ciu:"Toronto" },
  { id:71, g:"L", fecha:"Sáb 27/06", hora:"18:00", loc:"Panamá",          vis:"Inglaterra",      est:"MetLife Stadium",     ciu:"Nueva Jersey" },
  { id:72, g:"L", fecha:"Sáb 27/06", hora:"18:00", loc:"Croacia",         vis:"Ghana",           est:"Lincoln Financial",   ciu:"Filadelfia" },
];

const DIECISEISAVOS = [
  { id:73,  fecha:"Dom 28/06", hora:"16:00", desc:"2° Grupo A vs 2° Grupo B",          est:"SoFi Stadium",        ciu:"Los Ángeles",    claves:["2A","2B"] },
  { id:74,  fecha:"Dom 28/06", hora:"20:00", desc:"1° Grupo C vs Mejor 3° D/E/F",      est:"NRG Stadium",         ciu:"Houston",        claves:["1C","m3DEF"] },
  { id:75,  fecha:"Lun 29/06", hora:"14:00", desc:"1° Grupo E vs 2° Grupo F",          est:"AT&T Stadium",        ciu:"Arlington",      claves:["1E","2F"] },
  { id:76,  fecha:"Lun 29/06", hora:"17:30", desc:"1° Grupo E vs Mejor 3°",            est:"Gillette Stadium",    ciu:"Foxborough",     claves:["1E","m3"] },
  { id:77,  fecha:"Lun 29/06", hora:"22:00", desc:"1° Grupo F vs 2° Grupo C",          est:"Est. BBVA",            ciu:"Monterrey",      claves:["1F","2C"] },
  { id:78,  fecha:"Mar 30/06", hora:"14:00", desc:"2° Grupo E vs 2° Grupo I",          est:"AT&T Stadium",        ciu:"Arlington",      claves:["2E","2I"] },
  { id:79,  fecha:"Mar 30/06", hora:"18:00", desc:"1° Grupo I vs Mejor 3°",            est:"MetLife Stadium",     ciu:"Nueva Jersey",   claves:["1I","m3"] },
  { id:80,  fecha:"Mar 30/06", hora:"22:00", desc:"1° Grupo A vs Mejor 3°",            est:"Estadio Azteca",      ciu:"Cdad. de México",claves:["1A","m3"] },
  { id:81,  fecha:"Mié 01/07", hora:"13:00", desc:"1° Grupo L vs Mejor 3°",            est:"Mercedes-Benz Stad.", ciu:"Atlanta",        claves:["1L","m3"] },
  { id:82,  fecha:"Mié 01/07", hora:"17:00", desc:"1° Grupo G vs Mejor 3°",            est:"Lumen Field",         ciu:"Seattle",        claves:["1G","m3AEHIJ"] },
  { id:83,  fecha:"Mié 01/07", hora:"21:00", desc:"1° Grupo D vs Mejor 3°",            est:"Levi's Stadium",      ciu:"Santa Clara",    claves:["1D","m3BEFIJ"] },
  { id:84,  fecha:"Jue 02/07", hora:"14:00", desc:"2° Grupo K vs 2° Grupo L",          est:"BMO Field",           ciu:"Toronto",        claves:["2K","2L"] },
  { id:85,  fecha:"Jue 02/07", hora:"18:00", desc:"1° Grupo H vs 2° Grupo J",          est:"SoFi Stadium",        ciu:"Los Ángeles",    claves:["1H","2J"] },
  { id:86,  fecha:"Jue 02/07", hora:"22:00", desc:"1° Grupo B vs Mejor 3°",            est:"BC Place",            ciu:"Vancouver",      claves:["1B","m3"] },
  { id:87,  fecha:"Vie 03/07", hora:"15:00", desc:"2° Grupo D vs 2° Grupo G",          est:"AT&T Stadium",        ciu:"Arlington",      claves:["2D","2G"] },
  { id:88,  fecha:"Vie 03/07", hora:"19:00", desc:"1° Grupo J vs 2° Grupo H",          est:"Hard Rock Stadium",   ciu:"Miami",          claves:["1J","2H"] },
  { id:89,  fecha:"Vie 03/07", hora:"22:30", desc:"1° Grupo K vs Mejor 3°",            est:"Arrowhead Stadium",   ciu:"Kansas City",    claves:["1K","m3DEIJL"] },
];

const OCTAVOS = [
  { id:90, fecha:"Sáb 04/07", hora:"14:00", desc:"G73 vs G75", est:"NRG Stadium",         ciu:"Houston",        claves:["w73","w75"] },
  { id:91, fecha:"Sáb 04/07", hora:"18:00", desc:"G74 vs G78", est:"Lincoln Financial",   ciu:"Filadelfia",     claves:["w74","w78"] },
  { id:92, fecha:"Dom 05/07", hora:"17:00", desc:"G77 vs G79", est:"MetLife Stadium",     ciu:"Nueva Jersey",   claves:["w77","w79"] },
  { id:93, fecha:"Dom 05/07", hora:"21:00", desc:"G80 vs G81", est:"Mercedes-Benz Stad.", ciu:"Atlanta",        claves:["w80","w81"] },
  { id:94, fecha:"Lun 06/07", hora:"16:00", desc:"G84 vs G85", est:"Estadio Azteca",      ciu:"Cdad. de México",claves:["w84","w85"] },
  { id:95, fecha:"Lun 06/07", hora:"21:00", desc:"G82 vs G83", est:"AT&T Stadium",        ciu:"Arlington",      claves:["w82","w83"] },
  { id:96, fecha:"Mar 07/07", hora:"13:00", desc:"G87 vs G89", est:"Lumen Field",         ciu:"Seattle",        claves:["w87","w89"] },
  { id:97, fecha:"Mar 07/07", hora:"17:00", desc:"G86 vs G88", est:"BC Place",            ciu:"Vancouver",      claves:["w86","w88"] },
];

const CUARTOS = [
  { id:98,  fecha:"Jue 09/07", hora:"17:00", desc:"G90 vs G91", est:"Gillette Stadium",    ciu:"Foxborough",     claves:["w90","w91"] },
  { id:99,  fecha:"Vie 10/07", hora:"16:00", desc:"G94 vs G95", est:"SoFi Stadium",        ciu:"Los Ángeles",    claves:["w94","w95"] },
  { id:100, fecha:"Sáb 11/07", hora:"18:00", desc:"G92 vs G93", est:"Hard Rock Stadium",   ciu:"Miami",          claves:["w92","w93"] },
  { id:101, fecha:"Sáb 11/07", hora:"22:00", desc:"G96 vs G97", est:"Arrowhead Stadium",   ciu:"Kansas City",    claves:["w96","w97"] },
];

const SEMIS = [
  { id:102, fecha:"Mar 14/07", hora:"16:00", desc:"G98 vs G99",   est:"AT&T Stadium",        ciu:"Arlington",      claves:["w98","w99"] },
  { id:103, fecha:"Mié 15/07", hora:"16:00", desc:"G100 vs G101", est:"Mercedes-Benz Stad.", ciu:"Atlanta",        claves:["w100","w101"] },
];

const TERCERO = { id:104, fecha:"Sáb 18/07", hora:"18:00", desc:"Perdedores semifinales", est:"Hard Rock Stadium", ciu:"Miami" };
const FINAL   = { id:105, fecha:"Dom 19/07", hora:"16:00", desc:"Final del Mundial",       est:"MetLife Stadium",   ciu:"Nueva Jersey" };

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function calcTabla(grupo, resultados) {
  const equipos = GRUPOS_META[grupo].equipos;
  const stats = {};
  equipos.forEach(e => { stats[e] = { pts:0, pj:0, pg:0, pe:0, pp:0, gf:0, gc:0, dg:0 }; });
  PARTIDOS_GRUPOS.filter(p => p.g === grupo).forEach(p => {
    const r = resultados[p.id];
    if (!r || r.gl === "" || r.gv === "") return;
    const gl = parseInt(r.gl), gv = parseInt(r.gv);
    stats[p.loc].pj++; stats[p.vis].pj++;
    stats[p.loc].gf += gl; stats[p.loc].gc += gv; stats[p.loc].dg += gl - gv;
    stats[p.vis].gf += gv; stats[p.vis].gc += gl; stats[p.vis].dg += gv - gl;
    if (gl > gv) { stats[p.loc].pg++; stats[p.loc].pts+=3; stats[p.vis].pp++; }
    else if (gl < gv) { stats[p.vis].pg++; stats[p.vis].pts+=3; stats[p.loc].pp++; }
    else { stats[p.loc].pe++; stats[p.loc].pts++; stats[p.vis].pe++; stats[p.vis].pts++; }
  });
  return equipos
    .map(e => ({ eq: e, ...stats[e] }))
    .sort((a,b) => b.pts-a.pts || b.dg-a.dg || b.gf-a.gf || a.eq.localeCompare(b.eq));
}

// ─── CONSTANTES VISUALES ──────────────────────────────────────────────────────

const NEON = { blue:"#3ab6f5", orange:"#f5a020", dark:"#06101e", card:"#0d1e36", border:"#0d2a42" };

// ─── COMPONENTES ──────────────────────────────────────────────────────────────

function LogoRVS({ small }) {
  return (
    <div style={{display:"inline-flex",alignItems:"center",gap:small?"6px":"10px",
      border:`1px solid rgba(58,182,245,${small?0.2:0.35})`,borderRadius:"10px",
      padding:small?"4px 12px":"8px 20px",background:"rgba(58,182,245,0.06)",
      boxShadow:small?"none":"0 0 20px rgba(58,182,245,0.15)",
    }}>
      <span style={{fontSize:small?"14px":"22px"}}>🎙</span>
      <div style={{display:"flex",flexDirection:"column",alignItems:"flex-start",lineHeight:"1.1"}}>
        <span style={{fontSize:small?"12px":"18px",fontWeight:"900",fontStyle:"italic",
          fontFamily:"'Georgia',serif",color:"#fff",textShadow:"0 0 10px rgba(58,182,245,0.8)",letterSpacing:"-0.5px",
        }}>Rodrigo Valdez</span>
        <span style={{fontSize:small?"8px":"11px",fontWeight:"bold",letterSpacing:"3px",
          fontFamily:"'Arial Narrow','Arial',sans-serif",color:NEON.orange,textShadow:"0 0 8px rgba(245,160,32,0.8)",
        }}>SPORT</span>
      </div>
    </div>
  );
}

function ScoreInput({ value, onChange, disabled }) {
  return (
    <input type="number" min="0" max="99" value={value}
      onChange={e => onChange(e.target.value)} disabled={disabled}
      style={{width:"36px",height:"32px",textAlign:"center",
        background:disabled?"#0a1520":"#0d2a42",
        border:`1px solid ${disabled?"#0d2035":NEON.blue}`,
        borderRadius:"5px",color:"#fff",fontSize:"15px",fontWeight:"bold",
        fontFamily:"'Courier New',monospace",outline:"none",MozAppearance:"textfield",
      }}
    />
  );
}

function PartidoCard({ p, resLoc, resVis, onChangeLoc, onChangeVis, colorAccent, argFlag, showGrupo }) {
  const jugado = resLoc !== "" && resVis !== "";
  const gl = jugado ? parseInt(resLoc) : null;
  const gv = jugado ? parseInt(resVis) : null;
  const ganLoc = jugado && gl > gv;
  const ganVis = jugado && gv > gl;
  return (
    <div style={{
      background:argFlag?"linear-gradient(135deg,#0b1e35,#122840)":NEON.card,
      border:`1px solid ${argFlag?"#74ACDF44":NEON.border}`,
      borderLeft:`3px solid ${argFlag?"#74ACDF":colorAccent}`,
      borderRadius:"7px",marginBottom:"6px",padding:"8px 12px",
    }}>
      <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"4px",flexWrap:"wrap"}}>
        {showGrupo && p.g && (
          <span style={{
            background:GRUPOS_META[p.g]?.color||"#333",color:"#fff",
            fontSize:"9px",fontWeight:"bold",padding:"1px 6px",borderRadius:"3px",
            fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"1px",
          }}>Grupo {p.g}</span>
        )}
        <span style={{fontSize:"9px",color:"#4a6a80",fontFamily:"monospace"}}>{p.fecha}</span>
        <span style={{
          background:"#0a1828",border:"1px solid #1a3a50",borderRadius:"3px",
          color:NEON.blue,fontSize:"11px",fontWeight:"bold",fontFamily:"'Courier New',monospace",
          padding:"1px 7px",
        }}>{p.hora}</span>
        {argFlag && <span style={{fontSize:"12px"}}>🇦🇷</span>}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
        <span style={{flex:"1",textAlign:"right",fontSize:"13px",fontWeight:ganLoc?"bold":"normal",
          color:ganLoc?"#fff":jugado?"#6a8a9a":"#c8d8e0",fontFamily:"'Georgia',serif",
        }}>{p.loc}</span>
        <div style={{display:"flex",alignItems:"center",gap:"4px",flexShrink:0}}>
          <ScoreInput value={resLoc} onChange={onChangeLoc} />
          <span style={{color:"#2a4a60",fontWeight:"bold",fontSize:"12px"}}>–</span>
          <ScoreInput value={resVis} onChange={onChangeVis} />
        </div>
        <span style={{flex:"1",textAlign:"left",fontSize:"13px",fontWeight:ganVis?"bold":"normal",
          color:ganVis?"#fff":jugado?"#6a8a9a":"#c8d8e0",fontFamily:"'Georgia',serif",
        }}>{p.vis}</span>
      </div>
      <div style={{textAlign:"center",fontSize:"9px",color:"#3a5a70",marginTop:"3px"}}>
        🏟 {p.est} · {p.ciu}
      </div>
    </div>
  );
}

function TablaGrupo({ grupo, tabla }) {
  const col = GRUPOS_META[grupo].color;
  return (
    <div style={{background:"#080f18",border:"1px solid #0d2035",borderRadius:"7px",overflow:"hidden",marginBottom:"12px"}}>
      <div style={{background:`${col}22`,borderBottom:`1px solid ${col}44`,padding:"5px 10px",display:"flex",alignItems:"center",gap:"8px"}}>
        <span style={{background:col,color:"#fff",fontWeight:"bold",fontSize:"11px",
          width:"20px",height:"20px",borderRadius:"4px",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,
        }}>{grupo}</span>
        <span style={{fontSize:"10px",color:"#5a8aaa",fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"1px"}}>TABLA DE POSICIONES</span>
      </div>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:"11px"}}>
        <thead>
          <tr style={{color:"#3a6a80",fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"0.5px"}}>
            {["#","Equipo","PJ","G","E","P","GF","GC","DG","PTS"].map((h,i)=>(
              <th key={h} style={{padding:"4px"+(i===0?" 8px":" 4px"),textAlign:i<=1?"left":"center",fontWeight:"normal",color:h==="PTS"?NEON.orange:undefined}}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tabla.map((r,i)=>(
            <tr key={r.eq} style={{background:i===0?"rgba(58,182,245,0.08)":i===1?"rgba(58,182,245,0.04)":"transparent",borderTop:"1px solid #0a1828"}}>
              <td style={{padding:"5px 8px",color:i<2?NEON.blue:"#3a5a70",fontWeight:"bold"}}>{i+1}</td>
              <td style={{padding:"5px 4px",color:r.eq==="Argentina"?"#74ACDF":i<2?"#e0eaf0":"#7a9aaa",fontWeight:r.eq==="Argentina"?"bold":"normal"}}>{r.eq}</td>
              <td style={{padding:"5px 4px",textAlign:"center",color:"#5a8aaa"}}>{r.pj}</td>
              <td style={{padding:"5px 4px",textAlign:"center",color:"#5aaa5a"}}>{r.pg}</td>
              <td style={{padding:"5px 4px",textAlign:"center",color:"#8a8a5a"}}>{r.pe}</td>
              <td style={{padding:"5px 4px",textAlign:"center",color:"#aa5a5a"}}>{r.pp}</td>
              <td style={{padding:"5px 4px",textAlign:"center",color:"#5a8aaa"}}>{r.gf}</td>
              <td style={{padding:"5px 4px",textAlign:"center",color:"#5a8aaa"}}>{r.gc}</td>
              <td style={{padding:"5px 4px",textAlign:"center",color:r.dg>0?"#5aaa5a":r.dg<0?"#aa5a5a":"#5a8aaa"}}>{r.dg>0?"+"+r.dg:r.dg}</td>
              <td style={{padding:"5px 8px",textAlign:"center",fontWeight:"bold",color:NEON.orange,fontSize:"13px"}}>{r.pts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ElimCard({ p, loc, vis, resLoc, resVis, onChangeLoc, onChangeVis, highlight }) {
  const jugado = resLoc !== "" && resVis !== "";
  const gl = jugado ? parseInt(resLoc) : null;
  const gv = jugado ? parseInt(resVis) : null;
  const ganLoc = jugado && gl > gv;
  const ganVis = jugado && gv > gl;
  return (
    <div style={{
      background:highlight?"linear-gradient(135deg,#1a1000,#2a1800)":NEON.card,
      border:`1px solid ${highlight?"#f5a02044":NEON.border}`,
      borderLeft:`3px solid ${highlight?NEON.orange:NEON.blue}`,
      borderRadius:"7px",marginBottom:"6px",padding:"8px 12px",
    }}>
      <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"4px"}}>
        <span style={{fontSize:"9px",color:"#4a6a80",fontFamily:"monospace"}}>{p.fecha}</span>
        <span style={{background:"#0a1828",border:"1px solid #1a3a50",borderRadius:"3px",
          color:highlight?NEON.orange:NEON.blue,fontSize:"11px",fontWeight:"bold",
          fontFamily:"'Courier New',monospace",padding:"1px 7px",
        }}>{p.hora}</span>
        {highlight && <span style={{fontSize:"10px",color:NEON.orange,fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"1px"}}>FINAL 🏆</span>}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
        <span style={{flex:"1",textAlign:"right",fontSize:"13px",fontWeight:ganLoc?"bold":"normal",
          color:loc==="?"?"#2a4a60":ganLoc?"#fff":jugado?"#6a8a9a":"#c8d8e0",
          fontFamily:"'Georgia',serif",fontStyle:loc==="?"?"italic":"normal",
        }}>{loc||"?"}</span>
        <div style={{display:"flex",alignItems:"center",gap:"4px",flexShrink:0}}>
          <ScoreInput value={resLoc} onChange={onChangeLoc} disabled={loc==="?"||vis==="?"} />
          <span style={{color:"#2a4a60",fontWeight:"bold",fontSize:"12px"}}>–</span>
          <ScoreInput value={resVis} onChange={onChangeVis} disabled={loc==="?"||vis==="?"} />
        </div>
        <span style={{flex:"1",textAlign:"left",fontSize:"13px",fontWeight:ganVis?"bold":"normal",
          color:vis==="?"?"#2a4a60":ganVis?"#fff":jugado?"#6a8a9a":"#c8d8e0",
          fontFamily:"'Georgia',serif",fontStyle:vis==="?"?"italic":"normal",
        }}>{vis||"?"}</span>
      </div>
      <div style={{textAlign:"center",fontSize:"9px",color:"#3a5a70",marginTop:"3px"}}>
        🏟 {p.est} · {p.ciu}
      </div>
    </div>
  );
}

// ─── COMPONENTE PRINCIPAL ─────────────────────────────────────────────────────

// Todos los días únicos
const TODOS_DIAS = [...new Set([
  ...PARTIDOS_GRUPOS.map(p=>p.fecha),
  ...DIECISEISAVOS.map(p=>p.fecha),
  ...OCTAVOS.map(p=>p.fecha),
  ...CUARTOS.map(p=>p.fecha),
  ...SEMIS.map(p=>p.fecha),
  TERCERO.fecha, FINAL.fecha,
])];

export default function Mundial2026() {
  const [tab, setTab]             = useState("grupos");
  const [grupoSel, setGrupoSel]   = useState("A");
  const [soloArg, setSoloArg]     = useState(false);
  const [diaIdx, setDiaIdx]       = useState(0);
  const [resultados, setResultados]       = useState({});
  const [elimResultados, setElimResultados] = useState({});

  const setRes     = (pid,c,v) => setResultados(r=>({...r,[pid]:{...r[pid],[c]:v}}));
  const setElimRes = (pid,c,v) => setElimResultados(r=>({...r,[pid]:{...r[pid],[c]:v}}));
  const getRes     = pid => resultados[pid]     || {gl:"",gv:""};
  const getElimRes = pid => elimResultados[pid] || {gl:"",gv:""};

  const tablas = useMemo(()=>{
    const t={};
    Object.keys(GRUPOS_META).forEach(g=>{t[g]=calcTabla(g,resultados);});
    return t;
  },[resultados]);

  function resolve(clave) {
    if (clave.startsWith("w")) {
      const pid = parseInt(clave.slice(1));
      const re = elimResultados[pid];
      if (re && re.gl!=="" && re.gv!=="") {
        const gl=parseInt(re.gl),gv=parseInt(re.gv);
        if (gl>gv) return re.loc; if (gl<gv) return re.vis; return (re.loc||"?")+"(pen.)";
      }
      const rg = resultados[pid];
      if (rg && rg.gl!=="" && rg.gv!=="") {
        const gl=parseInt(rg.gl),gv=parseInt(rg.gv);
        if (gl>gv) return rg.loc||"?"; if (gl<gv) return rg.vis||"?"; return "?";
      }
      return "?";
    }
    const pos=parseInt(clave[0])-1, grp=clave[1];
    if (grp && tablas[grp]) return tablas[grp][pos]?.eq||"?";
    return "?";
  }

  function getLocVis(p) {
    if (!p.claves) return [p.loc||"?",p.vis||"?"];
    return [resolve(p.claves[0]),resolve(p.claves[1])];
  }

  // ── Partidos del día seleccionado (todos los grupos + fases) ──
  const diaActual = TODOS_DIAS[diaIdx];
  const partidosDia = useMemo(()=>{
    const pg = PARTIDOS_GRUPOS.filter(p=>p.fecha===diaActual);
    const pe = [...DIECISEISAVOS,...OCTAVOS,...CUARTOS,...SEMIS].filter(p=>p.fecha===diaActual);
    const pf = [TERCERO,FINAL].filter(p=>p.fecha===diaActual);
    return [...pg,...pe,...pf];
  },[diaActual]);

  const partidosDiaFiltrados = soloArg
    ? partidosDia.filter(p=>p.arg || p.loc==="Argentina" || p.vis==="Argentina")
    : partidosDia;

  // ── Partidos del grupo seleccionado (tab Grupos) ──
  const grupoPartidos = useMemo(()=>{
    let ps = PARTIDOS_GRUPOS.filter(p=>p.g===grupoSel);
    if (soloArg) ps = ps.filter(p=>p.arg);
    return ps;
  },[grupoSel,soloArg]);

  const TABS = [
    {id:"grupos",  label:"⚽ Grupos"},
    {id:"dia",     label:"📅 Por Día"},
    {id:"tabla",   label:"📊 Tablas"},
    {id:"16avos",  label:"16avos"},
    {id:"octavos", label:"Octavos"},
    {id:"cuartos", label:"Cuartos"},
    {id:"semis",   label:"Semis"},
    {id:"final",   label:"🏆 Final"},
  ];

  return (
    <div style={{minHeight:"100vh",background:NEON.dark,fontFamily:"'Georgia','Times New Roman',serif",color:"#e8e0d0"}}>

      {/* ── HEADER ── */}
      <div style={{background:"linear-gradient(160deg,#06101e,#0d1e36,#06101e)",
        borderBottom:`3px solid ${NEON.blue}`,padding:"20px 16px 16px",textAlign:"center",position:"relative",overflow:"hidden",
      }}>
        <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(90deg,transparent,${NEON.blue},#fff,${NEON.orange},transparent)`}}/>
        <div style={{position:"absolute",top:"-40px",left:"50%",transform:"translateX(-50%)",width:"500px",height:"160px",
          background:"radial-gradient(ellipse,rgba(58,182,245,0.1) 0%,transparent 70%)",pointerEvents:"none"}}/>
        <div style={{marginBottom:"12px",display:"flex",justifyContent:"center"}}><LogoRVS/></div>
        <div style={{fontSize:"9px",letterSpacing:"5px",color:NEON.blue,fontFamily:"'Arial Narrow','Arial',sans-serif",fontWeight:"bold",marginBottom:"4px"}}>FIFA · EEUU · CANADÁ · MÉXICO</div>
        <h1 style={{fontSize:"clamp(28px,7vw,54px)",fontWeight:"900",margin:"0 0 2px",letterSpacing:"-1px",lineHeight:"1",
          background:`linear-gradient(135deg,#fff 20%,${NEON.orange} 60%,${NEON.blue} 100%)`,
          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",
        }}>MUNDIAL 2026</h1>
        <div style={{fontSize:"clamp(9px,2vw,13px)",color:NEON.blue,letterSpacing:"5px",fontFamily:"'Arial Narrow','Arial',sans-serif",fontWeight:"300",textTransform:"uppercase",opacity:0.7,marginBottom:"10px"}}>Copa del Mundo FIFA</div>
        <div style={{display:"flex",justifyContent:"center",gap:"16px",flexWrap:"wrap",fontSize:"10px",color:"#4a6a80",fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"0.5px"}}>
          <span>⚽ 104 partidos</span><span>🏟 16 sedes</span><span>🌍 48 selecciones</span><span>📅 11 Jun – 19 Jul 2026</span>
        </div>
        <div style={{position:"absolute",bottom:0,left:0,right:0,height:"1px",background:`linear-gradient(90deg,transparent,${NEON.blue},transparent)`}}/>
      </div>

      {/* ── TABS ── */}
      <div style={{background:"#080e1a",borderBottom:"1px solid #0d2035",padding:"10px 12px 8px",position:"sticky",top:0,zIndex:100}}>
        <div style={{display:"flex",gap:"5px",flexWrap:"wrap",justifyContent:"center",marginBottom:"8px"}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{
              background:tab===t.id?NEON.blue:"#0d1e36",
              border:tab===t.id?`2px solid ${NEON.blue}`:"1px solid #0d2a42",
              borderRadius:"5px",padding:"5px 11px",
              color:tab===t.id?"#000":"#4a6a80",
              fontSize:"11px",fontWeight:tab===t.id?"bold":"normal",
              fontFamily:"'Arial Narrow','Arial',sans-serif",cursor:"pointer",letterSpacing:"0.5px",transition:"all 0.15s",
            }}>{t.label}</button>
          ))}
        </div>
        {/* Botón Argentina global */}
        <div style={{display:"flex",justifyContent:"center"}}>
          <button onClick={()=>setSoloArg(a=>!a)} style={{
            background:soloArg?"linear-gradient(135deg,#74ACDF44,#F6B40E22)":"transparent",
            border:soloArg?`2px solid #74ACDF`:"1px solid #1a3a50",
            borderRadius:"20px",padding:"4px 16px",
            color:soloArg?"#74ACDF":"#3a5a70",
            fontSize:"11px",fontWeight:soloArg?"bold":"normal",
            fontFamily:"'Arial Narrow','Arial',sans-serif",cursor:"pointer",
            letterSpacing:"1px",transition:"all 0.2s",
            display:"flex",alignItems:"center",gap:"6px",
          }}>
            <span>🇦🇷</span>
            <span>{soloArg?"Mostrando solo Argentina":"Filtrar: solo Argentina"}</span>
          </button>
        </div>
      </div>

      <div style={{padding:"12px",maxWidth:"820px",margin:"0 auto"}}>

        {/* ── TAB GRUPOS ── */}
        {tab==="grupos" && (
          <div>
            <div style={{marginBottom:"12px",display:"flex",gap:"5px",flexWrap:"wrap",justifyContent:"center"}}>
              {Object.keys(GRUPOS_META).map(g=>(
                <button key={g} onClick={()=>setGrupoSel(g)} style={{
                  background:grupoSel===g?GRUPOS_META[g].color:"#0d1e36",
                  border:grupoSel===g?`2px solid ${GRUPOS_META[g].color}`:"1px solid #0d2a42",
                  borderRadius:"4px",padding:"4px 10px",color:"#fff",fontSize:"11px",fontWeight:"bold",
                  fontFamily:"'Arial Narrow','Arial',sans-serif",cursor:"pointer",transition:"all 0.15s",
                }}>Grupo {g}</button>
              ))}
            </div>
            <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"10px",
              borderLeft:`3px solid ${GRUPOS_META[grupoSel].color}`,paddingLeft:"10px",
            }}>
              <span style={{background:GRUPOS_META[grupoSel].color,color:"#fff",fontWeight:"bold",fontSize:"13px",
                width:"24px",height:"24px",borderRadius:"5px",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,
              }}>{grupoSel}</span>
              <span style={{color:"#5a8aaa",fontSize:"11px",fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"1px"}}>
                {GRUPOS_META[grupoSel].equipos.join(" · ")}
              </span>
            </div>
            <div style={{fontSize:"9px",color:"#3a5a70",marginBottom:"8px",fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"1px"}}>
              ✏️ Ingresá los resultados para actualizar las tablas y la fase eliminatoria
            </div>
            {grupoPartidos.length === 0
              ? <div style={{textAlign:"center",padding:"30px",color:"#3a5a70",fontSize:"13px"}}>No hay partidos de Argentina en este grupo</div>
              : grupoPartidos.map(p=>{
                  const r=getRes(p.id);
                  return <PartidoCard key={p.id} p={p}
                    resLoc={r.gl||""} resVis={r.gv||""}
                    onChangeLoc={v=>setRes(p.id,"gl",v)}
                    onChangeVis={v=>setRes(p.id,"gv",v)}
                    colorAccent={GRUPOS_META[grupoSel].color}
                    argFlag={!!p.arg}
                  />;
                })
            }
          </div>
        )}

        {/* ── TAB POR DÍA ── */}
        {tab==="dia" && (
          <div>
            {/* Selector de día */}
            <div style={{marginBottom:"14px"}}>
              <div style={{fontSize:"9px",color:"#3a5a70",letterSpacing:"1px",fontFamily:"'Arial Narrow','Arial',sans-serif",marginBottom:"8px",textAlign:"center"}}>
                SELECCIONÁ UN DÍA · {TODOS_DIAS.length} jornadas en total
              </div>
              {/* Flechas + día actual */}
              <div style={{display:"flex",alignItems:"center",gap:"10px",justifyContent:"center",marginBottom:"10px"}}>
                <button onClick={()=>setDiaIdx(i=>Math.max(0,i-1))}
                  disabled={diaIdx===0}
                  style={{background:"#0d1e36",border:"1px solid #0d2a42",borderRadius:"6px",
                    color:diaIdx===0?"#1a3a50":NEON.blue,fontSize:"18px",width:"36px",height:"36px",cursor:diaIdx===0?"default":"pointer",
                  }}>‹</button>
                <div style={{
                  background:"linear-gradient(135deg,#0d1e36,#122840)",
                  border:`2px solid ${NEON.blue}`,borderRadius:"8px",
                  padding:"8px 20px",textAlign:"center",minWidth:"160px",
                  boxShadow:`0 0 12px rgba(58,182,245,0.2)`,
                }}>
                  <div style={{color:NEON.blue,fontSize:"15px",fontWeight:"bold",fontFamily:"'Georgia',serif"}}>{diaActual}</div>
                  <div style={{color:"#3a6a80",fontSize:"9px",fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"1px",marginTop:"2px"}}>
                    {diaIdx+1} de {TODOS_DIAS.length}
                  </div>
                </div>
                <button onClick={()=>setDiaIdx(i=>Math.min(TODOS_DIAS.length-1,i+1))}
                  disabled={diaIdx===TODOS_DIAS.length-1}
                  style={{background:"#0d1e36",border:"1px solid #0d2a42",borderRadius:"6px",
                    color:diaIdx===TODOS_DIAS.length-1?"#1a3a50":NEON.blue,fontSize:"18px",width:"36px",height:"36px",cursor:diaIdx===TODOS_DIAS.length-1?"default":"pointer",
                  }}>›</button>
              </div>
              {/* Grilla de días */}
              <div style={{display:"flex",gap:"4px",flexWrap:"wrap",justifyContent:"center"}}>
                {TODOS_DIAS.map((d,i)=>{
                  const tieneArg = PARTIDOS_GRUPOS.some(p=>p.fecha===d && p.arg);
                  return (
                    <button key={d} onClick={()=>setDiaIdx(i)} style={{
                      background:i===diaIdx?NEON.blue:"#0d1e36",
                      border:i===diaIdx?`2px solid ${NEON.blue}`:tieneArg?"1px solid #74ACDF44":"1px solid #0d2a42",
                      borderRadius:"4px",padding:"3px 7px",
                      color:i===diaIdx?"#000":tieneArg?"#74ACDF":"#4a6a80",
                      fontSize:"9px",fontWeight:i===diaIdx||tieneArg?"bold":"normal",
                      fontFamily:"'Arial Narrow','Arial',sans-serif",cursor:"pointer",transition:"all 0.1s",
                      position:"relative",
                    }}>
                      {d.replace(/(Lun|Mar|Mié|Jue|Vie|Sáb|Dom) /,"")}{tieneArg?" 🇦🇷":""}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Partidos del día */}
            <div style={{borderTop:"1px solid #0d2035",paddingTop:"12px"}}>
              {partidosDiaFiltrados.length === 0
                ? <div style={{textAlign:"center",padding:"40px 20px",color:"#3a5a70",fontSize:"13px"}}>
                    {soloArg?"No hay partidos de Argentina este día":"No hay partidos este día"}
                  </div>
                : <>
                    <div style={{fontSize:"9px",color:"#3a5a70",marginBottom:"8px",fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"1px"}}>
                      {partidosDiaFiltrados.length} partido{partidosDiaFiltrados.length!==1?"s":""} · {diaActual}
                    </div>
                    {partidosDiaFiltrados.map(p=>{
                      // Partido de grupos
                      if (p.g) {
                        const r=getRes(p.id);
                        return <PartidoCard key={p.id} p={p}
                          resLoc={r.gl||""} resVis={r.gv||""}
                          onChangeLoc={v=>setRes(p.id,"gl",v)}
                          onChangeVis={v=>setRes(p.id,"gv",v)}
                          colorAccent={GRUPOS_META[p.g].color}
                          argFlag={!!p.arg}
                          showGrupo
                        />;
                      }
                      // Partido eliminatorio
                      const [loc,vis] = getLocVis(p);
                      const r = getElimRes(p.id);
                      const isFinal = p.id===105;
                      return <ElimCard key={p.id} p={p} loc={loc} vis={vis}
                        resLoc={r.gl||""} resVis={r.gv||""}
                        onChangeLoc={v=>setElimRes(p.id,"gl",v)}
                        onChangeVis={v=>setElimRes(p.id,"gv",v)}
                        highlight={isFinal}
                      />;
                    })}
                  </>
              }
            </div>
          </div>
        )}

        {/* ── TAB TABLAS ── */}
        {tab==="tabla" && (
          <div>
            <div style={{fontSize:"10px",color:"#3a5a70",marginBottom:"12px",textAlign:"center",fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"1px"}}>
              Se actualizan automáticamente con los resultados cargados
            </div>
            {Object.keys(GRUPOS_META).map(g=>(
              <TablaGrupo key={g} grupo={g} tabla={tablas[g]}/>
            ))}
          </div>
        )}

        {/* ── FASES ELIMINATORIAS ── */}
        {["16avos","octavos","cuartos","semis","final"].includes(tab) && (()=>{
          let partidos=[],titulo="",icono="";
          if (tab==="16avos")  {partidos=DIECISEISAVOS; titulo="Dieciseisavos de Final"; icono="⚔️";}
          if (tab==="octavos") {partidos=OCTAVOS;       titulo="Octavos de Final";       icono="🔥";}
          if (tab==="cuartos") {partidos=CUARTOS;       titulo="Cuartos de Final";       icono="💥";}
          if (tab==="semis")   {partidos=SEMIS;         titulo="Semifinales";            icono="⭐";}
          if (tab==="final") {
            const [l3,v3]=getLocVis(TERCERO), [lf,vf]=getLocVis(FINAL);
            const r3=getElimRes(TERCERO.id), rf=getElimRes(FINAL.id);
            return (
              <div>
                <div style={{textAlign:"center",marginBottom:"14px"}}>
                  <div style={{fontSize:"10px",letterSpacing:"4px",color:NEON.orange,fontFamily:"'Arial Narrow','Arial',sans-serif",marginBottom:"4px"}}>🏆 GRAN FINAL 🏆</div>
                  <div style={{fontSize:"18px",color:"#fff",fontWeight:"bold"}}>¿Quién levantará la Copa?</div>
                </div>
                <div style={{marginBottom:"8px"}}>
                  <div style={{fontSize:"10px",color:"#4a6a80",fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"1px",marginBottom:"6px"}}>TERCER PUESTO</div>
                  <ElimCard p={TERCERO} loc={l3} vis={v3} resLoc={r3.gl||""} resVis={r3.gv||""}
                    onChangeLoc={v=>setElimRes(TERCERO.id,"gl",v)} onChangeVis={v=>setElimRes(TERCERO.id,"gv",v)} highlight={false}/>
                </div>
                <div>
                  <div style={{fontSize:"10px",color:NEON.orange,fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"1px",marginBottom:"6px"}}>🏆 FINAL DEL MUNDIAL</div>
                  <ElimCard p={FINAL} loc={lf} vis={vf} resLoc={rf.gl||""} resVis={rf.gv||""}
                    onChangeLoc={v=>setElimRes(FINAL.id,"gl",v)} onChangeVis={v=>setElimRes(FINAL.id,"gv",v)} highlight={true}/>
                </div>
                {rf.gl!==""&&rf.gv!==""&&(()=>{
                  const gl=parseInt(rf.gl),gv=parseInt(rf.gv);
                  const camp=gl>gv?lf:gv>gl?vf:null;
                  if(!camp||camp==="?") return null;
                  return (
                    <div style={{textAlign:"center",padding:"20px",marginTop:"12px",
                      background:"linear-gradient(135deg,#1a1000,#2a2000,#1a1000)",
                      border:"2px solid #ffd700",borderRadius:"12px",boxShadow:"0 0 30px rgba(255,215,0,0.3)",
                    }}>
                      <div style={{fontSize:"32px",marginBottom:"6px"}}>🏆</div>
                      <div style={{fontSize:"12px",letterSpacing:"4px",color:NEON.orange,fontFamily:"'Arial Narrow','Arial',sans-serif",marginBottom:"4px"}}>CAMPEÓN DEL MUNDO 2026</div>
                      <div style={{fontSize:"28px",fontWeight:"900",color:"#ffd700",fontFamily:"'Georgia',serif",textShadow:"0 0 20px rgba(255,215,0,0.6)"}}>{camp}</div>
                    </div>
                  );
                })()}
              </div>
            );
          }
          return (
            <div>
              <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"12px",paddingLeft:"4px"}}>
                <span style={{fontSize:"16px"}}>{icono}</span>
                <span style={{fontSize:"14px",fontWeight:"bold",color:"#fff",fontFamily:"'Georgia',serif"}}>{titulo}</span>
              </div>
              <div style={{fontSize:"9px",color:"#3a5a70",marginBottom:"10px",fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"1px"}}>
                Los equipos se completan automáticamente según los resultados de la fase anterior.
              </div>
              {partidos.map(p=>{
                const [loc,vis]=getLocVis(p), r=getElimRes(p.id);
                return <ElimCard key={p.id} p={p} loc={loc} vis={vis}
                  resLoc={r.gl||""} resVis={r.gv||""}
                  onChangeLoc={v=>setElimRes(p.id,"gl",v)}
                  onChangeVis={v=>setElimRes(p.id,"gv",v)}
                  highlight={false}/>;
              })}
            </div>
          );
        })()}

      </div>

      {/* ── FOOTER ── */}
      <div style={{borderTop:"1px solid #0a1828",padding:"16px",textAlign:"center",background:"linear-gradient(0deg,#040d18,transparent)"}}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:"8px"}}><LogoRVS small/></div>
        <div style={{color:"#1a3a50",fontSize:"9px",fontFamily:"'Arial Narrow','Arial',sans-serif",letterSpacing:"1px"}}>
          ⚽ COPA MUNDIAL FIFA 2026 · Horarios en hora Argentina (UTC-3) · Fuente: FIFA / ESPN
        </div>
      </div>
    </div>
  );
}
