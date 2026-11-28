import{p as ba}from"./tema-ClLoiGf1.js";import{i as fa,r as ha,c as va,f as F,e as L,a as i,b as $,p as ga,n as _a,d as ya}from"./datos-ufcRJXE3.js";import{c as xa,p as Ca,a as qa,e as Sa,b as Pa,d as wa,f as Na,g as Da,h as Aa,i as Ea,j as Ia}from"./elegibilidad-CNhAM_Y0.js";import{c as Ra,i as j}from"./cabecera-D2JcO8QC.js";import"./simbolo-B9RpmjhV.js";const d=document.querySelector("#contenido"),ta=new URLSearchParams(location.search),f=ta.get("m")??"",u=ta.get("c")??"",za=`./radar.html?m=${encodeURIComponent(f)}`,na=`<a class="rf-boton rf-boton--secundario" href="${za}">Volver al radar</a>`;xa("dictamen");Ca(t=>{location.href=t.tipo==="municipio"?`./radar.html?m=${encodeURIComponent(t.id)}`:`./diputacion.html?c=${encodeURIComponent(t.id)}`});const ka={favorable:"Favorable",intermedia:"Intermedia",desfavorable:"Desfavorable",no_competitiva:"No competitiva",no_estimable:"No estimable"},Ba={cumple:"C",casi:"A",no:"N",sin_datos:"S"},D=(t,h="Sin datos")=>i(t||h),b=t=>t?`<small>${i(t)}</small>`:"",T=t=>t?`«${i(t)}»`:"Cita sin indicar",Fa=t=>t.length>180?`«${i(t.slice(0,180).replace(/\s+\S*$/,""))} […]»`:T(t);function ia(t,h,S){return`<div class="rf-tabla-documento" role="region" aria-labelledby="${t}" tabindex="0">
    <table><thead><tr>${h.map(P=>`<th scope="col">${P}</th>`).join("")}</tr></thead>
    <tbody>${S}</tbody></table></div>`}function M(){d.innerHTML=`<h1 class="rf-h1">Combinación no encontrada</h1><p>Abre un dictamen desde una oportunidad del radar o desde la tabla de municipios.</p>${na}`}async function ra(){var t,h,S,P,U,H;if(!/^\d{5}$/.test(f)||!/^\d+$/.test(u)){M();return}qa(d,"Cargando dictamen…");try{const sa=Sa(f).then(a=>({datos:a}),a=>({fallo:a})),[w,ca,O,v]=await Promise.all([fa(),ha(),va(),Pa()]),A=w.municipios.find(a=>a.codigo_ine===f),r=v.convocatorias[u];if(!A||!r){M();return}const E=await sa;if("fallo"in E)throw E.fallo;const o=E.datos[u];if(!o){M();return}const e=ca.por_convocatoria[u],s=O.metadatos[u],n=O.convocatorias.find(a=>a.numero===u),m=A.municipio,I=r.titulo_corto||(e==null?void 0:e.titulo_corto)||(e==null?void 0:e.titulo)||`Convocatoria ${u}`,da=(e==null?void 0:e.organismo)||((t=s==null?void 0:s.organo)==null?void 0:t.nivel3)||((h=s==null?void 0:s.organo)==null?void 0:h.nivel2)||((S=s==null?void 0:s.organo)==null?void 0:S.nivel1),la=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid"}).format(new Date),g=(e==null?void 0:e.fecha_fin)??(n==null?void 0:n.fecha_fin),V=(s==null?void 0:s.fecha_inicio)??(n==null?void 0:n.fecha_inicio),Z=(e==null?void 0:e.estado)??(n==null?void 0:n.estado)??"sin_datos",R=Z==="abierta"&&g&&g.slice(0,10)<la?"cerrada":Z,pa={abierta:g?`Abierta hasta el ${F(g)}`:"Abierta · Fecha de cierre sin indicar",proxima:V?`Próxima · Abre el ${F(V)}`:"Próxima · Fecha de apertura sin indicar",cerrada:g?`Cerrada el ${F(g)}`:"Cerrada · Fecha de cierre sin indicar",sin_datos:"Plazo sin publicar"},ma={abierta:"Revisa las bases y los requisitos pendientes. Si los cumples, presenta la solicitud dentro del plazo.",proxima:"Revisa las bases y prepara la documentación. Comprueba la fecha de apertura en la ficha BDNS.",cerrada:"El plazo de solicitud ha terminado: prepara la documentación para la próxima edición.",sin_datos:"Comprueba si el plazo está anunciado en las bases o en la ficha BDNS antes de preparar la solicitud."},G=L((P=n==null?void 0:n.url_bases)==null?void 0:P.replace(/\s+/g,"")),J=L(e==null?void 0:e.url_bdns)||L(n==null?void 0:n.url_bdns),K=o.r.filter(([,a])=>a==="confirmar"),N=K.filter(([,,a])=>a).length,y=`a «${I}»`,ua={puede:`${m} puede presentarse ${y}`,puede_si_confirma:`${m} puede presentarse ${y} si confirma ${N} ${N===1?"punto":"puntos"}`,casi:`${m} debe revisar los requisitos al límite para presentarse ${y}`,no_puede:`${m} no puede presentarse ${y}`,sin_datos:`Faltan datos para saber si ${m} puede presentarse ${y}`},Q=o.r.map(([a,l,_,k,B,c])=>{if(!_||l==="confirmar"||l==="informativo"||l==="preparar")return"";const p=r.requisitos[a];return p?`<tr><th scope="row"><strong>${i(p.categoria_nombre)}</strong>${b(p.descripcion)}</th>
          <td>${T(p.cita)}${b(p.fuente_cita)}</td><td>${D(B)}${b(c)}</td>
          <td>${Ra(Ba[l],void 0,i(v.estados[l]))}
          ${b(k??v.explicaciones[p.categoria])}</td></tr>`:""}).join(""),W=(a,l=!1)=>a.map(([_,,k,B])=>{const c=r.requisitos[_];if(!c)return"";const p=l?wa(f,c):"";return`<li><label><input type="checkbox"${p?` data-confirmacion="${i(p)}"${k?" data-obligatorio":""}`:""}><span class="dictamen-casilla" aria-hidden="true"></span><span>
        <strong>${i(c.descripcion)}</strong>${b(c.acredita?`Acreditación: ${c.acredita}`:"Acreditación: consulte las bases")}
        ${c.cita?`<small>${Fa(c.cita)}${c.fuente_cita?` · ${i(c.fuente_cita)}`:""}</small>`:""}
        ${b(B??v.explicaciones[c.categoria])}</span></label></li>`}).join(""),X=W(K,!0),Y=new Intl.ListFormat("es",{type:"conjunction"}).format(r.revisar??[]),x=o.v==="no_puede",aa=W(o.r.filter(([,a])=>a==="preparar")),oa=(r.criterios??[]).map((a,l)=>{var _;return a.territorial?`<tr><th scope="row">${i(a.descripcion)}${a.cita?`<small>${T(a.cita)}</small>`:""}</th>
        <td>${((_=o.c)==null?void 0:_.puntos[l])==null?a.puntos_max==null?"—":`máx. ${$(a.puntos_max)} pts`:`${$(o.c.puntos[l])} de ${$(a.puntos_max)} pts`}</td></tr>`:""}).join(""),$a=ga(w.fuentes.poblacion,void 0,_a(Array.isArray(w.provincia.anyos)?w.provincia.anyos.at(-1):null));document.title=`Dictamen · ${m} · ${I}`,d.innerHTML=`<article>
      <p class="rf-overline">Dictamen de elegibilidad · ${i(m)} · INE ${f}</p>
      <h1 class="rf-h1">${i(I)}</h1>
      <p>BDNS ${u} · ${D(da,"Organismo sin indicar")}</p>
      <dl class="dictamen-datos">
        <div><dt>Plazo</dt><dd>${pa[R]}</dd></div>
        <div><dt>Importe máximo por beneficiario</dt><dd>${$(e==null?void 0:e.importe_ref_max,ya)}</dd></div>
        <div><dt>Procedimiento</dt><dd>${D(r.procedimiento_texto,"Procedimiento no indicado")}</dd></div>
        <div><dt>Población del municipio</dt><dd>${$(A.poblacion)}${b($a)}</dd></div>
      </dl>
      <section class="dictamen-veredicto dictamen-veredicto--${o.v}" aria-labelledby="veredicto">
        <p class="dictamen-etiquetas">${Na(o.v,v.veredictos[o.v])}${R==="cerrada"?'<span class="rf-chip dictamen-plazo-cerrado">Plazo cerrado · próxima edición</span>':""}</p>
        <h2 class="rf-h2" id="veredicto">${i(ua[o.v])}</h2>
        <p>${i(o.m)}</p>
      </section>
      ${Y?`<p class="dictamen-aviso dictamen-aviso--revisar">${j("triangle-alert")} <span>Revisar en las bases: las dos lecturas automáticas no coinciden en ${i(Y)}. Compruébelo antes de decidir.</span></p>`:""}
      ${o.v==="puede_si_confirma"?`<div role="status"><p id="confirmacion-completa" class="dictamen-aviso dictamen-aviso--confirmado" hidden>${j("circle-check")} Con lo que ha confirmado, puede presentarse</p></div>`:""}
      <section>
        <h2 class="rf-h2" id="requisitos">1. Requisitos comprobados con datos oficiales</h2>
        ${Q?ia("requisitos",["Requisito","Lo que exige la convocatoria","Dato del municipio","Resultado"],Q):"<p>No hay requisitos obligatorios comprobados para esta combinación.</p>"}
      </section>
      ${x?"":`<section>
        <h2 class="rf-h2">2. Lo que debe confirmar el ayuntamiento</h2>
        ${X?`<div class="dictamen-memoria">
          <p>Marcado en este navegador · se recuerda para todas las ayudas de ${i(m)}</p>
          <button id="borrar-confirmaciones" class="rf-boton rf-boton--secundario" type="button">Borrar lo marcado</button>
        </div>
        <p id="estado-confirmaciones" role="status"></p>
        <ul class="dictamen-lista">${X}</ul>`:"<p>No constan puntos pendientes de confirmación.</p>"}
        ${aa?`<h3 class="dictamen-subseccion">2.1 Para preparar la solicitud</h3><ul class="dictamen-lista">${aa}</ul>`:""}
      </section>`}
      <section>
        <h2 class="rf-h2" id="posibilidades">${x?2:3}. Posibilidades (estimación orientativa)</h2>
        <p><strong>${o.c?ka[o.c.nivel]:"No estimable"}</strong></p>
        <p>${D(r.procedimiento_texto,"Procedimiento no indicado")}</p>
        ${o.c?`<p>${i(o.c.explicacion)}</p>`:""}
        ${((U=o.c)==null?void 0:U.est)!=null&&o.c.max!=null?`<p>Puntos territoriales estimados: ${$(o.c.est)} de ${$(o.c.max)}</p>`:""}
        ${oa?ia("posibilidades",["Criterio territorial","Puntos"],oa):""}
        ${(H=o.c)!=null&&H.historico?`<p>${i(o.c.historico)}</p>`:""}
        <p><strong>${i(v.aviso)}</strong></p>
      </section>
      <section>
        <h2 class="rf-h2">${x?3:4}. Próximos pasos</h2>
        <p>${x?"El municipio no cumple algún requisito obligatorio: no conviene preparar la solicitud. Si cree que algún dato es incorrecto, contrástelo con las bases y con el dato oficial.":ma[R]}</p>
        ${!x&&r.proxima_estimada?`<p>Es una ayuda que se repite${r.edicion_anterior?` (edición anterior: BDNS ${i(r.edicion_anterior)})`:""}: la próxima edición se estima hacia <strong>${i(r.proxima_estimada)}</strong> (orientativo).</p>`:""}
        <ul>
          ${G?`<li><a href="${G}">Consultar las bases oficiales</a></li>`:"<li>Consulta las bases en la ficha BDNS.</li>"}
          ${J?`<li><a href="${J}">Abrir la ficha BDNS</a></li>`:""}
        </ul>
      </section>
      <div class="dictamen-acciones">
        <button class="rf-boton rf-boton--primario" id="imprimir" type="button">${j("file-text")} Imprimir o guardar en PDF</button>
        <button class="rf-boton rf-boton--secundario" id="copiar" type="button">Copiar enlace</button>
        ${na}
        <span role="status" id="copia"></span>
      </div>
    </article>`;const z=Array.from(d.querySelectorAll("[data-confirmacion]")),ea=d.querySelector("#confirmacion-completa"),C=d.querySelector("#estado-confirmaciones"),q=()=>{for(const a of z)a.checked=Da(a.dataset.confirmacion);ea&&(ea.hidden=N===0||z.filter(a=>a.hasAttribute("data-obligatorio")&&a.checked).length!==N)};if(C){for(const a of z)a.onchange=()=>{try{Aa(a.dataset.confirmacion,a.checked),C.textContent=""}catch{C.textContent="No se ha podido guardar lo marcado en este navegador."}q()};d.querySelector("#borrar-confirmaciones").onclick=()=>{try{Ea(f),C.textContent="Se ha borrado lo marcado para este municipio."}catch{C.textContent="No se ha podido borrar lo marcado en este navegador."}q()},window.addEventListener("storage",q),window.addEventListener("pageshow",q),q()}d.querySelector("#imprimir").onclick=()=>window.print(),d.querySelector("#copiar").onclick=async()=>{const a=d.querySelector("#copia");try{await navigator.clipboard.writeText(location.href),a.textContent="Enlace copiado."}catch{a.textContent="Copia el enlace desde la barra de direcciones."}},ba(d)}catch{Ia(d,"No se han podido cargar los datos del dictamen.",()=>void ra())}}ra();
