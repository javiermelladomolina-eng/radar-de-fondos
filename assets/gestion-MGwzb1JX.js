import{p as K}from"./tema-DzFK5VS-.js";import{e as v,f as ne,i as se,c as re}from"./datos-PpBQ1M2R.js";import{h as Q,c as ce,e as le,b as de}from"./elegibilidad--eSGp9Gx.js";import{c as ue,p as pe,a as me,e as fe}from"./ui-BPk4FFqJ.js";import{a as be,b as ve}from"./borrador-2lww33CI.js";import{c as W,g as ge,t as he,b as G,n as ye,d as P,r as k,f as $e,h as X,i as Se,l as je}from"./inteligencia-6_izm8nN.js";import{b as q,i as Y}from"./cabecera-uBn_TwrW.js";import"./simbolo-B9RpmjhV.js";ue("gestion");pe(m=>{location.href=m.tipo==="municipio"?`./gestion.html?m=${encodeURIComponent(m.id)}`:`./diputacion.html?c=${encodeURIComponent(m.id)}`});const p=document.querySelector("#gestion"),x=document.createElement("p");x.setAttribute("role","status");p.before(x);const $=(m,S,L)=>`<option value="${v(m)}"${m===L?" selected":""}>${v(S)}</option>`,w=(m,S)=>String(m.get(S)??"").trim(),qe=new Intl.DateTimeFormat("es-ES",{dateStyle:"short",timeStyle:"short"});async function Z(){me(p,"Cargando municipios y convocatorias…");try{let m=function(){try{return W()}catch{return x.textContent="No se pudo leer la gestión guardada en este navegador.",null}},S=function(e,r){try{const o=W();return e(o),ge(o),x.textContent=r,o}catch(o){return x.textContent=o instanceof Error&&o.message==="Cambio de estado no permitido."?o.message:"No se pudo guardar el cambio en este navegador.",null}},L=function(e){const r=he[e.estado];return`<details class="rf-tarjeta gestion-ficha">
        <summary><strong>${v(e.titulo)}</strong> · ${G[e.estado]} ·
          ${e.limite?`Vence el ${ne(e.limite)}`:"Sin fecha límite"}</summary>
        <p><a href="${Q(e.municipio,e.convocatoria)}">Ver dictamen BDNS ${e.convocatoria}</a></p>
        <form data-oportunidad="${e.convocatoria}" class="gestion-formulario">
          <label>Responsable <input name="responsable" value="${v(e.responsable)}"></label>
          <label>Fecha límite <input name="limite" type="date" value="${e.limite}"></label>
          <label>Notas <textarea name="notas" rows="3">${v(e.notas)}</textarea></label>
          <fieldset><legend>Tareas</legend>
            ${e.tareas.map((o,n)=>`<label><input name="tarea-${n}" type="checkbox"${o.hecha?" checked":""}> ${v(o.texto)}</label>`).join("")}
            <label>Nueva tarea <input name="tarea"></label>
          </fieldset>
          ${r.length?`<label>Siguiente estado <select name="estado">${$(e.estado,"Mantener estado")}
            ${r.map(o=>$(o,G[o])).join("")}</select></label>`:""}
          <button class="${q}">Guardar cambios</button>
        </form>
        <details><summary>Registro de cambios</summary><ol>${[...e.registro].reverse().map(o=>`<li>${qe.format(new Date(o.fecha))} · ${v(o.accion)}</li>`).join("")}</ol></details>
      </details>`},M=function(e,r){const o=C.value,n=e.oportunidades.filter(t=>t.municipio===o).sort((t,a)=>(t.limite||"9999").localeCompare(a.limite||"9999")||t.titulo.localeCompare(a.titulo,"es"));y.innerHTML=`<form id="alta-gestion" class="gestion-herramientas">
        <label>Convocatoria <select name="convocatoria" required>${$("","Selecciona una convocatoria")}${V}</select></label>
        <button class="${q}">Añadir a mis oportunidades</button>
      </form>
      <label>Vista de oportunidades <select id="vista-gestion">
        ${$("tablero","Tablero por estado",I)}${$("lista","Lista por vencimiento",I)}
      </select></label>
      ${n.length?I==="lista"?n.map(L).join(""):`<div class="gestion-tablero">${Object.entries(G).map(([t,a])=>{const l=n.filter(s=>s.estado===t);return`<section><h2 class="rf-h2">${a} (${l.length})</h2>
              ${l.map(L).join("")}</section>`}).join("")}</div>`:"<p>Este municipio todavía no tiene oportunidades guardadas.</p>"}`;const f=y.querySelector("#vista-gestion");f.onchange=()=>{I=f.value,M(m()??e),y.querySelector("#vista-gestion").focus()};const j=y.querySelector("#alta-gestion");j.onsubmit=t=>{t.preventDefault();const a=R.find(s=>s.numero===w(new FormData(j),"convocatoria"));if(!a)return;const l=S(s=>{var i;const g=ye(o,a.numero,a.nombre,((i=a.fecha_fin)==null?void 0:i.slice(0,10))??"");s.oportunidades.some(d=>P(d)===P(g))||s.oportunidades.push(g)},"Convocatoria guardada en Mis oportunidades.");l&&M(l,a.numero)};for(const t of y.querySelectorAll("[data-oportunidad]")){const a=t.dataset.oportunidad;if(a===r){const l=t.closest("details");l.open=!0,l.querySelector("summary").focus()}t.onsubmit=l=>{l.preventDefault();const s=new FormData(t),g=n.find(d=>d.convocatoria===a),i=S(d=>{const b=d.oportunidades.findIndex(u=>u.municipio===o&&u.convocatoria===a);let c=d.oportunidades[b];if(!c)throw new Error;if(c.estado!==g.estado)throw new Error("Cambio de estado no permitido.");const N=["responsable","limite","notas"].filter(u=>w(s,u)!==g[u]);if(N.length){const u={responsable:"Responsable",limite:"Fecha límite",notas:"Notas"};c=k({...c,...Object.fromEntries(N.map(h=>[h,w(s,h)]))},`Campos actualizados: ${N.map(h=>u[h]).join(", ")}`)}const O=g.tareas.flatMap((u,h)=>u.hecha===s.has(`tarea-${h}`)?[]:[h]);O.length&&(c=k({...c,tareas:c.tareas.map((u,h)=>O.includes(h)?{...u,hecha:s.has(`tarea-${h}`)}:u)},"Tareas actualizadas"));const D=w(s,"tarea");D&&(c=k({...c,tareas:[...c.tareas,{texto:D,hecha:!1}]},"Tarea añadida"));const T=w(s,"estado");T&&T!==c.estado&&(c=$e(c,T)),d.oportunidades[b]=c},"Cambios guardados.");i&&M(i,a)}}},H=function(e){return`<details class="rf-tarjeta gestion-ficha"${e?"":" open"}>
        <summary>${v((e==null?void 0:e.nombre)??"Nuevo proyecto")}</summary>
        <form class="gestion-formulario" data-proyecto="${v((e==null?void 0:e.id)??"")}">
          ${Object.entries(X).map(([r,o])=>{const n=v((e==null?void 0:e[r])??"");return`<label>${o} ${r==="nombre"?`<input name="${r}" value="${n}" required>`:`<textarea name="${r}" rows="2">${n}</textarea>`}</label>`}).join("")}
          <button class="${q}">Guardar proyecto</button>
        </form>
        ${e?`<div data-coincidencias></div>
          <div class="gestion-formulario">
            <label>Convocatoria para la memoria <select data-ayuda>${$("","Sin convocatoria seleccionada")}${V}</select></label>
            <button class="${q}" data-borrador>Generar borrador de memoria</button>
            <p data-estado-borrador role="status"></p>
          </div>`:""}
      </details>`},A=function(e=m()){if(!e||!C.value){y.innerHTML=E.innerHTML=e?`
          <div class="rf-tarjeta app-vacio">
            ${Y("map-pin")}
            <h2 class="rf-h2">Selecciona un municipio</h2>
            <p>Elige un municipio para consultar sus oportunidades y proyectos.</p>
          </div>`:"",K(p);return}y.hidden?z(e):M(e)},U=function(e){_.setAttribute("aria-pressed",String(!e)),B.setAttribute("aria-pressed",String(e)),y.hidden=e,E.hidden=!e,A()};const[ee,oe,ae]=await Promise.all([se(),re(),ce()]),te=[...ee.municipios].sort((e,r)=>e.municipio.localeCompare(r.municipio,"es")),R=oe.convocatorias.map(e=>({...e,nombre:e.titulo_corto||e.titulo})),V=R.map(e=>$(e.numero,`${e.numero} · ${e.nombre}`)).join(""),ie=new URLSearchParams(location.search).get("m")??"";p.innerHTML=`<div class="gestion-herramientas">
      <label>Municipio <select id="municipio">${$("","Selecciona un municipio")}${te.map(e=>$(e.codigo_ine,e.municipio,ie)).join("")}</select></label>
      <button class="${q}" id="exportar">Exportar JSON</button>
      <input id="importar" class="rf-sr-only" type="file" accept=".json,application/json">
      <label for="importar" class="${q} gestion-importar">${Y("upload")}Importar JSON</label>
    </div>
    <nav aria-label="Secciones de gestión" class="gestion-herramientas">
      <button class="${q}" id="ver-oportunidades" aria-pressed="true" aria-controls="oportunidades-gestion">Oportunidades</button>
      <button class="${q}" id="ver-proyectos" aria-pressed="false" aria-controls="proyectos-gestion">Proyectos</button>
    </nav>
    <section id="oportunidades-gestion" aria-labelledby="ver-oportunidades"></section>
    <section id="proyectos-gestion" aria-labelledby="ver-proyectos" hidden></section>`,K(p);const C=p.querySelector("#municipio"),y=p.querySelector("#oportunidades-gestion"),E=p.querySelector("#proyectos-gestion");let I="tablero",J=0;async function z(e,r){const o=++J,n=C.value,f=e.proyectos.filter(t=>t.municipio===n);E.innerHTML=f.map(H).join("")+H();for(const t of E.querySelectorAll("[data-proyecto]")){const a=t.dataset.proyecto,l=t.closest("details");a===r&&(l.open=!0,l.querySelector("summary").focus()),t.onsubmit=d=>{d.preventDefault();const b=new FormData(t);if(!w(b,"nombre")){x.textContent="Escribe la denominación del proyecto.",t.querySelector("input").focus();return}const c=a||crypto.randomUUID(),N=S(O=>{const D={id:c,municipio:n,...Object.fromEntries(Object.keys(X).map(u=>[u,w(b,u)]))},T=O.proyectos.findIndex(u=>u.id===c);T===-1?O.proyectos.push(D):O.proyectos[T]=D},"Proyecto guardado.");N&&z(N,c)};const s=f.find(d=>d.id===a);if(!s)continue;const g=l.querySelector("[data-ayuda]"),i=()=>be(l,n,g.value||void 0,s);g.onchange=i,i()}if(!f.length)return;const j=await le(n).catch(()=>null);if(!(o!==J||C.value!==n))for(const[t,a]of f.entries()){const l=E.querySelectorAll("[data-coincidencias]")[t],s=Se(a,R.map(i=>{var d;return{id:i.numero,titulo:i.titulo,finalidad:i.finalidad??"",actuaciones:i.requisitos.filter(b=>b.tipo==="actuaciones"&&!b.sustituido).map(b=>[typeof b.valor=="string"?b.valor:"",b.cita??""].join(" ")).join(" "),veredicto:(d=j==null?void 0:j[i.numero])==null?void 0:d.v}})),g={titulo:"Título",finalidad:"Finalidad",actuaciones:"Actuaciones"};l.innerHTML=`<h2 class="rf-h2">Coincidencias con convocatorias</h2>
          <p>La coincidencia de palabras orienta la búsqueda. Consulta el dictamen y las bases antes de decidir.</p>
          ${s.length?`<ul>${s.map(i=>`<li>
            <strong>${v(i.titulo)}</strong> · ${i.veredicto?`${de(i.veredicto,ae.veredictos[i.veredicto])} <a href="${Q(n,i.id)}">Ver dictamen</a>`:"Elegibilidad municipal sin datos"}
            <p>${i.coincidencias.map(d=>`${g[d.campo]} · ${v(d.palabras.join(", "))}`).join(" · ")}</p>
            </li>`).join("")}</ul>`:"<p>No hay palabras clave en común con el catálogo.</p>"}`}}const _=p.querySelector("#ver-oportunidades"),B=p.querySelector("#ver-proyectos");_.onclick=()=>{y.hidden&&U(!1)},B.onclick=()=>{E.hidden&&U(!0)},C.onchange=()=>{x.textContent="";const e=new URL(location.href);C.value?e.searchParams.set("m",C.value):e.searchParams.delete("m"),history.replaceState(null,"",e),A()},p.querySelector("#exportar").onclick=()=>{const e=m();e&&ve(JSON.stringify(e,null,2),"application/json","radar-gestion.json")};const F=p.querySelector("#importar");F.onchange=async()=>{var r;const e=(r=F.files)==null?void 0:r[0];if(F.value="",!!e)try{const o=je(await e.text()),n=S(f=>{const j=new Set(f.oportunidades.map(P)),t=new Set(f.proyectos.map(a=>a.id));f.oportunidades.push(...o.oportunidades.filter(a=>!j.has(P(a)))),f.proyectos.push(...o.proyectos.filter(a=>!t.has(a.id)))},"Importación completada. Si un registro ya existía, se conservó la versión del navegador.");n&&A(n)}catch{x.textContent="No se pudo importar el archivo. Selecciona un JSON válido de Radar de Fondos."}},A()}catch{fe(p,"No se pudieron cargar los municipios y las convocatorias.",()=>void Z())}}Z();
