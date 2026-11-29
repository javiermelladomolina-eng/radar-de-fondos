import{p as va}from"./tema-DzFK5VS-.js";import{i as ha,r as ga,c as _a,e as i,a as $,f as L,b as j,p as ya,n as Ca,d as ta}from"./datos-PpBQ1M2R.js";import{e as xa,c as qa,a as Pa,b as Sa,d as wa,g as Aa,f as Na}from"./elegibilidad--eSGp9Gx.js";import{c as Da,p as Ea,a as Ia,e as Ra}from"./ui-BPk4FFqJ.js";import{f as za}from"./prioridad-BSq5-R0_.js";import{e as Ba,a as Fa}from"./inteligencia-6_izm8nN.js";import{a as ka}from"./borrador-2lww33CI.js";import{c as La,i as M}from"./cabecera-uBn_TwrW.js";import"./simbolo-B9RpmjhV.js";const s=document.querySelector("#contenido"),na=new URLSearchParams(location.search),m=na.get("m")??"",u=na.get("c")??"",ja=`./radar.html?m=${encodeURIComponent(m)}`,sa=`<a class="rf-boton rf-boton--secundario" href="${ja}">Volver al radar</a>`;Da("dictamen");Ea(r=>{location.href=r.tipo==="municipio"?`./radar.html?m=${encodeURIComponent(r.id)}`:`./diputacion.html?c=${encodeURIComponent(r.id)}`});const Ma={favorable:"Favorable",intermedia:"Intermedia",desfavorable:"Desfavorable",no_competitiva:"No competitiva",no_estimable:"No estimable"},Ua={cumple:"C",casi:"A",no:"N",sin_datos:"S"},S=(r,_="Sin datos")=>i(r||_),g=r=>r?`<small>${i(r)}</small>`:"",O=r=>r?`«${i(r)}»`:"Cita sin indicar",Oa=r=>r.length>180?`«${i(r.slice(0,180).replace(/\s+\S*$/,""))} […]»`:O(r);function ra(r,_,w){return`<div class="rf-tabla-documento" role="region" aria-labelledby="${r}" tabindex="0">
    <table><thead><tr>${_.map(A=>`<th scope="col">${A}</th>`).join("")}</tr></thead>
    <tbody>${w}</tbody></table></div>`}function U(){s.innerHTML=`<h1 class="rf-h1">Combinación no encontrada</h1><p>Abre un dictamen desde una oportunidad del radar o desde la tabla de municipios.</p>${sa}`}async function ca(){var r,_,w,A,T,G;if(!/^\d{5}$/.test(m)||!/^\d+$/.test(u)){U();return}Ia(s,"Cargando dictamen…");try{const da=xa(m).then(a=>({datos:a}),a=>({fallo:a})),[N,la,H,h]=await Promise.all([ha(),ga(),_a(),qa()]),R=N.municipios.find(a=>a.codigo_ine===m),c=h.convocatorias[u];if(!R||!c){U();return}const D=await da;if("fallo"in D)throw D.fallo;const o=D.datos[u];if(!o){U();return}const e=la.por_convocatoria[u],d=H.metadatos[u],t=H.convocatorias.find(a=>a.numero===u),V=Object.entries(D.datos).filter(([a,n])=>a!==u&&n.prioridad&&(n.v==="puede"||n.v==="puede_si_confirma")).sort(([a,n],[p,P])=>P.prioridad.puntos-n.prioridad.puntos||a.localeCompare(p)).map(([a,n])=>{var p;return`<li><a href="./dictamen.html?m=${m}&amp;c=${encodeURIComponent(a)}">${i(((p=h.convocatorias[a])==null?void 0:p.titulo_corto)||a)}</a> · ${$(n.prioridad.puntos)}/100</li>`}).join(""),v=R.municipio,E=c.titulo_corto||(e==null?void 0:e.titulo_corto)||(e==null?void 0:e.titulo)||`Convocatoria ${u}`,pa=(e==null?void 0:e.organismo)||((r=d==null?void 0:d.organo)==null?void 0:r.nivel3)||((_=d==null?void 0:d.organo)==null?void 0:_.nivel2)||((w=d==null?void 0:d.organo)==null?void 0:w.nivel1),ua=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid"}).format(new Date),b=(e==null?void 0:e.fecha_fin)??(t==null?void 0:t.fecha_fin),Z=(d==null?void 0:d.fecha_inicio)??(t==null?void 0:t.fecha_inicio),J=(e==null?void 0:e.estado)??(t==null?void 0:t.estado)??"sin_datos",z=J==="abierta"&&b&&b.slice(0,10)<ua?"cerrada":J,ma={abierta:b?`Abierta hasta el ${L(b)}`:"Abierta · Fecha de cierre sin indicar",proxima:Z?`Próxima · Abre el ${L(Z)}`:"Próxima · Fecha de apertura sin indicar",cerrada:b?`Cerrada el ${L(b)}`:"Cerrada · Fecha de cierre sin indicar",sin_datos:"Plazo sin publicar"},$a={abierta:"Revisa las bases y los requisitos pendientes. Si los cumples, presenta la solicitud dentro del plazo.",proxima:"Revisa las bases y prepara la documentación. Comprueba la fecha de apertura en la ficha BDNS.",cerrada:"El plazo de solicitud ha terminado: prepara la documentación para la próxima edición.",sin_datos:"Comprueba si el plazo está anunciado en las bases o en la ficha BDNS antes de preparar la solicitud."},K=j((A=t==null?void 0:t.url_bases)==null?void 0:A.replace(/\s+/g,"")),Q=j(e==null?void 0:e.url_bdns)||j(t==null?void 0:t.url_bdns),W=o.r.filter(([,a])=>a==="confirmar"),I=W.filter(([,,a])=>a).length,y=`a «${E}»`,ba={puede:`${v} puede presentarse ${y}`,puede_si_confirma:`${v} puede presentarse ${y} si confirma ${I} ${I===1?"punto":"puntos"}`,casi:`${v} debe revisar los requisitos al límite para presentarse ${y}`,no_puede:`${v} no puede presentarse ${y}`,sin_datos:`Faltan datos para saber si ${v} puede presentarse ${y}`},B=o.r.map(([a,n,p,P,k,l])=>{if(!p||n==="confirmar"||n==="informativo"||n==="preparar")return"";const f=c.requisitos[a];return f?`<tr><th scope="row"><strong>${i(f.categoria_nombre)}</strong>${g(f.descripcion)}</th>
          <td>${O(f.cita)}${g(f.fuente_cita)}</td><td>${S(k)}${g(l)}</td>
          <td>${La(Ua[n],void 0,i(h.estados[n]))}
          ${g(P??h.explicaciones[f.categoria])}</td></tr>`:""}).join(""),X=(a,n=!1)=>a.map(([p,,P,k])=>{const l=c.requisitos[p];if(!l)return"";const f=n?Pa(m,l):"";return`<li><label><input type="checkbox"${f?` data-confirmacion="${i(f)}"${P?" data-obligatorio":""}`:""}><span class="dictamen-casilla" aria-hidden="true"></span><span>
        <strong>${i(l.descripcion)}</strong>${g(l.acredita?`Acreditación: ${l.acredita}`:"Acreditación: consulte las bases")}
        ${l.cita?`<small>${Oa(l.cita)}${l.fuente_cita?` · ${i(l.fuente_cita)}`:""}</small>`:""}
        ${g(k??h.explicaciones[l.categoria])}</span></label></li>`}).join(""),Y=X(W,!0),aa=new Intl.ListFormat("es",{type:"conjunction"}).format(c.revisar??[]),C=o.v==="no_puede",oa=X(o.r.filter(([,a])=>a==="preparar")),ia=(c.criterios??[]).map((a,n)=>{var p;return a.territorial?`<tr><th scope="row">${i(a.descripcion)}${a.cita?`<small>${O(a.cita)}</small>`:""}</th>
        <td>${((p=o.c)==null?void 0:p.puntos[n])==null?a.puntos_max==null?"—":`máx. ${$(a.puntos_max)} pts`:`${$(o.c.puntos[n])} de ${$(a.puntos_max)} pts`}</td></tr>`:""}).join(""),fa=ya(N.fuentes.poblacion,void 0,Ca(Array.isArray(N.provincia.anyos)?N.provincia.anyos.at(-1):null));document.title=`Dictamen · ${v} · ${E}`,s.innerHTML=`<article>
      <p class="rf-overline">Dictamen de elegibilidad · ${i(v)} · INE ${m}</p>
      <h1 class="rf-h1">${i(E)}</h1>
      <p>BDNS ${u} · ${S(pa,"Organismo sin indicar")}</p>
      <section class="dictamen-veredicto dictamen-veredicto--${o.v}" aria-labelledby="veredicto">
        <p class="dictamen-etiquetas">${Sa(o.v,h.veredictos[o.v])}${z==="cerrada"?'<span class="rf-chip dictamen-plazo-cerrado">Plazo cerrado · próxima edición</span>':""}</p>
        <h2 class="rf-h2" id="veredicto">${i(ba[o.v])}</h2>
        <p>${i(o.m)}</p>
        ${za(o.prioridad)}
        ${V?`<details><summary>Otras oportunidades por prioridad</summary><ol>${V}</ol></details>`:""}
      </section>
      ${aa?`<p class="dictamen-aviso dictamen-aviso--revisar">${M("triangle-alert")} <span>Revisar en las bases: las dos lecturas automáticas no coinciden en ${i(aa)}. Compruébelo antes de decidir.</span></p>`:""}
      ${o.v==="puede_si_confirma"?`<div role="status"><p id="confirmacion-completa" class="dictamen-aviso dictamen-aviso--confirmado" hidden>${M("circle-check")} Con lo que ha confirmado, puede presentarse</p></div>`:""}
      <dl class="dictamen-datos">
        <div><dt>Plazo</dt><dd>${ma[z]}</dd></div>
        <div><dt>Importe de referencia por beneficiario</dt><dd>${$(o.importe_referencia===void 0?e==null?void 0:e.importe_ref_max:o.importe_referencia,ta)}</dd></div>
        <div><dt>Presupuesto total de la convocatoria</dt><dd>${$(t==null?void 0:t.presupuesto_total,ta)}</dd></div>
        <div><dt>Cofinanciación mínima identificada</dt><dd>${o.cofinanciacion==null?"Sin datos":$(o.cofinanciacion)+" %"}</dd></div>
        <div><dt>Finalidad</dt><dd>${S(t==null?void 0:t.finalidad)}</dd></div>
        <div><dt>Procedimiento</dt><dd>${S(c.procedimiento_texto,"Procedimiento no indicado")}</dd></div>
        <div><dt>Población del municipio</dt><dd>${$(R.poblacion)}${g(fa)}</dd></div>
      </dl>
      <section>
        <h2 class="rf-h2" id="requisitos">1. Requisitos comprobados con datos oficiales</h2>
        ${B?'<p class="rf-pista-tabla rf-pista-tabla--requisitos">Desplaza la tabla para ver todas las columnas.</p>':""}
        ${B?ra("requisitos",["Requisito","Lo que exige la convocatoria","Dato del municipio","Resultado"],B):"<p>No hay requisitos obligatorios comprobados para esta combinación.</p>"}
      </section>
      ${C?"":`<section>
        <h2 class="rf-h2">2. Lo que debe confirmar el ayuntamiento</h2>
        ${Y?`<div class="dictamen-memoria">
          <p>Marcado en este navegador · se recuerda para todas las ayudas de ${i(v)}</p>
          <button id="borrar-confirmaciones" class="rf-boton rf-boton--secundario" type="button">Borrar lo marcado</button>
        </div>
        <p id="estado-confirmaciones" role="status"></p>
        <ul class="dictamen-lista">${Y}</ul>`:"<p>No constan puntos pendientes de confirmación.</p>"}
        ${oa?`<h3 class="dictamen-subseccion">2.1 Para preparar la solicitud</h3><ul class="dictamen-lista">${oa}</ul>`:""}
      </section>`}
      <section>
        <h2 class="rf-h2" id="posibilidades">${C?2:3}. Posibilidades (estimación orientativa)</h2>
        <p><strong>${o.c?Ma[o.c.nivel]:"No estimable"}</strong></p>
        <p>${S(c.procedimiento_texto,"Procedimiento no indicado")}</p>
        ${o.c?`<p>${i(o.c.explicacion)}</p>`:""}
        ${((T=o.c)==null?void 0:T.est)!=null&&o.c.max!=null?`<p>Puntos territoriales estimados: ${$(o.c.est)} de ${$(o.c.max)}</p>`:""}
        ${ia?ra("posibilidades",["Criterio territorial","Puntos"],ia):""}
        ${(G=o.c)!=null&&G.historico?`<p>${i(o.c.historico)}</p>`:""}
        <p><strong>${i(h.aviso)}</strong></p>
      </section>
      <section>
        <h2 class="rf-h2">${C?3:4}. Próximos pasos</h2>
        <p>${C?"El municipio no cumple algún requisito obligatorio: no conviene preparar la solicitud. Si cree que algún dato es incorrecto, contrástelo con las bases y con el dato oficial.":$a[z]}</p>
        ${!C&&c.proxima_estimada?`<p>Es una ayuda que se repite${c.edicion_anterior?` (edición anterior: BDNS ${i(c.edicion_anterior)})`:""}: la próxima edición se estima hacia <strong>${i(c.proxima_estimada)}</strong> (orientativo).</p>`:""}
        <ul>
          ${K?`<li><a href="${K}">Consultar las bases oficiales</a></li>`:"<li>Consulta las bases en la ficha BDNS.</li>"}
          ${Q?`<li><a href="${Q}">Abrir la ficha BDNS</a></li>`:""}
        </ul>
      </section>
      <div class="dictamen-acciones">
        <button class="rf-boton rf-boton--primario" id="imprimir" type="button">${M("file-text")} Imprimir o guardar en PDF</button>
        <button class="rf-boton rf-boton--secundario" id="copiar" type="button">Copiar enlace</button>
        <button class="rf-boton rf-boton--secundario" type="button" data-alta="${u}" data-titulo="${i(E)}" data-limite="${i((b==null?void 0:b.slice(0,10))??"")}">Añadir a mis oportunidades</button>
        <span role="status"></span>
        <a href="${Ba(m)}">Abrir Mis oportunidades</a>
        <button class="rf-boton rf-boton--secundario" type="button" data-borrador>Generar borrador de memoria</button>
        <span data-estado-borrador role="status"></span>
        ${sa}
        <span role="status" id="copia"></span>
      </div>
    </article>`,Fa(s,m),ka(s,m,u);const F=Array.from(s.querySelectorAll("[data-confirmacion]")),ea=s.querySelector("#confirmacion-completa"),x=s.querySelector("#estado-confirmaciones"),q=()=>{for(const a of F)a.checked=wa(a.dataset.confirmacion);ea&&(ea.hidden=I===0||F.filter(a=>a.hasAttribute("data-obligatorio")&&a.checked).length!==I)};if(x){for(const a of F)a.onchange=()=>{try{Aa(a.dataset.confirmacion,a.checked),x.textContent=""}catch{x.textContent="No se ha podido guardar lo marcado en este navegador."}q()};s.querySelector("#borrar-confirmaciones").onclick=()=>{try{Na(m),x.textContent="Se ha borrado lo marcado para este municipio."}catch{x.textContent="No se ha podido borrar lo marcado en este navegador."}q()},window.addEventListener("storage",q),window.addEventListener("pageshow",q),q()}s.querySelector("#imprimir").onclick=()=>window.print(),s.querySelector("#copiar").onclick=async()=>{const a=s.querySelector("#copia");try{await navigator.clipboard.writeText(location.href),a.textContent="Enlace copiado."}catch{a.textContent="Copia el enlace desde la barra de direcciones."}},va(s)}catch{Ra(s,"No se han podido cargar los datos del dictamen.",()=>void ca())}}ca();
