import{p as ya}from"./tema-DzFK5VS-.js";import{i as xa,r as Ca,c as qa,e as i,a as u,f as L,b as j,p as M,n as U,d as sa}from"./datos-PpBQ1M2R.js";import{e as Pa,c as Sa,a as wa,b as Da,d as Aa,g as Na,f as za}from"./elegibilidad--eSGp9Gx.js";import{c as Ea,p as Ia,a as Ra,e as Ba}from"./ui-BPk4FFqJ.js";import{f as Fa}from"./prioridad-BSq5-R0_.js";import{e as ka,a as La}from"./inteligencia-6_izm8nN.js";import{a as ja}from"./borrador-2lww33CI.js";import{c as Ma,i as O}from"./cabecera-uBn_TwrW.js";import"./simbolo-B9RpmjhV.js";const s=document.querySelector("#contenido"),da=new URLSearchParams(location.search),$=da.get("m")??"",m=da.get("c")??"",Ua=`./radar.html?m=${encodeURIComponent($)}`,la=`<a class="rf-boton rf-boton--secundario" href="${Ua}">Volver al radar</a>`;Ea("dictamen");Ia(n=>{location.href=n.tipo==="municipio"?`./radar.html?m=${encodeURIComponent(n.id)}`:`./diputacion.html?c=${encodeURIComponent(n.id)}`});const Oa={favorable:"Favorable",intermedia:"Intermedia",desfavorable:"Desfavorable",no_competitiva:"No competitiva",no_estimable:"No estimable"},Ta={cumple:"C",casi:"A",no:"N",sin_datos:"S"},D=(n,_="Sin datos")=>i(n||_),h=n=>n?`<small>${i(n)}</small>`:"",G=n=>n?`«${i(n)}»`:"Cita sin indicar",Ga=n=>n.length>180?`«${i(n.slice(0,180).replace(/\s+\S*$/,""))} […]»`:G(n);function ca(n,_,A){return`<div class="rf-tabla-documento" role="region" aria-labelledby="${n}" tabindex="0">
    <table><thead><tr>${_.map(N=>`<th scope="col">${N}</th>`).join("")}</tr></thead>
    <tbody>${A}</tbody></table></div>`}function T(){s.innerHTML=`<h1 class="rf-h1">Combinación no encontrada</h1><p>Abre un dictamen desde una oportunidad del radar o desde la tabla de municipios.</p>${la}`}async function pa(){var n,_,A,N,H,V;if(!/^\d{5}$/.test($)||!/^\d+$/.test(m)){T();return}Ra(s,"Cargando dictamen…");try{const ua=Pa($).then(a=>({datos:a}),a=>({fallo:a})),[y,ma,Z,g]=await Promise.all([xa(),Ca(),qa(),Sa()]),x=y.municipios.find(a=>a.codigo_ine===$),c=g.convocatorias[m];if(!x||!c){T();return}const z=await ua;if("fallo"in z)throw z.fallo;const o=z.datos[m];if(!o){T();return}const e=ma.por_convocatoria[m],d=Z.metadatos[m],t=Z.convocatorias.find(a=>a.numero===m),J=Object.entries(z.datos).filter(([a,r])=>a!==m&&r.prioridad&&(r.v==="puede"||r.v==="puede_si_confirma")).sort(([a,r],[p,w])=>w.prioridad.puntos-r.prioridad.puntos||a.localeCompare(p)).map(([a,r])=>{var p;return`<li><a href="./dictamen.html?m=${$}&amp;c=${encodeURIComponent(a)}">${i(((p=g.convocatorias[a])==null?void 0:p.titulo_corto)||a)}</a> · ${u(r.prioridad.puntos)}/100</li>`}).join(""),v=x.municipio,E=c.titulo_corto||(e==null?void 0:e.titulo_corto)||(e==null?void 0:e.titulo)||`Convocatoria ${m}`,$a=(e==null?void 0:e.organismo)||((n=d==null?void 0:d.organo)==null?void 0:n.nivel3)||((_=d==null?void 0:d.organo)==null?void 0:_.nivel2)||((A=d==null?void 0:d.organo)==null?void 0:A.nivel1),ba=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid"}).format(new Date),b=(e==null?void 0:e.fecha_fin)??(t==null?void 0:t.fecha_fin),K=(d==null?void 0:d.fecha_inicio)??(t==null?void 0:t.fecha_inicio),Q=(e==null?void 0:e.estado)??(t==null?void 0:t.estado)??"sin_datos",R=Q==="abierta"&&b&&b.slice(0,10)<ba?"cerrada":Q,fa={abierta:b?`Abierta hasta el ${L(b)}`:"Abierta · Fecha de cierre sin indicar",proxima:K?`Próxima · Abre el ${L(K)}`:"Próxima · Fecha de apertura sin indicar",cerrada:b?`Cerrada el ${L(b)}`:"Cerrada · Fecha de cierre sin indicar",sin_datos:"Plazo sin publicar"},va={abierta:"Revisa las bases y los requisitos pendientes. Si los cumples, presenta la solicitud dentro del plazo.",proxima:"Revisa las bases y prepara la documentación. Comprueba la fecha de apertura en la ficha BDNS.",cerrada:"El plazo de solicitud ha terminado: prepara la documentación para la próxima edición.",sin_datos:"Comprueba si el plazo está anunciado en las bases o en la ficha BDNS antes de preparar la solicitud."},W=j((N=t==null?void 0:t.url_bases)==null?void 0:N.replace(/\s+/g,"")),X=j(e==null?void 0:e.url_bdns)||j(t==null?void 0:t.url_bdns),Y=o.r.filter(([,a])=>a==="confirmar"),I=Y.filter(([,,a])=>a).length,C=`a «${E}»`,ha={puede:`${v} puede presentarse ${C}`,puede_si_confirma:`${v} puede presentarse ${C} si confirma ${I} ${I===1?"punto":"puntos"}`,casi:`${v} debe revisar los requisitos al límite para presentarse ${C}`,no_puede:`${v} no puede presentarse ${C}`,sin_datos:`Faltan datos para saber si ${v} puede presentarse ${C}`},B=o.r.map(([a,r,p,w,k,l])=>{if(!p||r==="confirmar"||r==="informativo"||r==="preparar")return"";const f=c.requisitos[a];return f?`<tr><th scope="row"><strong>${i(f.categoria_nombre)}</strong>${h(f.descripcion)}</th>
          <td>${G(f.cita)}${h(f.fuente_cita)}</td><td>${D(k)}${h(l)}</td>
          <td>${Ma(Ta[r],void 0,i(g.estados[r]))}
          ${h(w??g.explicaciones[f.categoria])}</td></tr>`:""}).join(""),aa=(a,r=!1)=>a.map(([p,,w,k])=>{const l=c.requisitos[p];if(!l)return"";const f=r?wa($,l):"";return`<li><label><input type="checkbox"${f?` data-confirmacion="${i(f)}"${w?" data-obligatorio":""}`:""}><span class="dictamen-casilla" aria-hidden="true"></span><span>
        <strong>${i(l.descripcion)}</strong>${h(l.acredita?`Acreditación: ${l.acredita}`:"Acreditación: consulte las bases")}
        ${l.cita?`<small>${Ga(l.cita)}${l.fuente_cita?` · ${i(l.fuente_cita)}`:""}</small>`:""}
        ${h(k??g.explicaciones[l.categoria])}</span></label></li>`}).join(""),oa=aa(Y,!0),ia=new Intl.ListFormat("es",{type:"conjunction"}).format(c.revisar??[]),q=o.v==="no_puede",ea=aa(o.r.filter(([,a])=>a==="preparar")),ta=(c.criterios??[]).map((a,r)=>{var p;return a.territorial?`<tr><th scope="row">${i(a.descripcion)}${a.cita?`<small>${G(a.cita)}</small>`:""}</th>
        <td>${((p=o.c)==null?void 0:p.puntos[r])==null?a.puntos_max==null?"—":`máx. ${u(a.puntos_max)} pts`:`${u(o.c.puntos[r])} de ${u(a.puntos_max)} pts`}</td></tr>`:""}).join(""),ga=M(y.fuentes.poblacion,void 0,U(Array.isArray(y.provincia.anyos)?y.provincia.anyos.at(-1):null)),na=U(x.deuda_viva_eur_hab),_a=o.cofinanciacion!=null&&o.cofinanciacion>0?na===null?"<p>Deuda viva por habitante sin datos.</p>":`<p>Deuda viva: ${u(na)} €/hab. — referencia para valorar la capacidad de cofinanciación; no es una certificación.
        ${h(M(y.fuentes.finanzas)+" · "+M(y.fuentes.poblacion,void 0,U(x.anyo_padron_deuda)))}</p>`:"";document.title=`Dictamen · ${v} · ${E}`,s.innerHTML=`<article>
      <p class="rf-overline">Dictamen de elegibilidad · ${i(v)} · INE ${$}</p>
      <h1 class="rf-h1">${i(E)}</h1>
      <p>BDNS ${m} · ${D($a,"Organismo sin indicar")}</p>
      <section class="dictamen-veredicto dictamen-veredicto--${o.v}" aria-labelledby="veredicto">
        <p class="dictamen-etiquetas">${Da(o.v,g.veredictos[o.v])}${R==="cerrada"?'<span class="rf-chip dictamen-plazo-cerrado">Plazo cerrado · próxima edición</span>':""}</p>
        <h2 class="rf-h2" id="veredicto">${i(ha[o.v])}</h2>
        <p>${i(o.m)}</p>
        ${Fa(o.prioridad)}
        ${J?`<details><summary>Otras oportunidades por prioridad</summary><ol>${J}</ol></details>`:""}
      </section>
      ${ia?`<p class="dictamen-aviso dictamen-aviso--revisar">${O("triangle-alert")} <span>Revisar en las bases: las dos lecturas automáticas no coinciden en ${i(ia)}. Compruébelo antes de decidir.</span></p>`:""}
      ${o.v==="puede_si_confirma"?`<div role="status"><p id="confirmacion-completa" class="dictamen-aviso dictamen-aviso--confirmado" hidden>${O("circle-check")} Con lo que ha confirmado, puede presentarse</p></div>`:""}
      <dl class="dictamen-datos">
        <div><dt>Plazo</dt><dd>${fa[R]}</dd></div>
        <div><dt>Importe de referencia por beneficiario</dt><dd>${u(o.importe_referencia===void 0?e==null?void 0:e.importe_ref_max:o.importe_referencia,sa)}</dd></div>
        <div><dt>Presupuesto total de la convocatoria</dt><dd>${u(t==null?void 0:t.presupuesto_total,sa)}</dd></div>
        <div><dt>Cofinanciación mínima identificada</dt><dd>${o.cofinanciacion==null?"Sin datos":u(o.cofinanciacion)+" %"}</dd></div>
        <div><dt>Finalidad</dt><dd>${D(t==null?void 0:t.finalidad)}</dd></div>
        <div><dt>Procedimiento</dt><dd>${D(c.procedimiento_texto,"Procedimiento no indicado")}</dd></div>
        <div><dt>Población del municipio</dt><dd>${u(x.poblacion)}${h(ga)}</dd></div>
      </dl>
      ${_a}
      <section>
        <h2 class="rf-h2" id="requisitos">1. Requisitos comprobados con datos oficiales</h2>
        ${B?'<p class="rf-pista-tabla rf-pista-tabla--requisitos">Desplaza la tabla para ver todas las columnas.</p>':""}
        ${B?ca("requisitos",["Requisito","Lo que exige la convocatoria","Dato del municipio","Resultado"],B):"<p>No hay requisitos obligatorios comprobados para esta combinación.</p>"}
      </section>
      ${q?"":`<section>
        <h2 class="rf-h2">2. Lo que debe confirmar el ayuntamiento</h2>
        ${oa?`<div class="dictamen-memoria">
          <p>Marcado en este navegador · se recuerda para todas las ayudas de ${i(v)}</p>
          <button id="borrar-confirmaciones" class="rf-boton rf-boton--secundario" type="button">Borrar lo marcado</button>
        </div>
        <p id="estado-confirmaciones" role="status"></p>
        <ul class="dictamen-lista">${oa}</ul>`:"<p>No constan puntos pendientes de confirmación.</p>"}
        ${ea?`<h3 class="dictamen-subseccion">2.1 Para preparar la solicitud</h3><ul class="dictamen-lista">${ea}</ul>`:""}
      </section>`}
      <section>
        <h2 class="rf-h2" id="posibilidades">${q?2:3}. Posibilidades (estimación orientativa)</h2>
        <p><strong>${o.c?Oa[o.c.nivel]:"No estimable"}</strong></p>
        <p>${D(c.procedimiento_texto,"Procedimiento no indicado")}</p>
        ${o.c?`<p>${i(o.c.explicacion)}</p>`:""}
        ${((H=o.c)==null?void 0:H.est)!=null&&o.c.max!=null?`<p>Puntos territoriales estimados: ${u(o.c.est)} de ${u(o.c.max)}</p>`:""}
        ${ta?ca("posibilidades",["Criterio territorial","Puntos"],ta):""}
        ${(V=o.c)!=null&&V.historico?`<p>${i(o.c.historico)}</p>`:""}
        <p><strong>${i(g.aviso)}</strong></p>
      </section>
      <section>
        <h2 class="rf-h2">${q?3:4}. Próximos pasos</h2>
        <p>${q?"El municipio no cumple algún requisito obligatorio: no conviene preparar la solicitud. Si cree que algún dato es incorrecto, contrástelo con las bases y con el dato oficial.":va[R]}</p>
        ${!q&&c.proxima_estimada?`<p>Es una ayuda que se repite${c.edicion_anterior?` (edición anterior: BDNS ${i(c.edicion_anterior)})`:""}: la próxima edición se estima hacia <strong>${i(c.proxima_estimada)}</strong> (orientativo).</p>`:""}
        <ul>
          ${W?`<li><a href="${W}">Consultar las bases oficiales</a></li>`:"<li>Consulta las bases en la ficha BDNS.</li>"}
          ${X?`<li><a href="${X}">Abrir la ficha BDNS</a></li>`:""}
        </ul>
      </section>
      <div class="dictamen-acciones">
        <button class="rf-boton rf-boton--primario" id="imprimir" type="button">${O("file-text")} Imprimir o guardar en PDF</button>
        <button class="rf-boton rf-boton--secundario" id="copiar" type="button">Copiar enlace</button>
        <button class="rf-boton rf-boton--secundario" type="button" data-alta="${m}" data-titulo="${i(E)}" data-limite="${i((b==null?void 0:b.slice(0,10))??"")}">Añadir a mis oportunidades</button>
        <span role="status"></span>
        <a href="${ka($)}">Abrir Mis oportunidades</a>
        <button class="rf-boton rf-boton--secundario" type="button" data-borrador>Generar borrador de memoria</button>
        <span data-estado-borrador role="status"></span>
        ${la}
        <span role="status" id="copia"></span>
      </div>
    </article>`,La(s,$),ja(s,$,m);const F=Array.from(s.querySelectorAll("[data-confirmacion]")),ra=s.querySelector("#confirmacion-completa"),P=s.querySelector("#estado-confirmaciones"),S=()=>{for(const a of F)a.checked=Aa(a.dataset.confirmacion);ra&&(ra.hidden=I===0||F.filter(a=>a.hasAttribute("data-obligatorio")&&a.checked).length!==I)};if(P){for(const a of F)a.onchange=()=>{try{Na(a.dataset.confirmacion,a.checked),P.textContent=""}catch{P.textContent="No se ha podido guardar lo marcado en este navegador."}S()};s.querySelector("#borrar-confirmaciones").onclick=()=>{try{za($),P.textContent="Se ha borrado lo marcado para este municipio."}catch{P.textContent="No se ha podido borrar lo marcado en este navegador."}S()},window.addEventListener("storage",S),window.addEventListener("pageshow",S),S()}s.querySelector("#imprimir").onclick=()=>window.print(),s.querySelector("#copiar").onclick=async()=>{const a=s.querySelector("#copia");try{await navigator.clipboard.writeText(location.href),a.textContent="Enlace copiado."}catch{a.textContent="Copia el enlace desde la barra de direcciones."}},ya(s)}catch{Ba(s,"No se han podido cargar los datos del dictamen.",()=>void pa())}}pa();
