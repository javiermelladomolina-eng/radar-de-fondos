import{c as w,e as L}from"./elegibilidad--eSGp9Gx.js";import{i as O,c as k,p as D,f as N,a as B,e as C}from"./datos-PpBQ1M2R.js";import{h as M,j as A,k as E}from"./inteligencia-6_izm8nN.js";const P="BORRADOR – no es un documento oficial",b="[completar]";function U(o){const n=a=>a!=null&&a.length?a.join(`
`):b;return[P,"Memoria municipal",`Municipio
${o.municipio||b}`,`Convocatoria
${o.convocatoria||b}
Elegibilidad: ${o.veredicto||b}`,`Necesidades detectadas
${n(o.necesidades)}`,`Proyecto
${Object.entries(M).map(([a,c])=>{var r,l;return`${c}: ${((l=(r=o.proyecto)==null?void 0:r[a])==null?void 0:l.trim())||b}`}).join(`
`)}`,`Requisitos
${n(o.requisitos)}`,`Lista de documentación
${n(o.documentos)}`,`Fuentes
${n(o.fuentes)}`,"Herramienta de apoyo. No sustituye la revisión de las bases oficiales de cada convocatoria."].join(`

`)}function F(o,n,a){const c=document.createElement("a"),r=URL.createObjectURL(new Blob([o],{type:n}));c.href=r,c.download=a,c.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function V(o,n,a,c){const r=o.querySelector("[data-borrador]"),l=o.querySelector("[data-estado-borrador]");r.onclick=async()=>{var h,g,v;r.disabled=!0,l.textContent="Preparando borrador…";try{const[$,f,u,s,y]=await Promise.all([O(),A().catch(()=>null),a?k():null,a?w():null,a?L(n).catch(()=>null):null]);if(!r.isConnected||r.closest("[hidden]"))return;const d=$.municipios.find(t=>t.codigo_ine===n),e=u==null?void 0:u.convocatorias.find(t=>t.numero===a),x=a?(h=s==null?void 0:s.convocatorias[a])==null?void 0:h.requisitos:void 0,p=a?y==null?void 0:y[a]:void 0,j=D($.fuentes.poblacion,void 0,Array.isArray($.provincia.anyos)?Number($.provincia.anyos.at(-1)):void 0),R={municipio:`${(d==null?void 0:d.municipio)??"[completar]"} · INE ${n}
Población: ${typeof(d==null?void 0:d.poblacion)=="number"?B(d.poblacion):"[completar]"} · ${j}`,convocatoria:a?`BDNS ${a} · ${(e==null?void 0:e.titulo)??"[completar]"}
Finalidad: ${(e==null?void 0:e.finalidad)||"[completar]"}
Plazo: ${e!=null&&e.fecha_fin?N(e.fecha_fin):"[completar]"}`:void 0,veredicto:p?s==null?void 0:s.veredictos[p.v]:void 0,necesidades:(g=f==null?void 0:f.municipios[n])==null?void 0:g.detectadas.map(t=>`• ${t.titulo} · ${B(t.valor)} ${t.unidad} · gravedad ${t.gravedad} · ${E(f.fuentes,t.fuente,t.anyo,t.campo)}`),requisitos:Object.entries(x??{}).map(([t,m])=>{const q=p==null?void 0:p.r.find(([S])=>S===t);return`• ${m.descripcion} · ${q?s==null?void 0:s.estados[q[1]]:"[completar]"}
  ${m.cita?`«${m.cita}» · ${m.fuente_cita??"[completar]"}`:"Cita: [completar]"}`}),documentos:[...new Set(Object.values(x??{}).flatMap(t=>t.acredita?[`☐ ${t.acredita}`]:[])),"☐ [completar] Tras revisar la documentación exigida en las bases."],fuentes:[j,...a?[`BDNS ${a} · Año ${((v=(e==null?void 0:e.fecha_inicio)||(e==null?void 0:e.fecha_descarga))==null?void 0:v.slice(0,4))??"[completar]"} · Descarga ${N((e==null?void 0:e.fecha_descarga)??(u==null?void 0:u.fecha_descarga))}`,`Ficha BDNS: ${(e==null?void 0:e.url_bdns)||"[completar]"}`,`Bases oficiales: ${(e==null?void 0:e.url_bases)||"[completar]"}`]:[]],proyecto:c},_=U(R),i=document.createElement("dialog");i.className="rf-panel rf-borrador",i.setAttribute("aria-label",P),i.innerHTML=`<div class="rf-borrador-acciones">
        <button class="rf-boton rf-boton--primario" data-imprimir>Imprimir</button>
        <button class="rf-boton rf-boton--secundario" data-txt>Descargar .txt</button>
        <form method="dialog"><button class="rf-boton rf-boton--secundario">Cerrar</button></form>
        </div><article>${_.split(`

`).map((t,m)=>m===0?`<h1 class="rf-h2">${C(t)}</h1>`:`<p>${C(t)}</p>`).join("")}</article>`,i.querySelector("[data-imprimir]").onclick=()=>window.print(),i.querySelector("[data-txt]").onclick=()=>F(_,"text/plain;charset=utf-8","borrador-memoria.txt"),i.onclose=()=>{i.remove(),r.focus()},document.body.append(i),l.textContent="",r.disabled=!1,i.showModal()}catch{l.textContent="No se pudo generar el borrador. Vuelve a intentarlo."}finally{r.disabled=!1}}}export{V as a,F as b};
