import{j as h,f,p,e as a,a as r,b as j}from"./datos-PpBQ1M2R.js";import{c as y}from"./local-Dqkdn4BT.js";const D=()=>h("necesidades.json");function _(o,c,l,m){if(c==="carretera"){const d=o.carretera;return`${d.fuente??"Carretera"} · Cálculo ${f(d.fecha_calculo)} · ${p(o.dera,m==="instituto_km"?"centros_educativos":"hospitales")}`}return c==="poblacion_limites"?`${p(o.poblacion,void 0,l)} · ${p(o.limites)}`:p(o[c],c==="dera"?"rn2000_zec":void 0,l)}async function v(o,c,l){const m=o.querySelector("[data-necesidades]"),d=o.querySelector("[data-gemelos]");await Promise.all([Promise.all([D(),y()]).then(([n,{veredictos:u}])=>{const e=n.municipios[l];m.innerHTML=e?`<p class="rf-meta">${a(n.limitacion)} ${a(n.limite_financiacion)}</p>
        ${e.sin_datos.length?`<p>Datos insuficientes para evaluar ${a(e.sin_datos.join(", "))}.</p>`:""}
        ${e.detectadas.length?e.detectadas.map(i=>`<details>
          <summary>${a(i.titulo)} · gravedad ${a(i.gravedad)}</summary>
          <p>${r(i.valor)} ${a(i.unidad)} · umbral provincial P${i.percentil} de ${r(i.umbral)} ${a(i.unidad)}.
          Población municipal de referencia ${r(i.poblacion_referencia)}.
          ${i.poblacion_afectada===null?"Población afectada sin estimación.":`Personas de 65 años o más, estimación de ${r(i.poblacion_afectada)} en ${a(i.anyo)}.`}</p>
          <p class="rf-meta">${a(_(n.fuentes,i.fuente,i.anyo,i.campo))} ·
          ${a(p(n.fuentes.poblacion,void 0,i.anyo_poblacion))}</p>
          ${Object.keys(i.financiacion).length?`<ul>${Object.entries(i.financiacion).map(([$,s])=>{const t=n.financiacion[i.campo][$],g=j(t.url_bdns),b=a(t.titulo);return`<li>${g?`<a href="${g}">${b}</a>`:b} · ${a(u[s])}
            · ${a(t.estado.replaceAll("_"," "))}. ${a(t.razones.join(" · "))}
            <span class="rf-meta">BDNS · ${a(t.anyo??"Año sin indicar")} · Descarga ${f(t.fecha_descarga)}</span></li>`}).join("")}</ul>`:"<p>Sin financiación relacionada en el catálogo local.</p>"}
        </details>`).join(""):"<p>Sin señales que alcancen los umbrales en los indicadores evaluados.</p>"}`:"<p>Sin datos de necesidades para este municipio.</p>"}).catch(()=>{m.textContent="Datos de necesidades no disponibles."}),h("gemelos.json").then(n=>{const u=n.municipios[l]??[];d.innerHTML=`<p class="rf-meta">${a(n.limitacion)}</p>
      <p class="rf-meta">${["poblacion","limites","adrh_demografia","adrh_renta","mdt","dera","carretera"].map(e=>a(_(n.fuentes,e))).join(" · ")}</p>
      ${u.length?u.map(e=>{var i,$;return`<details>
        <summary>${a(((i=c.municipios.get(e.codigo_ine))==null?void 0:i.municipio)??e.codigo_ine)}</summary>
        <p><strong>Por qué se parecen.</strong> ${e.variables_comunes} variables comunes. Las más próximas son
        ${a(e.parecidas.map(s=>`${s.variable} (${r(s.diferencia_tipica)} desviaciones típicas)`).join(", "))}.</p>
        <p><strong>Qué consiguieron.</strong></p>
        ${($=n.ayudas[e.codigo_ine])!=null&&$.length?`<ul>${n.ayudas[e.codigo_ine].map(s=>`<li>${a(s.titulo??s.numero)} · BDNS ${a(s.numero)} · edición ${a(s.edicion.toLowerCase())} ·
          ${r(s.importe)} € · ${a(s.fuente)} · ${a(s.anyo??"Año sin indicar")} · Descarga ${f(s.fecha_descarga)}</li>`).join("")}</ul>`:"<p>Sin concesiones identificadas en los registros locales consultados.</p>"}
      </details>`}).join(""):"<p>Datos insuficientes para identificar municipios parecidos.</p>"}`}).catch(()=>{d.textContent="Datos de municipios parecidos no disponibles."})])}export{_ as f,v as i,D as n};
