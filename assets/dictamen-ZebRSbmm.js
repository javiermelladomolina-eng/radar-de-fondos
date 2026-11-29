import{p as ha}from"./tema-ClLoiGf1.js";import{i as va,r as ga,c as _a,e as i,a as $,f as j,b as k,p as ya,n as Ca,d as ta}from"./datos-PpBQ1M2R.js";import{c as xa,p as qa,a as Pa,e as Sa,b as wa,d as Aa,f as Na,g as Da,h as Ea,i as Ia,j as Ra}from"./elegibilidad-BQURYbw0.js";import{f as za}from"./prioridad-BSq5-R0_.js";import{e as Ba,a as Fa}from"./inteligencia-Nxqp7z7H.js";import{a as ja}from"./borrador-_VQvWRGD.js";import{c as ka,i as L}from"./cabecera-D2JcO8QC.js";import"./simbolo-B9RpmjhV.js";const s=document.querySelector("#contenido"),na=new URLSearchParams(location.search),m=na.get("m")??"",u=na.get("c")??"",La=`./radar.html?m=${encodeURIComponent(m)}`,sa=`<a class="rf-boton rf-boton--secundario" href="${La}">Volver al radar</a>`;xa("dictamen");qa(r=>{location.href=r.tipo==="municipio"?`./radar.html?m=${encodeURIComponent(r.id)}`:`./diputacion.html?c=${encodeURIComponent(r.id)}`});const Ma={favorable:"Favorable",intermedia:"Intermedia",desfavorable:"Desfavorable",no_competitiva:"No competitiva",no_estimable:"No estimable"},Ua={cumple:"C",casi:"A",no:"N",sin_datos:"S"},S=(r,_="Sin datos")=>i(r||_),g=r=>r?`<small>${i(r)}</small>`:"",U=r=>r?`«${i(r)}»`:"Cita sin indicar",Oa=r=>r.length>180?`«${i(r.slice(0,180).replace(/\s+\S*$/,""))} […]»`:U(r);function ra(r,_,w){return`<div class="rf-tabla-documento" role="region" aria-labelledby="${r}" tabindex="0">
    <table><thead><tr>${_.map(A=>`<th scope="col">${A}</th>`).join("")}</tr></thead>
    <tbody>${w}</tbody></table></div>`}function M(){s.innerHTML=`<h1 class="rf-h1">Combinación no encontrada</h1><p>Abre un dictamen desde una oportunidad del radar o desde la tabla de municipios.</p>${sa}`}async function ca(){var r,_,w,A,O,T;if(!/^\d{5}$/.test(m)||!/^\d+$/.test(u)){M();return}Pa(s,"Cargando dictamen…");try{const da=Sa(m).then(a=>({datos:a}),a=>({fallo:a})),[N,la,G,v]=await Promise.all([va(),ga(),_a(),wa()]),R=N.municipios.find(a=>a.codigo_ine===m),c=v.convocatorias[u];if(!R||!c){M();return}const D=await da;if("fallo"in D)throw D.fallo;const o=D.datos[u];if(!o){M();return}const e=la.por_convocatoria[u],d=G.metadatos[u],t=G.convocatorias.find(a=>a.numero===u),H=Object.entries(D.datos).filter(([a,n])=>a!==u&&n.prioridad&&(n.v==="puede"||n.v==="puede_si_confirma")).sort(([a,n],[p,P])=>P.prioridad.puntos-n.prioridad.puntos||a.localeCompare(p)).map(([a,n])=>{var p;return`<li><a href="./dictamen.html?m=${m}&amp;c=${encodeURIComponent(a)}">${i(((p=v.convocatorias[a])==null?void 0:p.titulo_corto)||a)}</a> · ${$(n.prioridad.puntos)}/100</li>`}).join(""),h=R.municipio,E=c.titulo_corto||(e==null?void 0:e.titulo_corto)||(e==null?void 0:e.titulo)||`Convocatoria ${u}`,pa=(e==null?void 0:e.organismo)||((r=d==null?void 0:d.organo)==null?void 0:r.nivel3)||((_=d==null?void 0:d.organo)==null?void 0:_.nivel2)||((w=d==null?void 0:d.organo)==null?void 0:w.nivel1),ua=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid"}).format(new Date),b=(e==null?void 0:e.fecha_fin)??(t==null?void 0:t.fecha_fin),V=(d==null?void 0:d.fecha_inicio)??(t==null?void 0:t.fecha_inicio),Z=(e==null?void 0:e.estado)??(t==null?void 0:t.estado)??"sin_datos",z=Z==="abierta"&&b&&b.slice(0,10)<ua?"cerrada":Z,ma={abierta:b?`Abierta hasta el ${j(b)}`:"Abierta · Fecha de cierre sin indicar",proxima:V?`Próxima · Abre el ${j(V)}`:"Próxima · Fecha de apertura sin indicar",cerrada:b?`Cerrada el ${j(b)}`:"Cerrada · Fecha de cierre sin indicar",sin_datos:"Plazo sin publicar"},$a={abierta:"Revisa las bases y los requisitos pendientes. Si los cumples, presenta la solicitud dentro del plazo.",proxima:"Revisa las bases y prepara la documentación. Comprueba la fecha de apertura en la ficha BDNS.",cerrada:"El plazo de solicitud ha terminado: prepara la documentación para la próxima edición.",sin_datos:"Comprueba si el plazo está anunciado en las bases o en la ficha BDNS antes de preparar la solicitud."},J=k((A=t==null?void 0:t.url_bases)==null?void 0:A.replace(/\s+/g,"")),K=k(e==null?void 0:e.url_bdns)||k(t==null?void 0:t.url_bdns),Q=o.r.filter(([,a])=>a==="confirmar"),I=Q.filter(([,,a])=>a).length,y=`a «${E}»`,ba={puede:`${h} puede presentarse ${y}`,puede_si_confirma:`${h} puede presentarse ${y} si confirma ${I} ${I===1?"punto":"puntos"}`,casi:`${h} debe revisar los requisitos al límite para presentarse ${y}`,no_puede:`${h} no puede presentarse ${y}`,sin_datos:`Faltan datos para saber si ${h} puede presentarse ${y}`},W=o.r.map(([a,n,p,P,F,l])=>{if(!p||n==="confirmar"||n==="informativo"||n==="preparar")return"";const f=c.requisitos[a];return f?`<tr><th scope="row"><strong>${i(f.categoria_nombre)}</strong>${g(f.descripcion)}</th>
          <td>${U(f.cita)}${g(f.fuente_cita)}</td><td>${S(F)}${g(l)}</td>
          <td>${ka(Ua[n],void 0,i(v.estados[n]))}
          ${g(P??v.explicaciones[f.categoria])}</td></tr>`:""}).join(""),X=(a,n=!1)=>a.map(([p,,P,F])=>{const l=c.requisitos[p];if(!l)return"";const f=n?Aa(m,l):"";return`<li><label><input type="checkbox"${f?` data-confirmacion="${i(f)}"${P?" data-obligatorio":""}`:""}><span class="dictamen-casilla" aria-hidden="true"></span><span>
        <strong>${i(l.descripcion)}</strong>${g(l.acredita?`Acreditación: ${l.acredita}`:"Acreditación: consulte las bases")}
        ${l.cita?`<small>${Oa(l.cita)}${l.fuente_cita?` · ${i(l.fuente_cita)}`:""}</small>`:""}
        ${g(F??v.explicaciones[l.categoria])}</span></label></li>`}).join(""),Y=X(Q,!0),aa=new Intl.ListFormat("es",{type:"conjunction"}).format(c.revisar??[]),C=o.v==="no_puede",oa=X(o.r.filter(([,a])=>a==="preparar")),ia=(c.criterios??[]).map((a,n)=>{var p;return a.territorial?`<tr><th scope="row">${i(a.descripcion)}${a.cita?`<small>${U(a.cita)}</small>`:""}</th>
        <td>${((p=o.c)==null?void 0:p.puntos[n])==null?a.puntos_max==null?"—":`máx. ${$(a.puntos_max)} pts`:`${$(o.c.puntos[n])} de ${$(a.puntos_max)} pts`}</td></tr>`:""}).join(""),fa=ya(N.fuentes.poblacion,void 0,Ca(Array.isArray(N.provincia.anyos)?N.provincia.anyos.at(-1):null));document.title=`Dictamen · ${h} · ${E}`,s.innerHTML=`<article>
      <p class="rf-overline">Dictamen de elegibilidad · ${i(h)} · INE ${m}</p>
      <h1 class="rf-h1">${i(E)}</h1>
      <p>BDNS ${u} · ${S(pa,"Organismo sin indicar")}</p>
      <dl class="dictamen-datos">
        <div><dt>Plazo</dt><dd>${ma[z]}</dd></div>
        <div><dt>Importe de referencia por beneficiario</dt><dd>${$(o.importe_referencia===void 0?e==null?void 0:e.importe_ref_max:o.importe_referencia,ta)}</dd></div>
        <div><dt>Presupuesto total de la convocatoria</dt><dd>${$(t==null?void 0:t.presupuesto_total,ta)}</dd></div>
        <div><dt>Cofinanciación mínima identificada</dt><dd>${o.cofinanciacion==null?"Sin datos":$(o.cofinanciacion)+" %"}</dd></div>
        <div><dt>Finalidad</dt><dd>${S(t==null?void 0:t.finalidad)}</dd></div>
        <div><dt>Procedimiento</dt><dd>${S(c.procedimiento_texto,"Procedimiento no indicado")}</dd></div>
        <div><dt>Población del municipio</dt><dd>${$(R.poblacion)}${g(fa)}</dd></div>
      </dl>
      <section class="dictamen-veredicto dictamen-veredicto--${o.v}" aria-labelledby="veredicto">
        <p class="dictamen-etiquetas">${Na(o.v,v.veredictos[o.v])}${z==="cerrada"?'<span class="rf-chip dictamen-plazo-cerrado">Plazo cerrado · próxima edición</span>':""}</p>
        ${za(o.prioridad)}
        ${H?`<details><summary>Otras oportunidades por prioridad</summary><ol>${H}</ol></details>`:""}
        <h2 class="rf-h2" id="veredicto">${i(ba[o.v])}</h2>
        <p>${i(o.m)}</p>
      </section>
      ${aa?`<p class="dictamen-aviso dictamen-aviso--revisar">${L("triangle-alert")} <span>Revisar en las bases: las dos lecturas automáticas no coinciden en ${i(aa)}. Compruébelo antes de decidir.</span></p>`:""}
      ${o.v==="puede_si_confirma"?`<div role="status"><p id="confirmacion-completa" class="dictamen-aviso dictamen-aviso--confirmado" hidden>${L("circle-check")} Con lo que ha confirmado, puede presentarse</p></div>`:""}
      <section>
        <h2 class="rf-h2" id="requisitos">1. Requisitos comprobados con datos oficiales</h2>
        ${W?ra("requisitos",["Requisito","Lo que exige la convocatoria","Dato del municipio","Resultado"],W):"<p>No hay requisitos obligatorios comprobados para esta combinación.</p>"}
      </section>
      ${C?"":`<section>
        <h2 class="rf-h2">2. Lo que debe confirmar el ayuntamiento</h2>
        ${Y?`<div class="dictamen-memoria">
          <p>Marcado en este navegador · se recuerda para todas las ayudas de ${i(h)}</p>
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
        ${((O=o.c)==null?void 0:O.est)!=null&&o.c.max!=null?`<p>Puntos territoriales estimados: ${$(o.c.est)} de ${$(o.c.max)}</p>`:""}
        ${ia?ra("posibilidades",["Criterio territorial","Puntos"],ia):""}
        ${(T=o.c)!=null&&T.historico?`<p>${i(o.c.historico)}</p>`:""}
        <p><strong>${i(v.aviso)}</strong></p>
      </section>
      <section>
        <h2 class="rf-h2">${C?3:4}. Próximos pasos</h2>
        <p>${C?"El municipio no cumple algún requisito obligatorio: no conviene preparar la solicitud. Si cree que algún dato es incorrecto, contrástelo con las bases y con el dato oficial.":$a[z]}</p>
        ${!C&&c.proxima_estimada?`<p>Es una ayuda que se repite${c.edicion_anterior?` (edición anterior: BDNS ${i(c.edicion_anterior)})`:""}: la próxima edición se estima hacia <strong>${i(c.proxima_estimada)}</strong> (orientativo).</p>`:""}
        <ul>
          ${J?`<li><a href="${J}">Consultar las bases oficiales</a></li>`:"<li>Consulta las bases en la ficha BDNS.</li>"}
          ${K?`<li><a href="${K}">Abrir la ficha BDNS</a></li>`:""}
        </ul>
      </section>
      <div class="dictamen-acciones">
        <button class="rf-boton rf-boton--primario" id="imprimir" type="button">${L("file-text")} Imprimir o guardar en PDF</button>
        <button class="rf-boton rf-boton--secundario" id="copiar" type="button">Copiar enlace</button>
        <button class="rf-boton rf-boton--secundario" type="button" data-alta="${u}" data-titulo="${i(E)}" data-limite="${i((b==null?void 0:b.slice(0,10))??"")}">Añadir a mis oportunidades</button>
        <span role="status"></span>
        <a href="${Ba(m)}">Abrir Mis oportunidades</a>
        <button class="rf-boton rf-boton--secundario" type="button" data-borrador>Generar borrador de memoria</button>
        <span data-estado-borrador role="status"></span>
        ${sa}
        <span role="status" id="copia"></span>
      </div>
    </article>`,Fa(s,m),ja(s,m,u);const B=Array.from(s.querySelectorAll("[data-confirmacion]")),ea=s.querySelector("#confirmacion-completa"),x=s.querySelector("#estado-confirmaciones"),q=()=>{for(const a of B)a.checked=Da(a.dataset.confirmacion);ea&&(ea.hidden=I===0||B.filter(a=>a.hasAttribute("data-obligatorio")&&a.checked).length!==I)};if(x){for(const a of B)a.onchange=()=>{try{Ea(a.dataset.confirmacion,a.checked),x.textContent=""}catch{x.textContent="No se ha podido guardar lo marcado en este navegador."}q()};s.querySelector("#borrar-confirmaciones").onclick=()=>{try{Ia(m),x.textContent="Se ha borrado lo marcado para este municipio."}catch{x.textContent="No se ha podido borrar lo marcado en este navegador."}q()},window.addEventListener("storage",q),window.addEventListener("pageshow",q),q()}s.querySelector("#imprimir").onclick=()=>window.print(),s.querySelector("#copiar").onclick=async()=>{const a=s.querySelector("#copia");try{await navigator.clipboard.writeText(location.href),a.textContent="Enlace copiado."}catch{a.textContent="Copia el enlace desde la barra de direcciones."}},ha(s)}catch{Ra(s,"No se han podido cargar los datos del dictamen.",()=>void ca())}}ca();
