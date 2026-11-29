# Metodología de Radar de Fondos

## Índice

1. [Objeto y ámbito](#1-objeto-y-ámbito)
2. [Fuentes y sistemas de referencia](#2-fuentes-y-sistemas-de-referencia)
3. [Indicadores de población](#3-indicadores-de-población)
4. [Ficha territorial](#4-ficha-territorial)
5. [Etiquetas y sensibilidad](#5-etiquetas-y-sensibilidad)
6. [Lector de convocatorias](#6-lector-de-convocatorias)
7. [Emparejador](#7-emparejador)
8. [Control de calidad](#8-control-de-calidad)
9. [Limitaciones](#9-limitaciones)
10. [Trabajo futuro](#10-trabajo-futuro)
11. [Referencias](#11-referencias)
12. [Elegibilidad completa y dictamen](#elegibilidad-completa-y-dictamen)
13. [Inteligencia territorial y exportaciones SIG](#inteligencia-territorial-y-exportaciones-sig)
14. [Deuda municipal y detección temprana en el BOE](#deuda-municipal-y-detección-temprana-en-el-boe)

## 1. Objeto y ámbito

Radar de Fondos cruza requisitos de convocatorias públicas con indicadores territoriales para apoyar la revisión de oportunidades. El piloto abarca 103 municipios de Málaga y convocatorias de ámbito estatal, autonómico andaluz y provincial. La unidad de evaluación es la pareja municipio–convocatoria. El encaje y el semáforo describen el resultado de los criterios que se han podido extraer y comprobar.

## 2. Fuentes y sistemas de referencia

- **Unidad de análisis:** el municipio (término municipal), identificado por el código INE de 5 dígitos (2 de provincia y 3 de municipio).
- **Población:** INE, Estadística del Padrón continuo, tabla 2882 («Población por municipios y sexo», Málaga). Cifras a 1 de enero, años 2015-2025, todas de tipo «Definitivo». La descarga queda registrada en `data/raw/registro.csv`.
- **Límites municipales:** Instituto Geográfico Nacional (IGN), servicio WFS «Unidades administrativas» (INSPIRE AU), licencia CC BY 4.0. El código INE son los 5 últimos dígitos de `nationalCode` (34 + CCAA + provincia + INE).
- **Sistemas de referencia:**
  - Los límites llegan en ETRS89 geográficas (EPSG:4258).
  - Áreas y distancias se calculan en ETRS89 / UTM 30N (EPSG:25830).
  - La web usa EPSG:4326. Entre ETRS89 y WGS84 la diferencia es del orden de un metro, despreciable a escala municipal.
- **Geometría para la web.** La simplificación de cobertura (`shapely.coverage_simplify`) conserva los bordes compartidos. La tolerancia de 40 m en EPSG:25830 está pensada para la vista provincial (zoom ≤ 11). La superficie y la densidad se calculan con la geometría completa.

## 3. Indicadores de población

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

Los tramos de tamaño, el corte de 500 hab., el 30 % de envejecimiento y el 25 % de Red Natura son convenciones descriptivas propias, no normativas; su efecto se muestra en el análisis de sensibilidad.

**Alerta «a revisar».** Se activa cuando |P(t) / P(t−1) − 1| > 20 % en algún año. La alerta no corrige ni elimina el dato: lo marca para revisarlo a mano, porque puede deberse a una segregación municipal, a depuraciones del padrón o a errores.

**Umbral de tendencia.** ±0,5 % anual es un criterio heurístico propio, equivalente aproximadamente a ±5 % en diez años. La sección 5 recoge la sensibilidad a este umbral.

**Datos que faltan.** El indicador queda vacío y `sin_datos` recoge el motivo bajo el nombre de cada indicador. `notas` reúne los motivos y las alertas para lectura. La verificación exige un motivo por cada indicador obligatorio vacío.

**Ruptura de Ronda (29084).** Hasta 2015, su serie incluye la población de Montecorto (29903) y Serrato (29904), cuyo primer padrón propio es de 2016 según el INE (tabla 2882). La serie completa se conserva para su consulta. Los indicadores temporales y las alertas de Ronda se calculan desde 2016. La variación a diez años queda vacía para los tres municipios en la ventana 2015-2025.

**Fiabilidad.** `fiabilidad_baja` se activa si el último padrón tiene menos de 500 habitantes. En estos municipios, pocos cambios de población pueden causar variaciones porcentuales grandes.

## 4. Ficha territorial

| Indicador | Cálculo | Fuente y año |
|---|---|---|
| Renta neta media por persona y por hogar, y renta mediana por unidad de consumo | Cifras directas en euros | INE ADRH, operación 353, tabla 31106. Último año disponible en la descarga utilizada, 2024 en la descarga de referencia |
| Edad media, porcentajes de menores de 18 y de personas de 65 y más, tamaño medio del hogar y porcentaje de hogares unipersonales | Cifras directas en años, personas por hogar o porcentaje, según el indicador | INE ADRH, tabla 31114. Último año disponible en la descarga utilizada, 2024 en la descarga de referencia |
| Evolución de renta por persona y población de 65 y más | Diez valores anuales consecutivos hasta el último año de cada tabla, con huecos si falta la cifra | INE ADRH, tablas 31106 y 31114, 2015–2024 en la descarga de referencia |
| Índice de envejecimiento ADRH (variante) | 100 × porcentaje de 65 y más / porcentaje de menores de 18. Unidad: personas de 65 y más por cada 100 menores de 18 | INE ADRH, tabla 31114, año de demografía |
| Tasa de dependencia ADRH (variante) | 100 × (porcentaje de menores de 18 + porcentaje de 65 y más) / porcentaje de 18 a 64. Unidad: menores de 18 y mayores de 64 por cada 100 personas de 18 a 64 | INE ADRH, tabla 31114, año de demografía |
| Cabecera municipal | Núcleo con nivel «Cabecera municipal», por código INE. Centroide de la geometría puntual y coordenadas en EPSG:25830 y EPSG:4326 | IECA DERA, descarga del 27-11-2026 |
| Proximidad a un punto de atención primaria (centro de salud o consultorio), un instituto, una farmacia, un hospital y un hospital o CAE | Distancia euclídea mínima desde la cabecera en EPSG:25830, en km. Solo el JSON de la web redondea a dos decimales. Para hospital se filtra el nombre por «HOSPITAL», sin distinguir mayúsculas. Para hospital o centro de consultas externas (CAE) se usa toda la capa. Se guarda el nombre del punto de atención primaria, del instituto y del hospital más cercanos | IECA DERA, descarga del 27-11-2026 |
| Altitud aproximada de la cabecera | Cota de la celda del MDT que contiene la cabecera, redondeada a metros. Malla geográfica ETRS89 (EPSG:4258, interpretada como EPSG:4326 por rasterio en la descarga de referencia), con resolución de 0,0018° (≈ 200 m en latitud y ≈ 160 m en longitud). Se exige una cota finita, respetando la máscara y el valor NoData si existen. La descarga de referencia carece de NoData declarado, por lo que se descartan las cotas inferiores a −100 m como salvaguarda | IGN MDT200, descarga del 27-11-2026 |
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

## 5. Etiquetas y sensibilidad

| Clave | Etiqueta | Regla | Base |
|---|---|---|---|
| `medio_rural_ley45` | Rural según criterios de la Ley 45/2007 (aproximación municipal) | Población < 30.000 y densidad < 100 hab./km² | Ley 45/2007, art. 3.a |
| `municipio_rural_pequeno` | Pequeño municipio rural (aproximación, Ley 45/2007) | `medio_rural_ley45` y población < 5.000 | Ley 45/2007, art. 3.c |
| `baja_densidad` | Baja densidad | Densidad < 12,5 hab./km² | Referencia descriptiva para NUTS 3, Directrices 2021/C 153/01 |
| `muy_baja_densidad` | Muy baja densidad | Densidad < 8 hab./km² | Referencia descriptiva para NUTS 2, Directrices 2021/C 153/01 |
| `perdida_sostenida` | Pequeño municipio con pérdida sostenida | Población < 5.000, tendencia «Descenso» y (racha ≥ 3 años o variación a diez años ≤ −5 %) | Heurística propia con corte de población coherente con la Ley 45/2007, art. 3.c |
| `muy_envejecido` | Muy envejecido | `pct_65_mas` ≥ 30 % | Clasificación municipal con ADRH. Umbral heurístico fijo |
| `lejos_hospital_p90` | Entre los más alejados de un hospital (10 %) | `dist_hospital_km` ≥ P90 provincial | Cuantil 0,90 de las distancias municipales válidas, con interpolación lineal y sin redondeo previo |
| `lejos_instituto_p90` | Entre los más alejados de un instituto (10 %) | `dist_instituto_km` ≥ P90 provincial | Cuantil 0,90 de las distancias municipales válidas, con interpolación lineal y sin redondeo previo |
| `espacio_natural_relevante` | Red Natura 2000 ≥ 25 % del término | `pct_red_natura` ≥ 25 % | Umbral heurístico fijo |

El art. 3.a de la Ley 45/2007 define un ámbito agregado delimitado por la administración competente. Las comunidades autónomas designan las zonas rurales oficiales conforme al artículo 10 de la Ley 45/2007. Aquí se aplican sus umbrales a cada municipio. Las referencias de densidad de las Directrices de la Comisión sobre ayudas regionales (2021/C 153/01) se usan con fines descriptivos. Ninguna de las dos constituye una designación oficial municipal. [Directrices de la Comisión Europea](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:52021XC0429(01)).

Las etiquetas se evalúan por separado. Si falta un dato necesario para decidir, la bandera queda vacía con su motivo en `sin_datos`. La pérdida sostenida se descarta en cuanto falla un criterio necesario. La atención primaria se mantiene como indicador de proximidad. Los cortes P90 se guardan en `cortes_etiquetas` para la leyenda e incluyen los empates en el corte.

Los recuentos con umbrales alternativos figuran en el [análisis de sensibilidad](SENSIBILIDAD_ETIQUETAS.md).

La sensibilidad se estudia cambiando un umbral o un conjunto explícito de parámetros y contando las banderas verdaderas. Los casos sin datos quedan fuera del numerador. En tendencia, pasar de ±0,5 a ±1,0 % anual con el filtro de R² reduce los descensos de 17 a 7. Para muy envejecido, los cortes del 25 %, 30 % y 35 % producen 35, 13 y 1 municipios. Para lejanía, P80 da 21 y P90 da 11, tanto en hospital como en instituto. Son resultados descriptivos de los 103 municipios del GeoPackage de referencia. [Análisis de sensibilidad](SENSIBILIDAD_ETIQUETAS.md).

## 6. Lector de convocatorias

La búsqueda de la BDNS cubre los últimos 12 meses y reúne convocatorias estatales, de la Junta de Andalucía y de la Diputación de Málaga. La fecha y los límites de cada búsqueda se conservan en la salida. La web muestra las fichas abiertas, próximas o cerradas en los últimos 12 meses.

La BDNS clasifica a los ayuntamientos como «personas jurídicas que no desarrollan actividad económica». El lector exige esa categoría y una mención a entidades locales en el título, la finalidad o las bases. Excluye las concesiones directas y las convocatorias cuya lista de regiones no incluye España, el sur de España (`ES6`), Andalucía o Málaga. Si la lista está vacía, la convocatoria pasa el filtro geográfico.

El lector usa reglas sobre los campos de la BDNS y el texto de los PDF y DOCX. Recompone palabras partidas al final de línea y unifica los espacios. Cada requisito conserva una cita del texto normalizado, su fuente y, en los PDF, su página. La confianza alta corresponde a los campos estructurados o a un umbral con el número, la unidad y una entidad local en la misma frase. La media indica una coincidencia textual. La baja se aplica a los criterios territoriales que aparecen solo en el título y a los plazos de texto libre sin fechas. 

Los PDF escaneados requieren OCR y el lector actual carece de esa función. Los archivos `.doc` antiguos y otros formatos no compatibles quedan registrados en los avisos. Las reglas pueden pasar por alto requisitos con redacción atípica o recoger menciones que no sean condiciones de la ayuda. Con un plazo parcial se marca como próxima o cerrada si la fecha disponible lo demuestra. Con ambas fechas válidas, el intervalo incluye sus extremos. Cuando faltan ambas fechas y la BDNS declara el plazo abierto, se conserva ese estado. Los demás casos quedan sin datos. La ficha enlaza a la convocatoria oficial para revisar las condiciones.

### Lectura asistida por IA

Un modelo de lenguaje (Codex, OpenAI) realizó una lectura asistida de 35 convocatorias el 27-11-2026. Se lanza manualmente y queda fuera del procesamiento diario.

Cada requisito asistido debe aportar una cita que figure en la sección indicada del texto local. El programa admite diferencias de espacios durante la búsqueda, recupera el fragmento literal original y descarta los requisitos cuya cita no encuentra. La comprobación verifica el respaldo textual. La interpretación del requisito sigue necesitando revisión.

Codex (OpenAI) preparó también el conjunto de 20 convocatorias anotadas, por lo que la evaluación no es independiente: las métricas miden la concordancia con una anotación del mismo sistema y, con n = 20 (13 aptas), no deben leerse como exactitud real.

### Validación

La inclusión se mide por convocatoria. La extracción se mide por requisito. Los importes y umbrales de población se comparan por tipo y valor exactos. Los criterios y puntuaciones territoriales se comparan por presencia. Un requisito esperado de una convocatoria apta excluida cuenta como falso negativo. Precisión = VP / (VP + FP), exhaustividad = VP / (VP + FN) y F1 = 2 × precisión × exhaustividad / (precisión + exhaustividad). VP, FP y FN son los verdaderos positivos, falsos positivos y falsos negativos.

| Evaluación | Precisión | Exhaustividad | F1 |
|---|---:|---:|---:|
| Inclusión, ambos lectores | 88,9 % | 61,5 % | 72,7 % |
| Extracción, solo reglas | 64,3 % | 31,0 % | 41,9 % |
| Extracción, reglas e IA | 67,9 % | 65,5 % | 66,7 % |

En extracción se agregan los aciertos y errores de todos los tipos antes de calcular cada métrica. El informe de evaluación detalla los errores por convocatoria. [Resultados del lector](PRECISION_LECTOR.md).

## 7. Emparejador

El motor cruza los municipios de Málaga con las fichas de la BDNS e ignora los requisitos sustituidos. Las convocatorias marcadas por la lectura asistida como no aptas para entidades locales se listan aparte con su aviso.

El semáforo comprueba población y ámbito. Un incumplimiento da **NO CUMPLE**, seguido en orden de prioridad por **CASI CUMPLE**, **SIN DATOS** y **CUMPLE**. Las regiones de la BDNS son destinos alternativos. Un ámbito ambiguo queda en **SIN DATOS**. Si faltan requisitos de población, el resultado favorable remite a las bases.

El máximo respeta el carácter inclusivo o estricto del límite. El mínimo se evalúa con P ≥ umbral. Se marca **CASI CUMPLE** hasta un 10 % por encima del máximo o un 10 % por debajo del mínimo. Si el municipio queda más lejos del mínimo, se suman hasta tres vecinos colindantes, de menor a mayor población y, en caso de empate, por código INE. Se consideran el contacto entre polígonos y la intersección de sus bordes en EPSG:25830. Si el grupo alcanza el mínimo, se indican los vecinos y la población conjunta. Esta comprobación geométrica carece de información sobre si las bases permiten agrupaciones.

Los criterios de despoblación, ruralidad, Red Natura, envejecimiento y baja densidad se evalúan con las etiquetas municipales correspondientes. Montaña queda en **SIN DATOS** por falta de capa; la costa se calcula con el límite provincial y el MDT200 del IGN (ver «Elegibilidad completa»). Se aplican los umbrales de población del baremo cuando pueden vincularse con la puntuación citada. Estos criterios aportan encaje. El semáforo depende de los requisitos de elegibilidad.

El encaje es una heurística sin calibración probabilística. Su base es 0,8 para **CUMPLE**, 0,4 para **CASI CUMPLE**, 0,2 para **SIN DATOS** y 0 para **NO CUMPLE**. Si B es la base y F el número de evaluaciones favorables, encaje = mín(1, B + 0,05 × mín(4, F)), redondeado a dos decimales.

El importe de referencia es el menor máximo por beneficiario entre los tramos aplicables. Si ningún tramo se identifica como aplicable se toma el menor de todos los importes por beneficiario extraídos. Sin importe por beneficiario, el importe de referencia y la prioridad quedan vacíos. **Prioridad = importe de referencia × grado de cumplimiento (encaje)**. Sirve para ordenar y no es una previsión de ingresos. El ranking prioriza abiertas, próximas, sin datos y cerradas. Dentro de cada grupo ordena por prioridad descendente, con valores vacíos al final, y por encaje descendente en los empates.

La cifra principal de la portada suma una vez el presupuesto total de cada convocatoria analizada en los últimos 12 meses con al menos un municipio en **CUMPLE** o **CASI CUMPLE** y con presupuesto válido. La suma usa las convocatorias emparejables del catálogo y deja fuera los presupuestos dudosos. Es el presupuesto total de las convocatorias, no el importe que correspondería a los municipios malagueños, y no equivale a financiación obtenible. El importe de las abiertas o próximas se calcula aparte. El recuento de convocatorias candidatas suma los resultados de los tres ámbitos antes del filtrado.

### Representación cartográfica

Las coropletas de indicadores representan valores relativos, como tasas, porcentajes, densidad o renta por persona. Los recuentos absolutos de oportunidades se muestran en el radar con símbolos proporcionales. La paleta secuencial de azules (`seq`) y la divergente de terracota a azul con centro neutro (`div`) están diseñadas para distinguirse con daltonismo. El semáforo combina color, icono y texto. La leyenda temática del radar indica fuente, año y fecha de descarga.

El navegador calcula los cortes de las cinco clases mediante cuantiles, excluyendo los valores que faltan. Para la variación de población, el cero ocupa la clase central y las medianas de los valores negativos y positivos separan las dos clases de cada lado. Las oportunidades suman las convocatorias con **CUMPLE** o **CASI CUMPLE**. El radio se interpola entre 4 px (recuento 0) y 15,4 px (máximo provincial) sobre la raíz cuadrada del recuento. Los municipios con recuento cero quedan sin círculo y los valores ausentes se marcan con trama. La Vista Diputación colorea cada municipio por su semáforo en la convocatoria elegida.

En la portada, el tinte indica el número de convocatorias en **CUMPLE** o **CASI CUMPLE**. Los terciles se calculan sobre todos los recuentos municipales disponibles y los cortes repetidos se fusionan. La leyenda muestra los intervalos resultantes. Los cinco municipios con mayor recuento se destacan con puntos del mismo tamaño y pulso, con desempate por código INE.

El one-pager divide cada recuento por el total de convocatorias evaluadas y agrupa los porcentajes con cortes fijos en el 75 %, el 85 % y el 100 %.

## 8. Control de calidad

- 103 municipios, con código INE único y de formato `29ddd`, y geometrías válidas y no vacías.
- La suma de la población municipal coincide con el total provincial en todos los años y para cada sexo.
- Los indicadores están dentro de rangos lógicos (por ejemplo, índice de masculinidad entre 70 y 160, y densidad entre 0,1 y 20.000 hab./km²).
- El padrón contiene 11 años consecutivos y la serie provincial cubre todo ese periodo.
- Los archivos JSON y GeoJSON son válidos. La cobertura web está en EPSG:4326, se comprueba con Shapely y su superficie en EPSG:25830 difiere menos de un 0,5 % de la del GeoPackage.

Superficie provincial calculada con los datos descargados el 26-11-2026: 7.307 km².

La verificación también comprueba el esquema de las convocatorias y los emparejamientos, el respaldo textual, la coherencia del encaje, la compilación web, los informes y la página única del one-pager. Las pruebas automatizadas se ejecutan con el entorno virtual del proyecto.

### Reproducibilidad

1. Preparar el entorno con `python tareas.py instalar`. El mínimo es Python 3.11. [Requisitos](../requirements.txt).
2. Conservar los ficheros originales y el registro `data/raw/registro.csv`. Usar la misma ventana BDNS y las mismas extracciones asistidas de `data/processed/extraccion_ia/`. `python tareas.py datos` usa la caché y puede obtener una descarga posterior. Para comparar la ejecución, registrar la fecha de proceso, que interviene en la clasificación del plazo.
3. Ejecutar `python -m radar.sensibilidad` y `python -m radar.evaluar_lector` desde el entorno virtual. Ejecutar `python tareas.py onepager`, `python tareas.py verificar` y `python tareas.py test`.
4. Generar la página de metodología con `python tareas.py metodologia`. Consultar el resultado con `python tareas.py web`. Para el diagnóstico de Atajate, ejecutar `python tareas.py informe MUNICIPIO=29021`.

Versiones declaradas en `requirements.txt`: requests ≥ 2.32, pandas ≥ 2.2, pyarrow ≥ 17, geopandas ≥ 1.0, shapely ≥ 2.1, pyproj ≥ 3.6, pytest ≥ 8.3, ruff ≥ 0.8, playwright ≥ 1.49, rasterio ≥ 1.4, pypdf ≥ 5, pypdfium2 ≥ 5 y < 6, pillow ≥ 10 python-docx ≥ 1.1 y markdown ≥ 3.5. Son restricciones de instalación. Para repetir una ejecución con el mismo entorno, conservar también las versiones instaladas.

| Descarga de referencia | Fecha |
|---|---|
| INE Padrón, 2015–2025, e IGN límites, vigentes a la descarga | 26/11/2026 |
| INE ADRH, 2015–2024, IECA DERA e IGN MDT200 | 27/11/2026 |
| BDNS, ventana 2025–2026 | 27/11/2026 |

Las fechas de DERA y MDT200 identifican la descarga. El catálogo carece de un año único para esas capas. [Registro de fuentes](FUENTES.md).

## 9. Limitaciones

- **Depuraciones del padrón.** La caducidad de inscripciones de extranjeros no comunitarios puede causar bajas administrativas.
- **Pandemia.** La ventana 2020-2025 incluye la pandemia de COVID-19.
- **Falacia ecológica.** Los resultados de un municipio no permiten deducir las características de sus habitantes individuales.
- **Padrón ≠ población real.** El padrón recoge personas empadronadas. En municipios turísticos de la Costa del Sol, la población estacional y la residente no empadronada pueden ser relevantes y no se cuantifican aquí.
- **Alerta de Parauta (2018).** La variación de ese año supera el 20 % interanual; no se ha contrastado con la estadística de Variaciones Residenciales del INE y se mantiene marcada «a revisar».
- **Secreto estadístico.** Algunas cifras del ADRH no se publican en municipios pequeños y quedan vacías con su motivo en `sin_datos`; los promedios provinciales se calculan solo con los municipios que tienen dato válido.
- **Problema de la unidad espacial modificable (MAUP) y forma del término.** Los indicadores municipales ocultan la diversidad interna de municipios grandes como Málaga, Antequera o Ronda. En términos extensos con núcleos dispersos, la densidad del conjunto puede resultar engañosamente baja respecto a la de los núcleos habitados.

- Las distancias se miden en línea recta. El cálculo por carretera se documenta por separado en los resultados de OSRM. El rectángulo de búsqueda de servicios (latitud 36,0 a 37,6 y longitud −6,0 a −3,4) incluye provincias vecinas.
- Para institutos se incluyen solo los públicos con código DERA `I.E.S.`. Quedan fuera los centros concertados y privados con ESO (`C.D.P.`) y las secciones de educación secundaria.

Codex (OpenAI) preparó también el conjunto de 20 convocatorias anotadas, por lo que la evaluación no es independiente: las métricas miden la concordancia con una anotación del mismo sistema y, con n = 20 (13 aptas), no deben leerse como exactitud real.

Las reglas pueden omitir condiciones con redacción atípica, confundir alternativas o extraer una mención como requisito. La comprobación de las citas confirma su presencia en el texto. La validez del criterio extraído, las condiciones restantes y el derecho a presentar una solicitud se comprueban en las bases oficiales.

## 10. Trabajo futuro

- Contrastar la anotación del lector con una revisión independiente y ampliar la muestra con convocatorias con requisitos de población mínima y documentos escaneados.
- Incorporar OCR y evaluar su efecto sobre la exactitud de las citas.
- Verificar la cobertura y las descargas de inundabilidad de la cabecera (SNCZI, retorno de 100 años), zonas de montaña o desfavorecidas, y desgloses de menores de 16, mayores de 79 e índice de masculinidad por edad.
- Validar fuentes y filtros territoriales antes de incorporar nuevas provincias mediante `PROVINCIA`.

## 11. Referencias

- Ley 45/2007, de 13 de diciembre, para el desarrollo sostenible del medio rural. [Artículo 3](https://www.boe.es/buscar/act.php?id=BOE-A-2007-21493#a3), [artículo 10](https://www.boe.es/buscar/act.php?id=BOE-A-2007-21493#a10).
- Comisión Europea, Directrices sobre las ayudas estatales de finalidad regional, 2021/C 153/01. [EUR-Lex](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:52021XC0429(01)).
- INE, Estadística del Padrón continuo, población por municipios y sexo, Málaga. [Tabla 2882](https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/2882?nult=11&tip=AM).
- INE, Atlas de distribución de renta de los hogares, operación 353. [Renta, tabla 31106](https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/31106?nult=10&tip=AM), [demografía, tabla 31114](https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/31114?nult=10&tip=AM).
- IGN, unidades administrativas INSPIRE y Modelo Digital del Terreno MDT200. [WFS](https://www.ign.es/wfs-inspire/unidades-administrativas), [WCS](https://servicios.idee.es/wcs-inspire/mdt).
- IECA, Datos Espaciales de Referencia de Andalucía. [Servicios](https://www.ideandalucia.es/services/DERA_g12_servicios/wfs), [núcleos](https://www.ideandalucia.es/services/DERA_g7_sistema_urbano/wfs), [patrimonio natural](https://www.ideandalucia.es/services/DERA_g11_patrimonio/wfs).
- IGAE, Base de Datos Nacional de Subvenciones. [API de la BDNS](https://www.infosubvenciones.es/bdnstrans/api).
- Proveedores del mapa base. [OpenFreeMap y OpenMapTiles](https://openfreemap.org/).

## Elegibilidad completa y dictamen

La elegibilidad completa reúne los requisitos **A** (territoriales), **B** (tipo de entidad), **C** (administrativos), **D** (específicos de la convocatoria), **E** (económicos) y **F** (del proyecto). El dictamen muestra las citas de las bases, los datos oficiales disponibles y las comprobaciones que debe hacer el ayuntamiento. El mapa de Diputación muestra la elegibilidad territorial según población y ámbito.

Cada requisito se marca como **Cumple**, **Casi cumple**, **No cumple**, **Lo confirma el ayuntamiento**, **Para la solicitud** (requisitos del proyecto, categoría F), **Sin datos** o **Informativo**.

**Doble lectura.** Una segunda lectura a ciegas comprueba si los ayuntamientos pueden solicitar la ayuda, la población máxima y mínima, el procedimiento, la cofinanciación y el requisito de litoral. Las discrepancias se marcan como «revisar». Solo se avisa de las diferencias que pueden cambiar el veredicto (quiÃ©n puede pedirla, poblaciÃ³n y litoral): 18 de 74 convocatorias. Resultados en docs/DOBLE_LECTURA.md.

**Distancias por carretera.** El servicio público OSRM, con perfil de coche, calcula las rutas a los tres servicios más cercanos en línea recta según las capas DERA. Se muestra la ruta más rápida con datos de © OpenStreetMap (ODbL). También se mantienen las distancias en línea recta.

Reglas de evaluación:

- **Población (padrón INE):** los umbrales son normativos y se aplican de forma estricta; no hay «Casi cumple». Si el municipio queda a menos del 10 % del umbral se indica en la explicación. Cuando la cita fija un rango («entre 5.000 y 20.000 habitantes») se exigen los dos extremos, aunque la lectura asistida solo haya registrado uno. Si las bases prevén una excepción («salvo uno de ellos… como cabecera»), el requisito pasa a «Lo confirma el ayuntamiento».
- **Otros umbrales numéricos** (densidad, renta, envejecimiento…): tolerancia del 10 % para señalar «Casi cumple».
- **Alternativas:** las condiciones agrupadas como «Supuesto a/b/c», «Modalidad» o «Línea» se evalúan por bloques; un bloque vale si ninguna de sus condiciones falla y al menos una se cumple. Si un bloque se cumple entero, los demás quedan como informativos. Las condiciones de población incompatibles entre sí sin etiqueta de bloque también se tratan como alternativas.
- **No obligan al ayuntamiento** (quedan informativas): las condiciones de otros beneficiarios (diputaciones, mancomunidades, asociaciones, federaciones, empresas, proyectos supramunicipales), las cláusulas «Por excepción…», los importes mínimos y máximos, y las condiciones de otro tramo de población o de otras regiones (p. ej. cofinanciación de «regiones más desarrolladas»).
- **Litoral:** un municipio es costero si al menos 1 km del límite exterior provincial de su término (IGN) está a cota ≤ 2 m en el MDT200 del IGN (cálculo propio, `python -m radar.litoral`). Resultado: los 14 municipios costeros de la provincia.
- **Criterios sin dato público** (p. ej. distancia a la sala de cine más próxima, clasificación DEGURBA de la zona): «Lo confirma el ayuntamiento». Algunos pueden ser exigentes aunque el veredicto sea «Puede presentarse si confirma».

El veredicto sigue este orden para los requisitos obligatorios:

1. **No puede presentarse** si alguno no se cumple.
2. **Casi: revisar requisitos al límite** si alguno queda dentro de la tolerancia.
3. **Sin datos suficientes** si falta algún dato oficial o si no se han podido leer requisitos obligatorios.
4. **Puede presentarse si confirma** si quedan comprobaciones a cargo del ayuntamiento.
5. **Puede presentarse** si cumple todos los requisitos obligatorios leídos.

Cuando se puede estimar la puntuación territorial, el nivel es **favorable** a partir del 70 % de los puntos territoriales, **intermedio** desde el 40 % hasta menos del 70 % y **desfavorable** por debajo del 40 %. Se indica **no competitiva** cuando corresponde al procedimiento y **no estimable** cuando los datos públicos no permiten calcular la puntuación. Las concesiones de la BDNS muestran quién obtuvo la ayuda. El registro carece de información sobre quién se presentó. **Estimación orientativa: no garantiza la concesión.**

**Validación con la realidad.** Con las concesiones publicadas en la BDNS se comprueba que el motor no excluye a quien sí obtuvo la ayuda: de 147 casos reales (ayuntamiento de Málaga × convocatoria concedida), el motor considera aptos los 147 (100 %; `python -m radar.validacion`, detalle en docs/VALIDACION_CONCESIONES.md). La prueba no mide los falsos positivos, porque la BDNS no publica quién se presentó y fue rechazado.

**Cobertura del 28-11-2026.** El catálogo BDNS tiene 75 convocatorias. La doble lectura comparó 74 y señaló 18 por diferencias en requisitos decisivos. La ventana histórica dio 32 coincidencias automáticas por organismo y título. Son referencias para preparar una posible edición futura. Doble lectura (docs/DOBLE_LECTURA.md) · Revisión de recurrencias (docs/revisiones/recurrencia-revision.md).

Los requisitos y criterios proceden de la lectura asistida de las bases con Codex y la comprobación literal de las citas. Se descartaron 21 de 1.086 citas. El histórico procede de las concesiones de la BDNS. [Aviso legal de la BDNS](https://www.infosubvenciones.es/bdnstrans/GE/es/avisolegal)

## Prioridad orientativa

El radar y el dictamen ordenan las oportunidades del municipio por una puntuación de hasta 100. La ficha muestra cuánto aporta cada factor. La puntuación es orientativa (no es una probabilidad) y se calcula con los pesos de `config/priorizacion.json`.

| Factor | Peso inicial | Cálculo antes de aplicar el peso |
|---|---:|---|
| Compatibilidad | 40 | Puede presentarse: 1. Si debe confirmar: 0,75. Casi: 0,4. No puede: 0. |
| Plazo | 25 | Abierta: 1. Próxima: 0,5. Cerrada: 0. |
| Importe de referencia | 15 | Tope aplicable al municipio dividido por 100.000 €, con máximo de 1. |
| Cofinanciación | 10 | Uno menos la mayor proporción de aportación mínima obligatoria comprobada en las bases. |
| Complejidad | 10 | Uno dividido por uno más el número de puntos que el ayuntamiento debe confirmar. |

Los pesos se normalizan para sumar 100. Un factor desconocido se muestra como «No hay datos» y no suma puntos. El importe de referencia por beneficiario se presenta aparte del presupuesto de la convocatoria.

## Salud de las fuentes y seguimiento de las lecturas

El panel usa fechas de las descargas procesadas y recuentos de convocatorias, concesiones o municipios con datos. El umbral de antigüedad es de dos días para el catálogo BDNS, siete para sus concesiones y 365 para los datos territoriales. Sin descarga procesada o si falla la descarga diaria de convocatorias, la fuente queda señalada como «FALLO». El panel muestra la última actualización diaria y las comprobaciones disponibles. El consumo y el coste de IA se muestran como desconocidos cuando no se registran.

La actualización diaria compara el SHA-256 del texto en UTF-8, con saltos de línea normalizados, con el de la última lectura de cada tipo. Las lecturas antiguas con un archivo de texto disponible se toman como punto de partida al crear el registro. Cuando cambia el texto, la lectura anterior queda pendiente de renovación. La segunda lectura se hace a ciegas una vez actualizada la primera.

## Inteligencia territorial y exportaciones SIG

Las señales usan percentiles lineales de los municipios de la provincia con datos. En la cola baja, P10, P20 y P25 marcan gravedad alta, media y baja. En la cola alta se usan P90, P80 y P75. Se aplica el nivel más alto alcanzado. Las distribuciones constantes no distinguen municipios. La pérdida de población requiere una variación negativa a diez años y al menos tres años consecutivos de descenso. Se omiten las series marcadas para revisión o de baja fiabilidad. La Red Natura 2000 requiere superficie positiva y se interpreta como una necesidad potencial de gestión. Para accesibilidad se usan exclusivamente las rutas por carretera disponibles en la instantánea OSRM, calculadas desde la cabecera hacia los servicios candidatos de DERA.

Se indica la población municipal como referencia. Para el envejecimiento se estima el número de personas de 65 años o más multiplicando la proporción del ADRH por el padrón del mismo año, si existe. Las diferencias de cobertura entre ambas fuentes y el redondeo hacen que sea aproximado. Los demás indicadores carecen de un recuento de personas afectadas.

La financiación relacionada se identifica por términos temáticos en título, finalidad o citas de criterios territoriales. Los límites de población pueden complementar una coincidencia en despoblación. El resultado indica el motivo del vínculo, el plazo y el veredicto de elegibilidad. Quedan fuera únicamente los veredictos «No puede presentarse». La relación no acredita que el proyecto concreto sea subvencionable.

Los municipios parecidos se ordenan por la raíz de la media de las diferencias cuadráticas estandarizadas por la desviación típica provincial. Se aplica logaritmo a la población. Entran también densidad, porcentaje de 65 o más años, renta, variación demográfica a diez años, altitud de la cabecera, Red Natura y distancia por carretera al hospital. Se exigen seis variables comunes con dispersión provincial. Se muestran hasta cinco municipios y las tres variables con menor diferencia. Las concesiones corresponden a ayuntamientos identificados en las descargas locales de BDNS y en las ediciones anteriores enlazadas por el módulo de recurrencia.

El listado para entrega en mano toma convocatorias con al menos cinco ayuntamientos de Málaga identificados como beneficiarios en el resumen local. Incluye los municipios con veredicto «Puede presentarse» o «Puede si confirma» sin concesión identificada en esa edición. Se entrega en el documento y en el CSV de `salidas/`.

La cooperación propone parejas que comparten un tramo de frontera según los límites IGN y tienen un veredicto «Puede» o «Puede si confirma» en una convocatoria no cerrada con evidencia textual de agrupaciones o proyectos supramunicipales. Se indica la cita y, si existe, la necesidad común. Las propuestas requieren comprobar la admisión y las condiciones de la solicitud conjunta.

`python tareas.py exportar` guarda en `salidas/sig/` límites, indicadores, señales y recuentos por veredicto para todo el catálogo local. El GeoPackage usa EPSG:25830 y el GeoJSON EPSG:4326. El CSV contiene longitud y latitud de las cabeceras en EPSG:4326. La copia web usa los límites generalizados existentes y omite las series anuales. Los metadatos conservan procedencia, fechas disponibles y límites de uso.

## Deuda municipal y detección temprana en el BOE

- Hacienda publica la deuda viva al cierre del ejercicio en miles de euros. Se leen las dos columnas del PDF por separado y se cruza el código de provincia y municipio con el Padrón INE. En Málaga se comprueba la lista de 103 municipios y se guardan los códigos y nombres que falten. Solo se registra cero cuando figura en el PDF.
- La deuda por habitante usa euros y el último total del Padrón disponible hasta el ejercicio de la deuda. Cada dato indica ambos años. La mediana y el percentil 90 se calculan sobre los municipios de la provincia con cociente válido. El indicador «Endeudamiento alto» se activa desde el percentil 90 cuando hay valores distintos.
- Solo deuda. No hay datos abiertos recientes de inversión por municipio. En las convocatorias con aportación propia obligatoria, el importe por habitante sirve de contexto para valorar la cofinanciación. El veredicto usa los requisitos de las bases.
- Se consultan 14 días naturales, incluido el de la actualización, y se buscan títulos que mencionen subvenciones o ayudas y entidades locales, ayuntamientos o municipios. Se busca el identificador BDNS en el título o en el texto oficial y se comprueba contra el catálogo local. Una detección puede estar fuera del catálogo por el ámbito del piloto, por un desfase temporal o por los filtros. La BDNS sigue siendo la fuente de referencia.

## Ayudas anuales y calendario de 2027

Se parte de las parejas de ediciones de `recurrencia.json`, contrastadas por organismo, línea, bases y parecido del título en la BDNS. Para estimar la siguiente edición se toma el mes de apertura de la edición más reciente o, en su defecto, el mes de registro en la BDNS o el de cierre, y se añade un año. El mes es orientativo y debe confirmarse cuando se publique la convocatoria. «Mis oportunidades» guarda esa estimación con precisión de mes y permite introducir una fecha confirmada.

Los veredictos se refieren a las bases analizadas de la edición más reciente. Se cuentan por separado «Puede presentarse» y «Puede si confirma». La condición clave es el primer requisito pendiente de confirmación de categoría D o B en el dictamen de cada municipio. El calendario agrupa los recuentos por condición si hay varias.

«La obtuvieron» cuenta una vez a cada ayuntamiento con concesión identificada en cualquiera de las dos ediciones. «Oportunidad para 2027» cuenta los municipios de ambos veredictos favorables sin concesión identificada en ninguna. Los resúmenes pueden omitir concesiones pendientes de publicar, denominaciones no reconocidas y otras entidades del municipio. La BDNS publica concesiones. El calendario no permite conocer quién solicitó la ayuda ni inferir que fue denegada.

El importe es la mediana de las concesiones a entidades locales en la edición actual. Si esa mediana no está disponible, se usa la de la edición anterior y se identifica su BDNS. El calendario y su CSV públicos muestran recuentos agregados.
