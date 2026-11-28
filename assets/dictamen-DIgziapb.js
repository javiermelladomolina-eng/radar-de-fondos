import{p as ha}from"./tema-ClLoiGf1.js";import{i as va,r as ga,c as _a,e as i,a as m,f as k,b as B,p as ya,n as Ca,d as ta}from"./datos-PpBQ1M2R.js";import{c as xa,p as qa,a as Pa,e as Sa,b as wa,d as Na,f as Da,g as Aa,h as Ea,i as Ia,j as Ra}from"./elegibilidad-DLcIUmLh.js";import{f as za}from"./prioridad-BSq5-R0_.js";import{c as Fa,i as L}from"./cabecera-D2JcO8QC.js";import"./simbolo-B9RpmjhV.js";const l=document.querySelector("#contenido"),ra=new URLSearchParams(location.search),b=ra.get("m")??"",$=ra.get("c")??"",ja=`./radar.html?m=${encodeURIComponent(b)}`,sa=`<a class="rf-boton rf-boton--secundario" href="${ja}">Volver al radar</a>`;xa("dictamen");qa(n=>{location.href=n.tipo==="municipio"?`./radar.html?m=${encodeURIComponent(n.id)}`:`./diputacion.html?c=${encodeURIComponent(n.id)}`});const ka={favorable:"Favorable",intermedia:"Intermedia",desfavorable:"Desfavorable",no_competitiva:"No competitiva",no_estimable:"No estimable"},Ba={cumple:"C",casi:"A",no:"N",sin_datos:"S"},S=(n,g="Sin datos")=>i(n||g),v=n=>n?`<small>${i(n)}</small>`:"",U=n=>n?`«${i(n)}»`:"Cita sin indicar",La=n=>n.length>180?`«${i(n.slice(0,180).replace(/\s+\S*$/,""))} […]»`:U(n);function na(n,g,w){return`<div class="rf-tabla-documento" role="region" aria-labelledby="${n}" tabindex="0">
    <table><thead><tr>${g.map(N=>`<th scope="col">${N}</th>`).join("")}</tr></thead>
    <tbody>${w}</tbody></table></div>`}function M(){l.innerHTML=`<h1 class="rf-h1">Combinación no encontrada</h1><p>Abre un dictamen desde una oportunidad del radar o desde la tabla de municipios.</p>${sa}`}async function ca(){var n,g,w,N,O,T;if(!/^\d{5}$/.test(b)||!/^\d+$/.test($)){M();return}Pa(l,"Cargando dictamen…");try{const da=Sa(b).then(a=>({datos:a}),a=>({fallo:a})),[D,la,H,h]=await Promise.all([va(),ga(),_a(),wa()]),I=D.municipios.find(a=>a.codigo_ine===b),s=h.convocatorias[$];if(!I||!s){M();return}const A=await da;if("fallo"in A)throw A.fallo;const o=A.datos[$];if(!o){M();return}const e=la.por_convocatoria[$],c=H.metadatos[$],t=H.convocatorias.find(a=>a.numero===$),V=Object.entries(A.datos).filter(([a,r])=>a!==$&&r.prioridad&&(r.v==="puede"||r.v==="puede_si_confirma")).sort(([a,r],[p,P])=>P.prioridad.puntos-r.prioridad.puntos||a.localeCompare(p)).map(([a,r])=>{var p;return`<li><a href="./dictamen.html?m=${b}&amp;c=${encodeURIComponent(a)}">${i(((p=h.convocatorias[a])==null?void 0:p.titulo_corto)||a)}</a> · ${m(r.prioridad.puntos)}/100</li>`}).join(""),f=I.municipio,R=s.titulo_corto||(e==null?void 0:e.titulo_corto)||(e==null?void 0:e.titulo)||`Convocatoria ${$}`,pa=(e==null?void 0:e.organismo)||((n=c==null?void 0:c.organo)==null?void 0:n.nivel3)||((g=c==null?void 0:c.organo)==null?void 0:g.nivel2)||((w=c==null?void 0:c.organo)==null?void 0:w.nivel1),ma=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid"}).format(new Date),_=(e==null?void 0:e.fecha_fin)??(t==null?void 0:t.fecha_fin),Z=(c==null?void 0:c.fecha_inicio)??(t==null?void 0:t.fecha_inicio),G=(e==null?void 0:e.estado)??(t==null?void 0:t.estado)??"sin_datos",z=G==="abierta"&&_&&_.slice(0,10)<ma?"cerrada":G,ua={abierta:_?`Abierta hasta el ${k(_)}`:"Abierta · Fecha de cierre sin indicar",proxima:Z?`Próxima · Abre el ${k(Z)}`:"Próxima · Fecha de apertura sin indicar",cerrada:_?`Cerrada el ${k(_)}`:"Cerrada · Fecha de cierre sin indicar",sin_datos:"Plazo sin publicar"},$a={abierta:"Revisa las bases y los requisitos pendientes. Si los cumples, presenta la solicitud dentro del plazo.",proxima:"Revisa las bases y prepara la documentación. Comprueba la fecha de apertura en la ficha BDNS.",cerrada:"El plazo de solicitud ha terminado: prepara la documentación para la próxima edición.",sin_datos:"Comprueba si el plazo está anunciado en las bases o en la ficha BDNS antes de preparar la solicitud."},J=B((N=t==null?void 0:t.url_bases)==null?void 0:N.replace(/\s+/g,"")),K=B(e==null?void 0:e.url_bdns)||B(t==null?void 0:t.url_bdns),Q=o.r.filter(([,a])=>a==="confirmar"),E=Q.filter(([,,a])=>a).length,y=`a «${R}»`,fa={puede:`${f} puede presentarse ${y}`,puede_si_confirma:`${f} puede presentarse ${y} si confirma ${E} ${E===1?"punto":"puntos"}`,casi:`${f} debe revisar los requisitos al límite para presentarse ${y}`,no_puede:`${f} no puede presentarse ${y}`,sin_datos:`Faltan datos para saber si ${f} puede presentarse ${y}`},W=o.r.map(([a,r,p,P,j,d])=>{if(!p||r==="confirmar"||r==="informativo"||r==="preparar")return"";const u=s.requisitos[a];return u?`<tr><th scope="row"><strong>${i(u.categoria_nombre)}</strong>${v(u.descripcion)}</th>
          <td>${U(u.cita)}${v(u.fuente_cita)}</td><td>${S(j)}${v(d)}</td>
          <td>${Fa(Ba[r],void 0,i(h.estados[r]))}
          ${v(P??h.explicaciones[u.categoria])}</td></tr>`:""}).join(""),X=(a,r=!1)=>a.map(([p,,P,j])=>{const d=s.requisitos[p];if(!d)return"";const u=r?Na(b,d):"";return`<li><label><input type="checkbox"${u?` data-confirmacion="${i(u)}"${P?" data-obligatorio":""}`:""}><span class="dictamen-casilla" aria-hidden="true"></span><span>
        <strong>${i(d.descripcion)}</strong>${v(d.acredita?`Acreditación: ${d.acredita}`:"Acreditación: consulte las bases")}
        ${d.cita?`<small>${La(d.cita)}${d.fuente_cita?` · ${i(d.fuente_cita)}`:""}</small>`:""}
        ${v(j??h.explicaciones[d.categoria])}</span></label></li>`}).join(""),Y=X(Q,!0),aa=new Intl.ListFormat("es",{type:"conjunction"}).format(s.revisar??[]),C=o.v==="no_puede",oa=X(o.r.filter(([,a])=>a==="preparar")),ia=(s.criterios??[]).map((a,r)=>{var p;return a.territorial?`<tr><th scope="row">${i(a.descripcion)}${a.cita?`<small>${U(a.cita)}</small>`:""}</th>
        <td>${((p=o.c)==null?void 0:p.puntos[r])==null?a.puntos_max==null?"—":`máx. ${m(a.puntos_max)} pts`:`${m(o.c.puntos[r])} de ${m(a.puntos_max)} pts`}</td></tr>`:""}).join(""),ba=ya(D.fuentes.poblacion,void 0,Ca(Array.isArray(D.provincia.anyos)?D.provincia.anyos.at(-1):null));document.title=`Dictamen · ${f} · ${R}`,l.innerHTML=`<article>
      <p class="rf-overline">Dictamen de elegibilidad · ${i(f)} · INE ${b}</p>
      <h1 class="rf-h1">${i(R)}</h1>
      <p>BDNS ${$} · ${S(pa,"Organismo sin indicar")}</p>
      <dl class="dictamen-datos">
        <div><dt>Plazo</dt><dd>${ua[z]}</dd></div>
        <div><dt>Importe de referencia por beneficiario</dt><dd>${m(o.importe_referencia===void 0?e==null?void 0:e.importe_ref_max:o.importe_referencia,ta)}</dd></div>
        <div><dt>Presupuesto total de la convocatoria</dt><dd>${m(t==null?void 0:t.presupuesto_total,ta)}</dd></div>
        <div><dt>Cofinanciación mínima identificada</dt><dd>${o.cofinanciacion==null?"Sin datos":m(o.cofinanciacion)+" %"}</dd></div>
        <div><dt>Finalidad</dt><dd>${S(t==null?void 0:t.finalidad)}</dd></div>
        <div><dt>Procedimiento</dt><dd>${S(s.procedimiento_texto,"Procedimiento no indicado")}</dd></div>
        <div><dt>Población del municipio</dt><dd>${m(I.poblacion)}${v(ba)}</dd></div>
      </dl>
      <section class="dictamen-veredicto dictamen-veredicto--${o.v}" aria-labelledby="veredicto">
        <p class="dictamen-etiquetas">${Da(o.v,h.veredictos[o.v])}${z==="cerrada"?'<span class="rf-chip dictamen-plazo-cerrado">Plazo cerrado · próxima edición</span>':""}</p>
        ${za(o.prioridad)}
        ${V?`<details><summary>Otras oportunidades por prioridad</summary><ol>${V}</ol></details>`:""}
        <h2 class="rf-h2" id="veredicto">${i(fa[o.v])}</h2>
        <p>${i(o.m)}</p>
      </section>
      ${aa?`<p class="dictamen-aviso dictamen-aviso--revisar">${L("triangle-alert")} <span>Revisar en las bases: las dos lecturas automáticas no coinciden en ${i(aa)}. Compruébelo antes de decidir.</span></p>`:""}
      ${o.v==="puede_si_confirma"?`<div role="status"><p id="confirmacion-completa" class="dictamen-aviso dictamen-aviso--confirmado" hidden>${L("circle-check")} Con lo que ha confirmado, puede presentarse</p></div>`:""}
      <section>
        <h2 class="rf-h2" id="requisitos">1. Requisitos comprobados con datos oficiales</h2>
        ${W?na("requisitos",["Requisito","Lo que exige la convocatoria","Dato del municipio","Resultado"],W):"<p>No hay requisitos obligatorios comprobados para esta combinación.</p>"}
      </section>
      ${C?"":`<section>
        <h2 class="rf-h2">2. Lo que debe confirmar el ayuntamiento</h2>
        ${Y?`<div class="dictamen-memoria">
          <p>Marcado en este navegador · se recuerda para todas las ayudas de ${i(f)}</p>
          <button id="borrar-confirmaciones" class="rf-boton rf-boton--secundario" type="button">Borrar lo marcado</button>
        </div>
        <p id="estado-confirmaciones" role="status"></p>
        <ul class="dictamen-lista">${Y}</ul>`:"<p>No constan puntos pendientes de confirmación.</p>"}
        ${oa?`<h3 class="dictamen-subseccion">2.1 Para preparar la solicitud</h3><ul class="dictamen-lista">${oa}</ul>`:""}
      </section>`}
      <section>
        <h2 class="rf-h2" id="posibilidades">${C?2:3}. Posibilidades (estimación orientativa)</h2>
        <p><strong>${o.c?ka[o.c.nivel]:"No estimable"}</strong></p>
        <p>${S(s.procedimiento_texto,"Procedimiento no indicado")}</p>
        ${o.c?`<p>${i(o.c.explicacion)}</p>`:""}
        ${((O=o.c)==null?void 0:O.est)!=null&&o.c.max!=null?`<p>Puntos territoriales estimados: ${m(o.c.est)} de ${m(o.c.max)}</p>`:""}
        ${ia?na("posibilidades",["Criterio territorial","Puntos"],ia):""}
        ${(T=o.c)!=null&&T.historico?`<p>${i(o.c.historico)}</p>`:""}
        <p><strong>${i(h.aviso)}</strong></p>
      </section>
      <section>
        <h2 class="rf-h2">${C?3:4}. Próximos pasos</h2>
        <p>${C?"El municipio no cumple algún requisito obligatorio: no conviene preparar la solicitud. Si cree que algún dato es incorrecto, contrástelo con las bases y con el dato oficial.":$a[z]}</p>
        ${!C&&s.proxima_estimada?`<p>Es una ayuda que se repite${s.edicion_anterior?` (edición anterior: BDNS ${i(s.edicion_anterior)})`:""}: la próxima edición se estima hacia <strong>${i(s.proxima_estimada)}</strong> (orientativo).</p>`:""}
        <ul>
          ${J?`<li><a href="${J}">Consultar las bases oficiales</a></li>`:"<li>Consulta las bases en la ficha BDNS.</li>"}
          ${K?`<li><a href="${K}">Abrir la ficha BDNS</a></li>`:""}
        </ul>
      </section>
      <div class="dictamen-acciones">
        <button class="rf-boton rf-boton--primario" id="imprimir" type="button">${L("file-text")} Imprimir o guardar en PDF</button>
        <button class="rf-boton rf-boton--secundario" id="copiar" type="button">Copiar enlace</button>
        ${sa}
        <span role="status" id="copia"></span>
      </div>
    </article>`;const F=Array.from(l.querySelectorAll("[data-confirmacion]")),ea=l.querySelector("#confirmacion-completa"),x=l.querySelector("#estado-confirmaciones"),q=()=>{for(const a of F)a.checked=Aa(a.dataset.confirmacion);ea&&(ea.hidden=E===0||F.filter(a=>a.hasAttribute("data-obligatorio")&&a.checked).length!==E)};if(x){for(const a of F)a.onchange=()=>{try{Ea(a.dataset.confirmacion,a.checked),x.textContent=""}catch{x.textContent="No se ha podido guardar lo marcado en este navegador."}q()};l.querySelector("#borrar-confirmaciones").onclick=()=>{try{Ia(b),x.textContent="Se ha borrado lo marcado para este municipio."}catch{x.textContent="No se ha podido borrar lo marcado en este navegador."}q()},window.addEventListener("storage",q),window.addEventListener("pageshow",q),q()}l.querySelector("#imprimir").onclick=()=>window.print(),l.querySelector("#copiar").onclick=async()=>{const a=l.querySelector("#copia");try{await navigator.clipboard.writeText(location.href),a.textContent="Enlace copiado."}catch{a.textContent="Copia el enlace desde la barra de direcciones."}},ha(l)}catch{Ra(l,"No se han podido cargar los datos del dictamen.",()=>void ca())}}ca();
