import{p as da}from"./tema-ClLoiGf1.js";import{i as la,r as pa,c as ua,f as E,e as I,a as t,b as m,p as ma,n as $a,d as ba}from"./datos-hy_Y79gr.js";import{c as ha,p as fa,a as va,e as ga,b as _a,d as xa,f as ya}from"./elegibilidad-DuHEJW03.js";import{c as Pa,i as qa}from"./cabecera-D2JcO8QC.js";import"./simbolo-B9RpmjhV.js";const p=document.querySelector("#contenido"),Q=new URLSearchParams(location.search),y=Q.get("m")??"",l=Q.get("c")??"",Ca=`./radar.html?m=${encodeURIComponent(y)}`,W=`<a class="rf-boton rf-boton--secundario" href="${Ca}">Volver al radar</a>`;ha("dictamen");fa(e=>{location.href=e.tipo==="municipio"?`./radar.html?m=${encodeURIComponent(e.id)}`:`./diputacion.html?c=${encodeURIComponent(e.id)}`});const Sa={favorable:"Favorable",intermedia:"Intermedia",desfavorable:"Desfavorable",no_competitiva:"No competitiva",no_estimable:"No estimable"},Da={cumple:"C",casi:"A",no:"N",sin_datos:"S"},S=(e,b="Sin datos")=>t(e||b),$=e=>e?`<small>${t(e)}</small>`:"",z=e=>e?`«${t(e)}»`:"Cita sin indicar",Na=e=>e.length>180?`«${t(e.slice(0,180).replace(/\s+\S*$/,""))} […]»`:z(e);function K(e,b,P){return`<div class="rf-tabla-documento" role="region" aria-labelledby="${e}" tabindex="0">
    <table><thead><tr>${b.map(q=>`<th scope="col">${q}</th>`).join("")}</tr></thead>
    <tbody>${P}</tbody></table></div>`}function R(){p.innerHTML=`<h1 class="rf-h1">Combinación no encontrada</h1><p>Abre un dictamen desde una oportunidad del radar o desde la tabla de municipios.</p>${W}`}async function X(){var e,b,P,q,B,F;if(!/^\d{5}$/.test(y)||!/^\d+$/.test(l)){R();return}va(p,"Cargando dictamen…");try{const Y=ga(y).then(a=>({datos:a}),a=>({fallo:a})),[C,aa,L,h]=await Promise.all([la(),pa(),ua(),_a()]),D=C.municipios.find(a=>a.codigo_ine===y),r=h.convocatorias[l];if(!D||!r){R();return}const N=await Y;if("fallo"in N)throw N.fallo;const i=N.datos[l];if(!i){R();return}const o=aa.por_convocatoria[l],s=L.metadatos[l],n=L.convocatorias.find(a=>a.numero===l),u=D.municipio,w=r.titulo_corto||(o==null?void 0:o.titulo_corto)||(o==null?void 0:o.titulo)||`Convocatoria ${l}`,ia=(o==null?void 0:o.organismo)||((e=s==null?void 0:s.organo)==null?void 0:e.nivel3)||((b=s==null?void 0:s.organo)==null?void 0:b.nivel2)||((P=s==null?void 0:s.organo)==null?void 0:P.nivel1),oa=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid"}).format(new Date),f=(o==null?void 0:o.fecha_fin)??(n==null?void 0:n.fecha_fin),j=(s==null?void 0:s.fecha_inicio)??(n==null?void 0:n.fecha_inicio),M=(o==null?void 0:o.estado)??(n==null?void 0:n.estado)??"sin_datos",A=M==="abierta"&&f&&f.slice(0,10)<oa?"cerrada":M,ea={abierta:f?`Abierta hasta el ${E(f)}`:"Abierta · Fecha de cierre sin indicar",proxima:j?`Próxima · Abre el ${E(j)}`:"Próxima · Fecha de apertura sin indicar",cerrada:f?`Cerrada el ${E(f)}`:"Cerrada · Fecha de cierre sin indicar",sin_datos:"Plazo sin publicar"},ta={abierta:"Revisa las bases y los requisitos pendientes. Si los cumples, presenta la solicitud dentro del plazo.",proxima:"Revisa las bases y prepara la documentación. Comprueba la fecha de apertura en la ficha BDNS.",cerrada:"El plazo de solicitud ha terminado: prepara la documentación para la próxima edición.",sin_datos:"Comprueba si el plazo está anunciado en las bases o en la ficha BDNS antes de preparar la solicitud."},T=I((q=n==null?void 0:n.url_bases)==null?void 0:q.replace(/\s+/g,"")),U=I(o==null?void 0:o.url_bdns)||I(n==null?void 0:n.url_bdns),k=i.r.filter(([,a])=>a==="confirmar"),H=k.filter(([,,a])=>a).length,_=`a «${w}»`,na={puede:`${u} puede presentarse ${_}`,puede_si_confirma:`${u} puede presentarse ${_} si confirma ${H} ${H===1?"punto":"puntos"}`,casi:`${u} debe revisar los requisitos al límite para presentarse ${_}`,no_puede:`${u} no puede presentarse ${_}`,sin_datos:`Faltan datos para saber si ${u} puede presentarse ${_}`},O=i.r.map(([a,d,v,c,ra,ca])=>{if(!v||d==="confirmar"||d==="informativo"||d==="preparar")return"";const g=r.requisitos[a];return g?`<tr><th scope="row"><strong>${t(g.categoria_nombre)}</strong>${$(g.descripcion)}</th>
          <td>${z(g.cita)}${$(g.fuente_cita)}</td><td>${S(ra)}${$(ca)}</td>
          <td>${Pa(Da[d],void 0,t(h.estados[d]))}
          ${$(c??h.explicaciones[g.categoria])}</td></tr>`:""}).join(""),V=a=>a.map(([d,,,v])=>{const c=r.requisitos[d];return c?`<li><label><input type="checkbox"><span class="dictamen-casilla" aria-hidden="true"></span><span>
        <strong>${t(c.descripcion)}</strong>${$(c.acredita?`Acreditación: ${c.acredita}`:"Acreditación: consulte las bases")}
        ${c.cita?`<small>${Na(c.cita)}${c.fuente_cita?` · ${t(c.fuente_cita)}`:""}</small>`:""}
        ${$(v??h.explicaciones[c.categoria])}</span></label></li>`:""}).join(""),Z=V(k),x=i.v==="no_puede",G=V(i.r.filter(([,a])=>a==="preparar")),J=(r.criterios??[]).map((a,d)=>{var v;return a.territorial?`<tr><th scope="row">${t(a.descripcion)}${a.cita?`<small>${z(a.cita)}</small>`:""}</th>
        <td>${((v=i.c)==null?void 0:v.puntos[d])==null?a.puntos_max==null?"—":`máx. ${m(a.puntos_max)} pts`:`${m(i.c.puntos[d])} de ${m(a.puntos_max)} pts`}</td></tr>`:""}).join(""),sa=ma(C.fuentes.poblacion,void 0,$a(Array.isArray(C.provincia.anyos)?C.provincia.anyos.at(-1):null));document.title=`Dictamen · ${u} · ${w}`,p.innerHTML=`<article>
      <p class="rf-overline">Dictamen de elegibilidad · ${t(u)} · INE ${y}</p>
      <h1 class="rf-h1">${t(w)}</h1>
      <p>BDNS ${l} · ${S(ia,"Organismo sin indicar")}</p>
      <dl class="dictamen-datos">
        <div><dt>Plazo</dt><dd>${ea[A]}</dd></div>
        <div><dt>Importe máximo por beneficiario</dt><dd>${m(o==null?void 0:o.importe_ref_max,ba)}</dd></div>
        <div><dt>Procedimiento</dt><dd>${S(r.procedimiento_texto,"Procedimiento no indicado")}</dd></div>
        <div><dt>Población del municipio</dt><dd>${m(D.poblacion)}${$(sa)}</dd></div>
      </dl>
      <section class="dictamen-veredicto dictamen-veredicto--${i.v}" aria-labelledby="veredicto">
        <p class="dictamen-etiquetas">${xa(i.v,h.veredictos[i.v])}${A==="cerrada"?'<span class="rf-chip dictamen-plazo-cerrado">Plazo cerrado · próxima edición</span>':""}</p>
        <h2 class="rf-h2" id="veredicto">${t(na[i.v])}</h2>
        <p>${t(i.m)}</p>
      </section>
      <section>
        <h2 class="rf-h2" id="requisitos">1. Requisitos comprobados con datos oficiales</h2>
        ${O?K("requisitos",["Requisito","Lo que exige la convocatoria","Dato del municipio","Resultado"],O):"<p>No hay requisitos obligatorios comprobados para esta combinación.</p>"}
      </section>
      ${x?"":`<section>
        <h2 class="rf-h2">2. Lo que debe confirmar el ayuntamiento</h2>
        ${Z?`<ul class="dictamen-lista">${Z}</ul>`:"<p>No constan puntos pendientes de confirmación.</p>"}
        ${G?`<h3 class="dictamen-subseccion">2.1 Para preparar la solicitud</h3><ul class="dictamen-lista">${G}</ul>`:""}
      </section>`}
      <section>
        <h2 class="rf-h2" id="posibilidades">${x?2:3}. Posibilidades (estimación orientativa)</h2>
        <p><strong>${i.c?Sa[i.c.nivel]:"No estimable"}</strong></p>
        <p>${S(r.procedimiento_texto,"Procedimiento no indicado")}</p>
        ${i.c?`<p>${t(i.c.explicacion)}</p>`:""}
        ${((B=i.c)==null?void 0:B.est)!=null&&i.c.max!=null?`<p>Puntos territoriales estimados: ${m(i.c.est)} de ${m(i.c.max)}</p>`:""}
        ${J?K("posibilidades",["Criterio territorial","Puntos"],J):""}
        ${(F=i.c)!=null&&F.historico?`<p>${t(i.c.historico)}</p>`:""}
        <p><strong>${t(h.aviso)}</strong></p>
      </section>
      <section>
        <h2 class="rf-h2">${x?3:4}. Próximos pasos</h2>
        <p>${x?"El municipio no cumple algún requisito obligatorio: no conviene preparar la solicitud. Si cree que algún dato es incorrecto, contrástelo con las bases y con el dato oficial.":ta[A]}</p>
        ${!x&&r.proxima_estimada?`<p>Es una ayuda que se repite${r.edicion_anterior?` (edición anterior: BDNS ${t(r.edicion_anterior)})`:""}: la próxima edición se estima hacia <strong>${t(r.proxima_estimada)}</strong> (orientativo).</p>`:""}
        <ul>
          ${T?`<li><a href="${T}">Consultar las bases oficiales</a></li>`:"<li>Consulta las bases en la ficha BDNS.</li>"}
          ${U?`<li><a href="${U}">Abrir la ficha BDNS</a></li>`:""}
        </ul>
      </section>
      <div class="dictamen-acciones">
        <button class="rf-boton rf-boton--primario" id="imprimir" type="button">${qa("file-text")} Imprimir o guardar en PDF</button>
        <button class="rf-boton rf-boton--secundario" id="copiar" type="button">Copiar enlace</button>
        ${W}
        <span role="status" id="copia"></span>
      </div>
    </article>`,p.querySelector("#imprimir").onclick=()=>window.print(),p.querySelector("#copiar").onclick=async()=>{const a=p.querySelector("#copia");try{await navigator.clipboard.writeText(location.href),a.textContent="Enlace copiado."}catch{a.textContent="Copia el enlace desde la barra de direcciones."}},da(p)}catch{ya(p,"No se han podido cargar los datos del dictamen.",()=>void X())}}X();
