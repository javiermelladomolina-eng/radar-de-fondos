# Metodología · Radar de Fondos

Documento vivo. Cada indicador lleva su fórmula, fuente, año y limitaciones. Ámbito actual: provincia de Málaga (103 municipios).

## 1. Unidades, fuentes y sistemas de referencia

- **Unidad de análisis:** el municipio (término municipal), identificado por el código INE de 5 dígitos (2 de provincia y 3 de municipio).
- **Población:** INE, Estadística del Padrón continuo, tabla 2882 («Población por municipios y sexo», Málaga). Cifras a 1 de enero, años 2015-2025, todas de tipo «Definitivo». La descarga queda registrada en `data/raw/registro.csv`.
- **Límites municipales:** Instituto Geográfico Nacional (IGN), servicio WFS «Unidades administrativas» (INSPIRE AU), licencia CC BY 4.0. El código INE son los 5 últimos dígitos de `nationalCode` (34 + CCAA + provincia + INE).
- **Sistemas de referencia:**
  - Los límites llegan en ETRS89 geográficas (EPSG:4258).
  - Áreas y distancias se calculan en ETRS89 / UTM 30N (EPSG:25830).
  - La web usa EPSG:4326. Entre ETRS89 y WGS84 la diferencia es de centímetros a escala municipal, despreciable aquí.
- **Geometría para la web.** La simplificación de cobertura (`shapely.coverage_simplify`) conserva los bordes compartidos. La tolerancia de 40 m en EPSG:25830 está pensada para la vista provincial (zoom ≤ 11). La superficie y la densidad se calculan con la geometría completa.

## 2. Indicadores de población (fase 2)

Notación: P(t) es la población total a 1 de enero del año t. El último año disponible (T) es 2025.

| Indicador | Fórmula | Notas |
|---|---|---|
| Población total, hombres y mujeres | P(T), H(T), M(T) | Padrón a 1 de enero de 2025 |
| Variación a 5 años (%) | (P(T) − P(T−5)) / P(T−5) × 100 | 2020 → 2025 |
| Variación a 10 años (%) | (P(T) − P(T−10)) / P(T−10) × 100 | 2015 → 2025 |
| Tendencia (% anual) | b / media(P) × 100, donde b es la pendiente de la recta de mínimos cuadrados P(t) = a + b·t | Usa al menos 5 años comparables. `anyos_tendencia` cuenta los años usados en el ajuste |
| Clase de tendencia | Estable si la magnitud de la pendiente es inferior a 0,5 % anual. Con 0,5 % o más, Descenso o Crecimiento según el signo si R² ≥ 0,5. Con R² < 0,5, No concluyente | R² mide la proporción de la variación que explica la recta. Para una serie constante se registra R² = 1 |
| Años seguidos perdiendo población | Número de variaciones interanuales negativas consecutivas que terminan en T | La racha se corta al encontrar un año sin variación válida |
| Años con pérdida | Número de pares de años consecutivos con datos en los que P(t) < P(t−1) | `anyos_observados` cuenta todas las variaciones interanuales válidas |
| Tramo de tamaño | <500 · 500-1.000 · 1.000-5.000 · 5.000-20.000 · 20.000-50.000 · >50.000 hab. | Se incluye el límite inferior de cada tramo. 50.000 pertenece a 20.000-50.000 y el último tramo exige más de 50.000 |
| Superficie (km²) | Área del polígono en EPSG:25830 / 10⁶ | Geometría completa del IGN |
| Densidad (hab./km²) | P(T) / superficie | |
| Índice de masculinidad | H(T) / M(T) × 100 | Hombres por cada 100 mujeres |

**Alerta «a revisar».** Se activa cuando |P(t) / P(t−1) − 1| > 20 % en algún año. La alerta no corrige ni elimina el dato: lo marca para revisarlo a mano, porque puede deberse a una segregación municipal, a depuraciones del padrón o a errores.

**Umbral de tendencia.** ±0,5 % anual es un criterio heurístico propio, equivalente aproximadamente a ±5 % en diez años. Queda pendiente un análisis de sensibilidad en la fase 3.

**Datos que faltan.** El indicador queda vacío y `sin_datos` recoge el motivo bajo el nombre de cada indicador. `notas` reúne los motivos y las alertas para lectura. La verificación exige un motivo por cada indicador obligatorio vacío.

**Ruptura de Ronda (29084).** Hasta 2015, su serie incluye la población de Montecorto (29903) y Serrato (29904), cuyo primer padrón propio es de 2016 según el INE (tabla 2882). La serie completa se conserva para su consulta. Los indicadores temporales y las alertas de Ronda se calculan desde 2016. La variación a diez años queda vacía para los tres municipios en la ventana 2015-2025.

**Fiabilidad.** `fiabilidad_baja` se activa si el último padrón tiene menos de 500 habitantes. En estos municipios, pocos cambios de población pueden causar variaciones porcentuales grandes.

## 3. Controles de calidad (`python tareas.py verificar`)

- 103 municipios, con código INE único y de formato `29ddd`, y geometrías válidas y no vacías.
- La suma de la población municipal coincide con el total provincial en todos los años y para cada sexo.
- Los indicadores están dentro de rangos lógicos (por ejemplo, índice de masculinidad entre 70 y 160, y densidad entre 0,1 y 20.000 hab./km²).
- El padrón contiene 11 años consecutivos y la serie provincial cubre todo ese periodo.
- Los archivos JSON y GeoJSON son válidos. La cobertura web está en EPSG:4326, se comprueba con Shapely y su superficie en EPSG:25830 difiere menos de un 0,5 % de la del GeoPackage.

Superficie provincial calculada con los datos descargados el 26-11-2026: 7.307 km².

## 4. Limitaciones conocidas

- **Pequeños números.** Por debajo de 500 habitantes, unas pocas altas o bajas pueden producir cambios grandes en porcentajes e indicadores como el índice de masculinidad.
- **Depuraciones del padrón.** La caducidad de inscripciones de extranjeros no comunitarios puede causar bajas administrativas.
- **Pandemia.** La ventana 2020-2025 incluye la pandemia de COVID-19.
- **Falacia ecológica.** Los resultados de un municipio no permiten deducir las características de sus habitantes individuales.
- **Deformación de áreas.** La proyección UTM 30N introduce una deformación del orden del 0,1 % en el oeste provincial.
- **Padrón ≠ población real.** El padrón recoge personas empadronadas. En municipios turísticos de la Costa del Sol, la población estacional y la residente no empadronada pueden ser muy superiores.
- **Alerta de Parauta (2018).** La variación interanual de ese año supera el 20 %. Está pendiente de contrastar con las notas del INE.
- **Problema de la unidad espacial modificable (MAUP) y forma del término.** Los indicadores municipales ocultan la diversidad interna de municipios grandes como Málaga, Antequera o Ronda. En términos extensos con núcleos dispersos, la densidad del conjunto puede resultar engañosamente baja respecto a la de los núcleos habitados.

## 5. Ficha territorial (fase 3)

| Indicador | Cálculo | Fuente y año |
|---|---|---|
| Renta neta media por persona y por hogar, y renta mediana por unidad de consumo | Cifras directas en euros | INE ADRH, operación 353, tabla 31106. Último año disponible en la descarga utilizada, 2024 en la descarga de referencia |
| Edad media, porcentajes de menores de 18 y de personas de 65 y más, tamaño medio del hogar y porcentaje de hogares unipersonales | Cifras directas en años, personas por hogar o porcentaje, según el indicador | INE ADRH, tabla 31114. Último año disponible en la descarga utilizada, 2024 en la descarga de referencia |
| Evolución de renta por persona y población de 65 y más | Diez valores anuales consecutivos hasta el último año de cada tabla, con huecos si falta la cifra | INE ADRH, tablas 31106 y 31114, 2015–2024 en la descarga de referencia |
| Índice de envejecimiento ADRH (variante) | 100 × porcentaje de 65 y más / porcentaje de menores de 18. Unidad: personas de 65 y más por cada 100 menores de 18 | INE ADRH, tabla 31114, año de demografía |
| Tasa de dependencia ADRH (variante) | 100 × (porcentaje de menores de 18 + porcentaje de 65 y más) / porcentaje de 18 a 64. Unidad: menores de 18 y mayores de 64 por cada 100 personas de 18 a 64 | INE ADRH, tabla 31114, año de demografía |
| Cabecera municipal | Núcleo con nivel «Cabecera municipal», por código INE. Centroide de la geometría puntual y coordenadas en EPSG:25830 y EPSG:4326 | IECA DERA, descarga del 27-11-2026 |
| Proximidad a un punto de atención primaria (centro de salud o consultorio), un instituto, una farmacia, un hospital y un hospital o CAE | Distancia euclídea mínima desde la cabecera en EPSG:25830, en km. Solo el JSON de la web redondea a dos decimales. Para hospital se filtra el nombre por «HOSPITAL», sin distinguir mayúsculas. Para hospital o centro de consultas externas (CAE) se usa toda la capa. Se guarda el nombre del punto de atención primaria, del instituto y del hospital más cercanos | IECA DERA, descarga del 27-11-2026 |
| Altitud aproximada de la cabecera | Cota de la celda del MDT que contiene la cabecera, redondeada a metros. Malla geográfica ETRS89 (EPSG:4258, interpretada como EPSG:4326 por rasterio en la descarga de referencia), con resolución de 0,0018° (unos 200 m). Se exige una cota finita, respetando la máscara y el valor NoData si existen. La descarga de referencia carece de NoData declarado, por lo que se descartan las cotas inferiores a −100 m como salvaguarda | IGN MDT200, descarga del 27-11-2026 |
| Porcentaje municipal en Red Natura 2000 y en espacios naturales protegidos | 100 × superficie de intersección con el municipio / superficie municipal completa en EPSG:25830. Se unen ZEC, LIC y ZEPA para Red Natura y se unen los polígonos ENP para el otro porcentaje | IECA DERA e IGN para el límite municipal. DERA descargado el 27-11-2026 |
| Figuras de protección ENP | Valores distintos del campo `figura` que cubren una superficie positiva del municipio | IECA DERA, descarga del 27-11-2026 |

DERA y el MDT se identifican por la fecha de descarga. La información disponible para esta fase no indica un año de referencia único para esas capas.

Los dos índices de edad son variantes ADRH. La tabla municipal ofrece el grupo de menores de 18 años, por lo que se usa ese corte en lugar de 16. La dependencia toma como edad activa potencial de 18 a 64 años, calculada por diferencia hasta el 100 %. Si falta un porcentaje o el denominador no es positivo, el índice correspondiente queda vacío.

Se usan exclusivamente las series «Dato base». Las tablas utilizadas carecen de serie provincial. Se registra el método de comparación para cada indicador y se usan municipios con cifras y pesos válidos del mismo año.

- La renta neta media por persona, la edad media y los porcentajes de población menor de 18 y de 65 y más se ponderan por población ADRH (`poblacion_adrh`).
- La renta neta media por hogar y el porcentaje de hogares unipersonales se ponderan por hogares estimados, calculados como población ADRH dividida por el tamaño medio del hogar.
- El tamaño medio provincial del hogar se estima dividiendo la suma de población ADRH por la suma de hogares estimados.
- La renta mediana provincial por unidad de consumo queda vacía porque requiere conocer la distribución provincial de la renta por unidad de consumo.
- Los índices provinciales de envejecimiento y dependencia se calculan a partir de los porcentajes provinciales ponderados.

### Etiquetas territoriales

| Clave | Etiqueta | Regla | Base |
|---|---|---|---|
| `medio_rural_ley45` | Rural según criterios de la Ley 45/2007 (aproximación municipal) | Población < 30.000 y densidad < 100 hab./km² | Ley 45/2007, art. 3.a |
| `municipio_rural_pequeno` | Pequeño municipio rural (aproximación, Ley 45/2007) | `medio_rural_ley45` y población < 5.000 | Ley 45/2007, art. 3.c |
| `baja_densidad` | Baja densidad | Densidad < 12,5 hab./km² | Referencia descriptiva para NUTS 3, Directrices 2021/C 153/01 |
| `muy_baja_densidad` | Muy baja densidad | Densidad < 8 hab./km² | Referencia descriptiva para NUTS 2, Directrices 2021/C 153/01 |
| `perdida_sostenida` | Pequeño municipio con pérdida sostenida | Población < 5.000, tendencia «Descenso» y (racha ≥ 3 años o variación a diez años ≤ −5 %) | Heurística propia con corte de población coherente con la Ley 45/2007, art. 3.c |
| `muy_envejecido` | Muy envejecido | `pct_65_mas` ≥ 30 % | Clasificación municipal con ADRH. Corte ≈ 1,5 veces la proporción nacional de 65 años o más (20,4 %, INE, Censo Anual a 1-1-2024; referencia pendiente de verificar) |
| `lejos_hospital_p90` | Entre los más alejados de un hospital (10 %) | `dist_hospital_km` ≥ P90 provincial | Percentil de distancias válidas de los 103 municipios, sin redondeo previo |
| `lejos_instituto_p90` | Entre los más alejados de un instituto (10 %) | `dist_instituto_km` ≥ P90 provincial | Percentil de distancias válidas de los 103 municipios, sin redondeo previo |
| `espacio_natural_relevante` | Red Natura 2000 ≥ 25 % del término | `pct_red_natura` ≥ 25 % | Heurística propia. Media de los 103 municipios: 25,0 % (simple); 23,3 % de la superficie provincial está en Red Natura 2000 (datos DERA, 27-11-2026) |

El art. 3.a de la Ley 45/2007 define un ámbito agregado delimitado por la administración competente. Aquí se aplican sus umbrales a cada municipio. Las referencias de densidad de las Directrices de la Comisión sobre ayudas regionales (2021/C 153/01) se usan con fines descriptivos. Ninguna de las dos constituye una designación oficial municipal. [Directrices de la Comisión Europea](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:52021XC0429(01)).

Las etiquetas se evalúan por separado. Si falta un dato necesario para decidir, la bandera queda vacía con su motivo en `sin_datos`. La pérdida sostenida se descarta en cuanto falla un criterio necesario. La atención primaria se mantiene como indicador de proximidad. Los cortes P90 se guardan en `cortes_etiquetas` para la leyenda e incluyen los empates en el corte.

Los recuentos con umbrales alternativos figuran en el [análisis de sensibilidad](SENSIBILIDAD_ETIQUETAS.md).

### Cobertura y limitaciones

- Las distancias se miden en línea recta. Estimar el acceso real requiere tiempos por carretera, un trabajo futuro previsto sin servicios de pago. El rectángulo de búsqueda de servicios (latitud 36,0 a 37,6 y longitud −6,0 a −3,4) incluye provincias vecinas.
- Para institutos se incluyen solo los públicos con código DERA `I.E.S.`. Quedan fuera los centros concertados y privados con ESO (`C.D.P.`) y las secciones de educación secundaria.
- El año de renta es el campo «año» publicado por el INE en la tabla ADRH. Las cifras ausentes, incluido el secreto estadístico, quedan vacías.
- **Pendiente de verificar cobertura e integración.** Porcentaje de personas de 80 años o más, porcentaje de menores de 16 e índice de masculinidad por edad. Falta verificar una fuente automática con cobertura para todos los municipios.
- **Pendiente de verificar cobertura e integración.** Inundabilidad de la cabecera según el SNCZI para un periodo de retorno T=100 años.
- **Pendiente de verificar cobertura e integración.** Zonas de montaña o desfavorecidas. Falta verificar la lista oficial vigente y su descarga automática.

## 6. Lector de convocatorias

La búsqueda de la BDNS cubre los últimos 12 meses y reúne convocatorias estatales, de la Junta de Andalucía y de la Diputación de Málaga. La fecha y los límites de cada búsqueda se conservan en la salida. La web muestra las fichas abiertas, próximas o cerradas en los últimos 12 meses.

La BDNS clasifica a los ayuntamientos como «personas jurídicas que no desarrollan actividad económica». El lector exige esa categoría y una mención a entidades locales en el título, la finalidad o las bases. Excluye las concesiones directas y las convocatorias cuya lista de regiones no incluye España, el sur de España (`ES6`), Andalucía o Málaga. Si la lista está vacía, la convocatoria pasa el filtro geográfico.

El lector usa reglas sobre los campos de la BDNS y el texto de los PDF y DOCX. Recompone palabras partidas al final de línea y unifica los espacios. Cada requisito conserva una cita del texto normalizado, su fuente y, en los PDF, su página. La confianza alta corresponde a los campos estructurados o a un umbral con el número, la unidad y una entidad local en la misma frase. La media indica una coincidencia textual. La baja se aplica a los criterios territoriales que aparecen solo en el título y a los plazos de texto libre sin fechas. La evaluación se hará con convocatorias anotadas a mano.

Los PDF escaneados requieren OCR y el lector actual carece de esa función. Los archivos `.doc` antiguos y otros formatos no compatibles quedan registrados en los avisos. Las reglas pueden pasar por alto requisitos con redacción atípica o recoger menciones que no sean condiciones de la ayuda. Con un plazo parcial solo se marca como próxima o cerrada cuando la fecha disponible lo demuestra. La ficha enlaza a la convocatoria oficial para revisar las condiciones.

### Lectura asistida por IA

Codex, desde la cuenta de ChatGPT del usuario, realizó una lectura manual de 35 convocatorias sin coste adicional. La lectura se lanza manualmente y queda fuera del procesamiento diario.

Cada requisito asistido debe aportar una cita que figure en la sección indicada del texto local. El programa admite diferencias de espacios durante la búsqueda, recupera el fragmento literal original y descarta los requisitos cuya cita no encuentra. La comprobación verifica el respaldo textual. La interpretación del requisito sigue necesitando revisión.

Codex también preparó el conjunto de convocatorias anotadas usado para evaluar el lector. La comparación entre el lector combinado y el lector de solo reglas carece de independencia. Se recomienda revisar a mano una muestra antes de utilizar los resultados en el TFG.

## 7. Emparejador

El motor cruza los municipios de Málaga con las fichas de la BDNS e ignora los requisitos sustituidos. Las convocatorias marcadas por la lectura asistida como no aptas para entidades locales se listan aparte con su aviso.

El semáforo comprueba población y ámbito. Un incumplimiento da **NO CUMPLE**, seguido en orden de prioridad por **CASI CUMPLE**, **SIN DATOS** y **CUMPLE**. Las regiones de la BDNS son destinos alternativos. Un ámbito ambiguo queda en **SIN DATOS**. Si faltan requisitos de población, el resultado favorable remite a las bases.

El máximo respeta si el límite es inclusivo. Se marca **CASI CUMPLE** hasta un 10 % por encima del máximo o un 10 % por debajo del mínimo. Si el municipio queda más lejos del mínimo, se suman hasta tres vecinos colindantes, de menor a mayor población. Se consideran el contacto entre polígonos y la intersección de sus bordes en EPSG:25830. Si el grupo alcanza el mínimo, se indican los vecinos y la población conjunta. Esta comprobación geométrica carece de información sobre si las bases permiten agrupaciones.

Los criterios de despoblación, ruralidad, Red Natura, envejecimiento y baja densidad se evalúan con las etiquetas municipales correspondientes. Montaña y costa quedan en **SIN DATOS** por falta de capas. Se aplican los umbrales de población del baremo cuando pueden vincularse con la puntuación citada. Estos criterios aportan encaje. El semáforo depende de los requisitos de elegibilidad.

El encaje es una heurística sin calibración probabilística. Su base es 0,8 para **CUMPLE**, 0,4 para **CASI CUMPLE**, 0,2 para **SIN DATOS** y 0 para **NO CUMPLE**. Se añaden 0,05 por criterio favorable hasta un máximo de 0,2 y se limita el resultado a [0, 1].

El importe de referencia es el máximo por beneficiario del tramo de población aplicable. Si hay varios importes posibles o el tramo queda indeterminado, se toma el menor. Sin importe por beneficiario, el importe de referencia y la prioridad quedan vacíos. **Prioridad = importe de referencia × grado de cumplimiento (encaje)**. Sirve para ordenar y no es una previsión de ingresos. El ranking prioriza abiertas, próximas, sin datos y cerradas. Dentro de cada grupo ordena por prioridad descendente, con valores vacíos al final, y por encaje descendente en los empates.

La cifra principal de la portada suma una vez el presupuesto total de cada convocatoria analizada en los últimos 12 meses con al menos un municipio en **CUMPLE** o **CASI CUMPLE** y con presupuesto válido. El importe de las convocatorias abiertas o próximas se calcula aparte. El recuento de convocatorias revisadas suma las candidatas de los tres ámbitos antes del filtrado.

## Clasificación de los mapas del Radar

El navegador calcula los cortes de las cinco clases mediante cuantiles, excluyendo los valores que faltan. Para la variación de población, el cero ocupa la clase central y las medianas de los valores negativos y positivos separan las dos clases de cada lado. Las oportunidades suman las convocatorias con **CUMPLE** o **CASI CUMPLE**. El radio de sus círculos se interpola entre 4 y 22 píxeles sobre la raíz cuadrada del recuento, desde cero hasta el máximo provincial observado. Los municipios con recuento cero quedan sin círculo y los valores ausentes se marcan con trama. La Vista Diputación colorea cada municipio por su semáforo en la convocatoria elegida.

En la portada, el área de cada círculo es proporcional al número de convocatorias en **CUMPLE** o **CASI CUMPLE**. Su radio máximo es de 12 unidades del dibujo SVG. El tinte de apoyo se divide en tres grupos mediante terciles de los recuentos distintos observados. Así, repetir un mismo recuento en varios municipios no desplaza los cortes. Cada círculo de la leyenda representa el extremo superior de su grupo.
