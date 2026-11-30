import{p as qa}from"./tema-DzFK5VS-.js";import{i as Pa,r as Sa,c as wa,e,a as u,f as O,b as T,p as G,n as H,d as la}from"./datos-PpBQ1M2R.js";import{e as Da,c as Aa,a as Na,b as za,d as Ea,f as Ra,g as Ia,h as Ba,i as Fa}from"./local-Dqkdn4BT.js";import{c as ka,p as La,a as ja,e as Ma}from"./ui-BM5mPhxd.js";import{f as Ua}from"./prioridad-BSq5-R0_.js";import{a as Oa}from"./borrador-BfKpIJoX.js";import{c as Ta,i as V}from"./cabecera-uBn_TwrW.js";import"./simbolo-B9RpmjhV.js";import"./inteligencia-DFuiYlBP.js";const c=document.querySelector("#contenido"),ua=new URLSearchParams(location.search),b=ua.get("m")??"",m=ua.get("c")??"",Ga=`./radar.html?m=${encodeURIComponent(b)}`,ma=`<a class="rf-boton rf-boton--secundario" href="${Ga}">Volver al radar</a>`;ka("dictamen");La(n=>{location.href=n.tipo==="municipio"?`./radar.html?m=${encodeURIComponent(n.id)}`:`./diputacion.html?c=${encodeURIComponent(n.id)}`});const Ha={favorable:"Favorable",intermedia:"Intermedia",desfavorable:"Desfavorable",no_competitiva:"No competitiva",no_estimable:"No estimable"},Va={cumple:"C",casi:"A",no:"N",sin_datos:"S"},D=(n,_="Sin datos")=>e(n||_),h=n=>n?`<small>${e(n)}</small>`:"",J=n=>n?`«${e(n)}»`:"Cita sin indicar",Za=n=>n.length>180?`«${e(n.slice(0,180).replace(/\s+\S*$/,""))} […]»`:J(n);function pa(n,_,A){return`<div class="rf-tabla-documento" role="region" aria-labelledby="${n}" tabindex="0">
    <table><thead><tr>${_.map(N=>`<th scope="col">${N}</th>`).join("")}</tr></thead>
    <tbody>${A}</tbody></table></div>`}function Z(){c.innerHTML=`<h1 class="rf-h1">Combinación no encontrada</h1><p>Abre un dictamen desde una oportunidad del radar o desde la tabla de municipios.</p>${ma}`}async function ba(){var n,_,A,N,K,Q;if(!/^\d{5}$/.test(b)||!/^\d+$/.test(m)){Z();return}ja(c,"Cargando dictamen…");try{const $a=Da(b).then(a=>({datos:a}),a=>({fallo:a})),[y,fa,W,g]=await Promise.all([Pa(),Sa(),wa(),Aa()]),x=y.municipios.find(a=>a.codigo_ine===b),d=g.convocatorias[m];if(!x||!d){Z();return}const z=await $a;if("fallo"in z)throw z.fallo;const o=z.datos[m];if(!o){Z();return}const i=fa.por_convocatoria[m],l=W.metadatos[m],t=W.convocatorias.find(a=>a.numero===m),X=Object.entries(z.datos).filter(([a,r])=>a!==m&&r.prioridad&&(r.v==="puede"||r.v==="puede_si_confirma")).sort(([a,r],[s,w])=>w.prioridad.puntos-r.prioridad.puntos||a.localeCompare(s)).map(([a,r])=>{var s;return`<li><a href="./dictamen.html?m=${b}&amp;c=${encodeURIComponent(a)}">${e(((s=g.convocatorias[a])==null?void 0:s.titulo_corto)||a)}</a> · ${u(r.prioridad.puntos)}/100</li>`}).join(""),v=x.municipio,E=d.titulo_corto||(i==null?void 0:i.titulo_corto)||(i==null?void 0:i.titulo)||`Convocatoria ${m}`,va=(i==null?void 0:i.organismo)||((n=l==null?void 0:l.organo)==null?void 0:n.nivel3)||((_=l==null?void 0:l.organo)==null?void 0:_.nivel2)||((A=l==null?void 0:l.organo)==null?void 0:A.nivel1),ha=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid"}).format(new Date),$=(i==null?void 0:i.fecha_fin)??(t==null?void 0:t.fecha_fin),Y=(l==null?void 0:l.fecha_inicio)??(t==null?void 0:t.fecha_inicio),aa=(i==null?void 0:i.estado)??(t==null?void 0:t.estado)??"sin_datos",R=aa==="abierta"&&$&&$.slice(0,10)<ha?"cerrada":aa,ga={abierta:$?`Abierta hasta el ${O($)}`:"Abierta · Fecha de cierre sin indicar",proxima:Y?`Próxima · Abre el ${O(Y)}`:"Próxima · Fecha de apertura sin indicar",cerrada:$?`Cerrada el ${O($)}`:"Cerrada · Fecha de cierre sin indicar",sin_datos:"Plazo sin publicar"},_a={abierta:"Revisa las bases y los requisitos pendientes. Si los cumples, presenta la solicitud dentro del plazo.",proxima:"Revisa las bases y prepara la documentación. Comprueba la fecha de apertura en la ficha BDNS.",cerrada:"El plazo de solicitud ha terminado: prepara la documentación para la próxima edición.",sin_datos:"Comprueba si el plazo está anunciado en las bases o en la ficha BDNS antes de preparar la solicitud."},oa=T((N=t==null?void 0:t.url_bases)==null?void 0:N.replace(/\s+/g,"")),ea=T(i==null?void 0:i.url_bdns)||T(t==null?void 0:t.url_bdns),I=o.r.filter(([,a])=>a==="confirmar"),ia=I.filter(([,,a])=>a).length,C=`a «${E}»`,ya={puede:`${v} puede presentarse ${C}`,puede_si_confirma:`${v} puede presentarse ${C} solo si cumple un requisito especial`,casi:`${v} debe revisar los requisitos al límite para presentarse ${C}`,no_puede:`${v} no puede presentarse ${C}`,sin_datos:`Faltan datos para saber si ${v} puede presentarse ${C}`},B=o.r.map(([a,r,s,w,U,p])=>{if(!s||r==="confirmar"||r==="informativo"||r==="preparar")return"";const f=d.requisitos[a];return f?`<tr><th scope="row"><strong>${e(f.categoria_nombre)}</strong>${h(f.descripcion)}</th>
          <td>${J(f.cita)}${h(f.fuente_cita)}</td><td>${D(U)}${h(p)}</td>
          <td>${Ta(Va[r],void 0,e(g.estados[r]))}
          ${h(w??g.explicaciones[f.categoria])}</td></tr>`:""}).join(""),F=(a,r=!1)=>a.map(([s,,w,U])=>{const p=d.requisitos[s];if(!p)return"";const f=r?Na(b,p):"";return`<li><label><input type="checkbox"${f?` data-confirmacion="${e(f)}"${w?" data-obligatorio":""}`:""}><span class="dictamen-casilla" aria-hidden="true"></span><span>
        <strong>${e(p.descripcion)}</strong>${h(p.acredita?`Acreditación: ${p.acredita}`:"Acreditación: consulte las bases")}
        ${p.cita?`<small>${Za(p.cita)}${p.fuente_cita?` · ${e(p.fuente_cita)}`:""}</small>`:""}
        ${h(U??g.explicaciones[p.categoria])}</span></label></li>`}).join(""),k=o.v==="puede_si_confirma",ta=k?I.filter(([a,,r])=>{const s=d.requisitos[a];return r&&s&&(s.categoria==="A"||["pertenencia_red","equipamiento","bien_declarado","plan_u_ordenanza"].includes(s.tipo))}):[],L=F(ta,!0),j=F(I.filter(a=>!ta.includes(a)),!0),na=new Intl.ListFormat("es",{type:"conjunction"}).format(d.revisar??[]),q=o.v==="no_puede",ra=F(o.r.filter(([,a])=>a==="preparar")),sa=(d.criterios??[]).map((a,r)=>{var s;return a.territorial?`<tr><th scope="row">${e(a.descripcion)}${a.cita?`<small>${J(a.cita)}</small>`:""}</th>
        <td>${((s=o.c)==null?void 0:s.puntos[r])==null?a.puntos_max==null?"—":`máx. ${u(a.puntos_max)} pts`:`${u(o.c.puntos[r])} de ${u(a.puntos_max)} pts`}</td></tr>`:""}).join(""),xa=G(y.fuentes.poblacion,void 0,H(Array.isArray(y.provincia.anyos)?y.provincia.anyos.at(-1):null)),ca=H(x.deuda_viva_eur_hab),Ca=o.cofinanciacion!=null&&o.cofinanciacion>0?ca===null?"<p>Deuda viva por habitante sin datos.</p>":`<p>Deuda viva: ${u(ca)} €/hab. — referencia para valorar la capacidad de cofinanciación; no es una certificación.
        ${h(G(y.fuentes.finanzas)+" · "+G(y.fuentes.poblacion,void 0,H(x.anyo_padron_deuda)))}</p>`:"";document.title=`Dictamen · ${v} · ${E}`,c.innerHTML=`<article>
      <p class="rf-overline">Dictamen de elegibilidad · ${e(v)} · INE ${b}</p>
      <h1 class="rf-h1">${e(E)}</h1>
      <p>BDNS ${m} · ${D(va,"Organismo sin indicar")}</p>
      <section class="dictamen-veredicto dictamen-veredicto--${o.v}" aria-labelledby="veredicto">
        <p class="dictamen-etiquetas">${za(o.v,g.veredictos[o.v])}${R==="cerrada"?'<span class="rf-chip dictamen-plazo-cerrado">Plazo cerrado · próxima edición</span>':""}</p>
        <h2 class="rf-h2" id="veredicto">${e(ya[o.v])}</h2>
        <p>${e(o.m)}</p>
        ${Ua(o.prioridad)}
        ${X?`<details><summary>Otras oportunidades por prioridad</summary><ol>${X}</ol></details>`:""}
      </section>
      ${na?`<p class="dictamen-aviso dictamen-aviso--revisar">${V("triangle-alert")} <span>Revisar en las bases: las dos lecturas automáticas no coinciden en ${e(na)}. Compruébelo antes de decidir.</span></p>`:""}
      ${o.v==="puede_si_confirma"?`<div role="status"><p id="confirmacion-completa" class="dictamen-aviso dictamen-aviso--confirmado" hidden>${V("circle-check")} Con lo que ha confirmado, puede presentarse</p></div>`:""}
      <dl class="dictamen-datos">
        <div><dt>Plazo</dt><dd>${ga[R]}</dd></div>
        <div><dt>Importe de referencia por beneficiario</dt><dd>${u(o.importe_referencia===void 0?i==null?void 0:i.importe_ref_max:o.importe_referencia,la)}</dd></div>
        <div><dt>Presupuesto total de la convocatoria</dt><dd>${u(t==null?void 0:t.presupuesto_total,la)}</dd></div>
        <div><dt>Cofinanciación mínima identificada</dt><dd>${o.cofinanciacion==null?"Sin datos":u(o.cofinanciacion)+" %"}</dd></div>
        <div><dt>Finalidad</dt><dd>${D(t==null?void 0:t.finalidad)}</dd></div>
        <div><dt>Procedimiento</dt><dd>${D(d.procedimiento_texto,"Procedimiento no indicado")}</dd></div>
        <div><dt>Población del municipio</dt><dd>${u(x.poblacion)}${h(xa)}</dd></div>
      </dl>
      ${Ca}
      <section>
        <h2 class="rf-h2" id="requisitos">1. Requisitos comprobados con datos oficiales</h2>
        ${B?'<p class="rf-pista-tabla rf-pista-tabla--requisitos">Desplaza la tabla para ver todas las columnas.</p>':""}
        ${B?pa("requisitos",["Requisito","Lo que exige la convocatoria","Dato del municipio","Resultado"],B):"<p>No hay requisitos obligatorios comprobados para esta combinación.</p>"}
      </section>
      ${q?"":`<section>
        <h2 class="rf-h2">2. ${k?"Requisito especial que debe cumplir":o.v==="puede"?"Papeleo habitual que debe acreditar el ayuntamiento":"Lo que debe acreditar el ayuntamiento"}</h2>
        ${j||L?`<div class="dictamen-memoria">
          <p>Marcado en este navegador · se recuerda para todas las ayudas de ${e(v)}</p>
          <button id="borrar-confirmaciones" class="rf-boton rf-boton--secundario" type="button">Borrar lo marcado</button>
        </div>
        <p id="estado-confirmaciones" role="status"></p>
        ${L?`<ul class="dictamen-lista">${L}</ul>`:""}
        ${k?'<h3 class="dictamen-subseccion">Papeleo habitual que debe acreditar el ayuntamiento</h3>':""}
        ${j?`<ul class="dictamen-lista">${j}</ul>`:"<p>No constan puntos pendientes de acreditar.</p>"}`:"<p>No constan puntos pendientes de acreditar.</p>"}
        ${ra?`<h3 class="dictamen-subseccion">2.1 Para preparar la solicitud</h3><ul class="dictamen-lista">${ra}</ul>`:""}
      </section>`}
      <section>
        <h2 class="rf-h2" id="posibilidades">${q?2:3}. Posibilidades (estimación orientativa)</h2>
        <p><strong>${o.c?Ha[o.c.nivel]:"No estimable"}</strong></p>
        <p>${D(d.procedimiento_texto,"Procedimiento no indicado")}</p>
        ${o.c?`<p>${e(o.c.explicacion)}</p>`:""}
        ${((K=o.c)==null?void 0:K.est)!=null&&o.c.max!=null?`<p>Puntos territoriales estimados: ${u(o.c.est)} de ${u(o.c.max)}</p>`:""}
        ${sa?pa("posibilidades",["Criterio territorial","Puntos"],sa):""}
        ${(Q=o.c)!=null&&Q.historico?`<p>${e(o.c.historico)}</p>`:""}
        <p><strong>${e(g.aviso)}</strong></p>
      </section>
      <section>
        <h2 class="rf-h2">${q?3:4}. Próximos pasos</h2>
        <p>${q?"El municipio no cumple algún requisito obligatorio: no conviene preparar la solicitud. Si cree que algún dato es incorrecto, contrástelo con las bases y con el dato oficial.":_a[R]}</p>
        ${!q&&d.proxima_estimada?`<p>Es una ayuda que se repite${d.edicion_anterior?` (edición anterior: BDNS ${e(d.edicion_anterior)})`:""}: la próxima edición se estima hacia <strong>${e(d.proxima_estimada)}</strong> (orientativo).</p>`:""}
        <ul>
          ${oa?`<li><a href="${oa}">Consultar las bases oficiales</a></li>`:"<li>Consulta las bases en la ficha BDNS.</li>"}
          ${ea?`<li><a href="${ea}">Abrir la ficha BDNS</a></li>`:""}
        </ul>
      </section>
      <div class="dictamen-acciones">
        <button class="rf-boton rf-boton--primario" id="imprimir" type="button">${V("file-text")} Imprimir o guardar en PDF</button>
        <button class="rf-boton rf-boton--secundario" id="copiar" type="button">Copiar enlace</button>
        <button class="rf-boton rf-boton--secundario" type="button" data-alta="${m}" data-titulo="${e(E)}" data-limite="${e(($==null?void 0:$.slice(0,10))??"")}">Añadir a mis oportunidades</button>
        <span role="status"></span>
        <a href="${Ea(b)}">Abrir Mis oportunidades</a>
        <button class="rf-boton rf-boton--secundario" type="button" data-borrador>Generar borrador de memoria</button>
        <span data-estado-borrador role="status"></span>
        ${ma}
        <span role="status" id="copia"></span>
      </div>
    </article>`,Ra(c,b),Oa(c,b,m);const M=Array.from(c.querySelectorAll("[data-confirmacion]")),da=c.querySelector("#confirmacion-completa"),P=c.querySelector("#estado-confirmaciones"),S=()=>{for(const a of M)a.checked=Ia(a.dataset.confirmacion);da&&(da.hidden=ia===0||M.filter(a=>a.hasAttribute("data-obligatorio")&&a.checked).length!==ia)};if(P){for(const a of M)a.onchange=()=>{try{Ba(a.dataset.confirmacion,a.checked),P.textContent=""}catch{P.textContent="No se ha podido guardar lo marcado en este navegador."}S()};c.querySelector("#borrar-confirmaciones").onclick=()=>{try{Fa(b),P.textContent="Se ha borrado lo marcado para este municipio."}catch{P.textContent="No se ha podido borrar lo marcado en este navegador."}S()},window.addEventListener("storage",S),window.addEventListener("pageshow",S),S()}c.querySelector("#imprimir").onclick=()=>window.print(),c.querySelector("#copiar").onclick=async()=>{const a=c.querySelector("#copia");try{await navigator.clipboard.writeText(location.href),a.textContent="Enlace copiado."}catch{a.textContent="Copia el enlace desde la barra de direcciones."}},qa(c)}catch{Ma(c,"No se han podido cargar los datos del dictamen.",()=>void ba())}}ba();
