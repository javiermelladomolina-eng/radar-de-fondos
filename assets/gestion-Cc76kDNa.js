import{p as Z}from"./tema-DzFK5VS-.js";import{f as ne,e as g,i as se,c as re}from"./datos-PpBQ1M2R.js";import{k as K,l as ce,t as le,m as k,j as Q,n as C,o as de,r as G,p as ue,q as W,c as me,e as pe,s as fe,b as be,u as ve}from"./local-Dqkdn4BT.js";import{c as ge,p as he,a as ye,e as $e}from"./ui-BM5mPhxd.js";import{a as Se,b as je}from"./borrador-BfKpIJoX.js";import{b as x,i as X}from"./cabecera-uBn_TwrW.js";import"./simbolo-B9RpmjhV.js";import"./inteligencia-DFuiYlBP.js";ge("gestion");he(b=>{location.href=b.tipo==="municipio"?`./gestion.html?m=${encodeURIComponent(b.id)}`:`./diputacion.html?c=${encodeURIComponent(b.id)}`});const f=document.querySelector("#gestion"),w=document.createElement("p");w.setAttribute("role","status");f.before(w);const S=(b,q,M)=>`<option value="${g(b)}"${b===M?" selected":""}>${g(q)}</option>`,j=(b,q)=>String(b.get(q)??"").trim(),qe=new Intl.DateTimeFormat("es-ES",{dateStyle:"short",timeStyle:"short"});async function Y(){ye(f,"Cargando municipios y convocatorias…");try{let b=function(){try{return K()}catch{return w.textContent="No se pudo leer la gestión guardada en este navegador.",null}},q=function(e,r){try{const t=K();return e(t),ce(t),w.textContent=r,t}catch(t){return w.textContent=t instanceof Error&&t.message==="Cambio de estado no permitido."?t.message:"No se pudo guardar el cambio en este navegador.",null}},M=function(e){const r=le[e.estado],t=e.limite.length===7?e.limite:"",s=t&&new Intl.DateTimeFormat("es",{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(t)),p=s?`Fecha límite orientativa · ${s}`:e.limite?`Vence el ${ne(e.limite)}`:"Sin fecha límite";return`<details class="rf-tarjeta gestion-ficha">
        <summary><strong>${g(e.titulo)}</strong>${e.edicionEstimada?` · Edición estimada ${e.edicionEstimada}`:""}
          · ${k[e.estado]} · ${p}</summary>
        <p><a href="${Q(e.municipio,e.convocatoria)}">Ver dictamen BDNS ${e.convocatoria}</a></p>
        <form data-oportunidad="${C(e)}" class="gestion-formulario">
          <label>Responsable <input name="responsable" value="${g(e.responsable)}"></label>
          ${e.edicionEstimada&&(!e.limite||t)?`<label>Mes orientativo <input name="mes" type="month" value="${t}"></label>`:""}
          <label>Fecha límite ${e.edicionEstimada?"confirmada":""} <input name="limite" type="date" value="${t?"":e.limite}"></label>
          <label>Notas <textarea name="notas" rows="3">${g(e.notas)}</textarea></label>
          <fieldset><legend>Tareas</legend>
            ${e.tareas.map((l,o)=>`<label><input name="tarea-${o}" type="checkbox"${l.hecha?" checked":""}> ${g(l.texto)}</label>`).join("")}
            <label>Nueva tarea <input name="tarea"></label>
          </fieldset>
          ${r.length?`<label>Siguiente estado <select name="estado">${S(e.estado,"Mantener estado")}
            ${r.map(l=>S(l,k[l])).join("")}</select></label>`:""}
          <button class="${x}">Guardar cambios</button>
        </form>
        <details><summary>Registro de cambios</summary><ol>${[...e.registro].reverse().map(l=>`<li>${qe.format(new Date(l.fecha))} · ${g(l.accion)}</li>`).join("")}</ol></details>
      </details>`},F=function(e,r){const t=E.value,s=e.oportunidades.filter(o=>o.municipio===t).sort((o,a)=>(o.limite||"9999").localeCompare(a.limite||"9999")||o.titulo.localeCompare(a.titulo,"es"));$.innerHTML=`<form id="alta-gestion" class="gestion-herramientas">
        <label>Convocatoria <select name="convocatoria" required>${S("","Selecciona una convocatoria")}${V}</select></label>
        <button class="${x}">Añadir a mis oportunidades</button>
      </form>
      <label>Vista de oportunidades <select id="vista-gestion">
        ${S("tablero","Tablero por estado",A)}${S("lista","Lista por vencimiento",A)}
      </select></label>
      ${s.length?A==="lista"?s.map(M).join(""):`<div class="gestion-tablero">${Object.entries(k).map(([o,a])=>{const d=s.filter(i=>i.estado===o);return`<section><h2 class="rf-h2">${a} (${d.length})</h2>
              ${d.map(M).join("")}</section>`}).join("")}</div>`:"<p>Este municipio todavía no tiene oportunidades guardadas.</p>"}`;const p=$.querySelector("#vista-gestion");p.onchange=()=>{A=p.value,F(b()??e),$.querySelector("#vista-gestion").focus()};const l=$.querySelector("#alta-gestion");l.onsubmit=o=>{o.preventDefault();const a=P.find(i=>i.numero===j(new FormData(l),"convocatoria"));if(!a)return;const d=q(i=>{var n;const h=de(t,a.numero,a.nombre,((n=a.fecha_fin)==null?void 0:n.slice(0,10))??"");i.oportunidades.some(u=>C(u)===C(h))||i.oportunidades.push(h)},"Convocatoria guardada en Mis oportunidades.");d&&F(d,C({municipio:t,convocatoria:a.numero}))};for(const o of $.querySelectorAll("[data-oportunidad]")){const a=o.dataset.oportunidad;if(a===r){const d=o.closest("details");d.open=!0,d.querySelector("summary").focus()}o.onsubmit=d=>{d.preventDefault();const i=new FormData(o),h=s.find(u=>C(u)===a);i.set("limite",j(i,"limite")||j(i,"mes"));const n=q(u=>{const v=u.oportunidades.findIndex(m=>C(m)===a);let c=u.oportunidades[v];if(!c)throw new Error;if(c.estado!==h.estado)throw new Error("Cambio de estado no permitido.");const O=["responsable","limite","notas"].filter(m=>j(i,m)!==h[m]);if(O.length){const m={responsable:"Responsable",limite:"Fecha límite",notas:"Notas"};c=G({...c,...Object.fromEntries(O.map(y=>[y,j(i,y)]))},`Campos actualizados: ${O.map(y=>m[y]).join(", ")}`)}const T=h.tareas.flatMap((m,y)=>m.hecha===i.has(`tarea-${y}`)?[]:[y]);T.length&&(c=G({...c,tareas:c.tareas.map((m,y)=>T.includes(y)?{...m,hecha:i.has(`tarea-${y}`)}:m)},"Tareas actualizadas"));const L=j(i,"tarea");L&&(c=G({...c,tareas:[...c.tareas,{texto:L,hecha:!1}]},"Tarea añadida"));const D=j(i,"estado");D&&D!==c.estado&&(c=ue(c,D)),u.oportunidades[v]=c},"Cambios guardados.");n&&F(n,a)}}},U=function(e){return`<details class="rf-tarjeta gestion-ficha"${e?"":" open"}>
        <summary>${g((e==null?void 0:e.nombre)??"Nuevo proyecto")}</summary>
        <form class="gestion-formulario" data-proyecto="${g((e==null?void 0:e.id)??"")}">
          ${Object.entries(W).map(([r,t])=>{const s=g((e==null?void 0:e[r])??"");return`<label>${t} ${r==="nombre"?`<input name="${r}" value="${s}" required>`:`<textarea name="${r}" rows="2">${s}</textarea>`}</label>`}).join("")}
          <button class="${x}">Guardar proyecto</button>
        </form>
        ${e?`<div data-coincidencias></div>
          <div class="gestion-formulario">
            <label>Convocatoria para la memoria <select data-ayuda>${S("","Sin convocatoria seleccionada")}${V}</select></label>
            <button class="${x}" data-borrador>Generar borrador de memoria</button>
            <p data-estado-borrador role="status"></p>
          </div>`:""}
      </details>`},I=function(e=b()){if(!e||!E.value){$.innerHTML=N.innerHTML=e?`
          <div class="rf-tarjeta app-vacio">
            ${X("map-pin")}
            <h2 class="rf-h2">Selecciona un municipio</h2>
            <p>Elige un municipio para consultar sus oportunidades y proyectos.</p>
          </div>`:"",Z(f);return}$.hidden?J(e):F(e)},H=function(e){_.setAttribute("aria-pressed",String(!e)),B.setAttribute("aria-pressed",String(e)),$.hidden=e,N.hidden=!e,I()};const[ee,oe,ae]=await Promise.all([se(),re(),me()]),te=[...ee.municipios].sort((e,r)=>e.municipio.localeCompare(r.municipio,"es")),P=oe.convocatorias.map(e=>({...e,nombre:e.titulo_corto||e.titulo})),V=P.map(e=>S(e.numero,`${e.numero} · ${e.nombre}`)).join(""),ie=new URLSearchParams(location.search).get("m")??"";f.innerHTML=`<div class="gestion-herramientas">
      <label>Municipio <select id="municipio">${S("","Selecciona un municipio")}${te.map(e=>S(e.codigo_ine,e.municipio,ie)).join("")}</select></label>
      <button class="${x}" id="exportar">Exportar JSON</button>
      <input id="importar" class="rf-sr-only" type="file" accept=".json,application/json">
      <label for="importar" class="${x} gestion-importar">${X("upload")}Importar JSON</label>
    </div>
    <nav aria-label="Secciones de gestión" class="gestion-herramientas">
      <button class="${x}" id="ver-oportunidades" aria-pressed="true" aria-controls="oportunidades-gestion">Oportunidades</button>
      <button class="${x}" id="ver-proyectos" aria-pressed="false" aria-controls="proyectos-gestion">Proyectos</button>
    </nav>
    <section id="oportunidades-gestion" aria-labelledby="ver-oportunidades"></section>
    <section id="proyectos-gestion" aria-labelledby="ver-proyectos" hidden></section>`,Z(f);const E=f.querySelector("#municipio"),$=f.querySelector("#oportunidades-gestion"),N=f.querySelector("#proyectos-gestion");let A="tablero",z=0;async function J(e,r){const t=++z,s=E.value,p=e.proyectos.filter(o=>o.municipio===s);N.innerHTML=p.map(U).join("")+U();for(const o of N.querySelectorAll("[data-proyecto]")){const a=o.dataset.proyecto,d=o.closest("details");a===r&&(d.open=!0,d.querySelector("summary").focus()),o.onsubmit=u=>{u.preventDefault();const v=new FormData(o);if(!j(v,"nombre")){w.textContent="Escribe la denominación del proyecto.",o.querySelector("input").focus();return}const c=a||crypto.randomUUID(),O=q(T=>{const L={id:c,municipio:s,...Object.fromEntries(Object.keys(W).map(m=>[m,j(v,m)]))},D=T.proyectos.findIndex(m=>m.id===c);D===-1?T.proyectos.push(L):T.proyectos[D]=L},"Proyecto guardado.");O&&J(O,c)};const i=p.find(u=>u.id===a);if(!i)continue;const h=d.querySelector("[data-ayuda]"),n=()=>Se(d,s,h.value||void 0,i);h.onchange=n,n()}if(!p.length)return;const l=await pe(s).catch(()=>null);if(!(t!==z||E.value!==s))for(const[o,a]of p.entries()){const d=N.querySelectorAll("[data-coincidencias]")[o],i=fe(a,P.map(n=>{var u;return{id:n.numero,titulo:n.titulo,finalidad:n.finalidad??"",actuaciones:n.requisitos.filter(v=>v.tipo==="actuaciones"&&!v.sustituido).map(v=>[typeof v.valor=="string"?v.valor:"",v.cita??""].join(" ")).join(" "),veredicto:(u=l==null?void 0:l[n.numero])==null?void 0:u.v}})),h={titulo:"Título",finalidad:"Finalidad",actuaciones:"Actuaciones"};d.innerHTML=`<h2 class="rf-h2">Coincidencias con convocatorias</h2>
          <p>La coincidencia de palabras orienta la búsqueda. Consulta el dictamen y las bases antes de decidir.</p>
          ${i.length?`<ul>${i.map(n=>`<li>
            <strong>${g(n.titulo)}</strong> · ${n.veredicto?`${be(n.veredicto,ae.veredictos[n.veredicto])} <a href="${Q(s,n.id)}">Ver dictamen</a>`:"Elegibilidad municipal sin datos"}
            <p>${n.coincidencias.map(u=>`${h[u.campo]} · ${g(u.palabras.join(", "))}`).join(" · ")}</p>
            </li>`).join("")}</ul>`:"<p>No hay palabras clave en común con el catálogo.</p>"}`}}const _=f.querySelector("#ver-oportunidades"),B=f.querySelector("#ver-proyectos");_.onclick=()=>{$.hidden&&H(!1)},B.onclick=()=>{N.hidden&&H(!0)},E.onchange=()=>{w.textContent="";const e=new URL(location.href);E.value?e.searchParams.set("m",E.value):e.searchParams.delete("m"),history.replaceState(null,"",e),I()},f.querySelector("#exportar").onclick=()=>{const e=b();e&&je(JSON.stringify(e,null,2),"application/json","radar-gestion.json")};const R=f.querySelector("#importar");R.onchange=async()=>{var r;const e=(r=R.files)==null?void 0:r[0];if(R.value="",!!e)try{const t=ve(await e.text()),s=q(p=>{const l=new Set(p.oportunidades.map(C)),o=new Set(p.proyectos.map(a=>a.id));p.oportunidades.push(...t.oportunidades.filter(a=>!l.has(C(a)))),p.proyectos.push(...t.proyectos.filter(a=>!o.has(a.id)))},"Importación completada. Si un registro ya existía, se conservó la versión del navegador.");s&&I(s)}catch{w.textContent="No se pudo importar el archivo. Selecciona un JSON válido de Radar de Fondos."}},I()}catch{$e(f,"No se pudieron cargar los municipios y las convocatorias.",()=>void Y())}}Y();
