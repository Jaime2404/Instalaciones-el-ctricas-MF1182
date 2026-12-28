var COURSE_DATA = {
 "summaries": {
  "MF1182_3": {
   "UD1": {
    "title": "UD1. Estructura del mantenimiento de las instalaciones eléctricas",
    "badge": "MF1182_3 · Unidad Didáctica 1",
    "sections": [
     {
      "heading": "1.1. Definición, ciclo de vida, normativa y defectos",
      "points": [
       "<strong>Concepto y objetivos:</strong> El mantenimiento es la función empresarial encargada de controlar el estado de las instalaciones (productivas, auxiliares y de servicios) para prevenir o corregir fallos, cuantificar su estado y evaluar costes. Según AENOR – UNE, combina las acciones técnicas, administrativas y de gestión durante el ciclo de vida de un elemento para conservarlo o devolverlo al estado en que cumpla su función. Persigue garantizar el funcionamiento regular y evitar el envejecimiento prematuro.",
       "<strong>Etapas del ciclo de vida:</strong> Concepción y estudio de viabilidad, diseño (especificaciones, normas, tolerancias y planos), compra, instalación, puesta en marcha, operación y obsolescencia/reposición. La participación del personal de mantenimiento desde el inicio fija el estado de referencia.",
       "<strong>Normativa de obligado cumplimiento:</strong> <ul> <li><strong>REBT:</strong> ITC 29 (locales con riesgo de incendio o explosión), ITC 30 (características especiales), ITC-BT-31 (piscinas y fuentes), ITC-BT-32 (elevación y transporte), ITC-BT-33 (obras), ITC-BT-34 (ferias y stands), ITC-BT-35 (establecimientos agrícolas y hortícolas), ITC-BT-38 (quirófanos y salas de intervención), ITC-BT-39 (cercas eléctricas para ganado) e ITC-BT-40 (instalaciones generadoras en BT). Las inspecciones y faltas se apoyan en las instrucciones ITC3 e ITC5.</li> <li><strong>Normas UNE y europeas:</strong> UNE 20460-7-703:1993 (saunas), UNE 20460-7-704:2001 (obras), UNE 20460-7-705:1993 (agrícolas y hortícolas), UNE 20460-7-708:1994 (caravanas), UNE 21302-826:2005 (vocabulario electrotécnico) y UNE-HD 60364-7-706 (recintos conductores reducidos), 7-708 (campings), 7-709 (instalaciones marinas) y 7-729 (pasillos de mantenimiento).</li> </ul>",
       "<strong>Obligaciones del instalador autorizado en BT y revisiones:</strong> Ejecutar y reparar conforme a normativa, realizar pruebas y ensayos, emitir certificados, coordinar cortes con distribuidora y usuarios, notificar incumplimientos (en peligro manifiesto, aviso inmediato a usuarios/distribuidora y en máximo <strong>24 horas</strong> al órgano competente autonómico), asistir a inspecciones, llevar registro actualizado, informar de accidentes y conservar copia de los contratos de mantenimiento al menos <strong>5 años</strong> tras su finalización. En el régimen obligatorio (industrias con P &gt; 20 kW, espectáculos, pública concurrencia, locales BD2, BD3 y BD4 u otros con &gt;100 personas) intervienen proyectos, inspecciones OCA (cada <strong>5 años</strong> en los supuestos sujetos a inspección inicial o anteriores a 2003), revisiones anuales y contratos con revisiones trimestrales.",
       "<strong>Clasificación de defectos (ITC 5 del REBT):</strong> <ul> <li><strong>Muy grave:</strong> Peligro inmediato para personas o bienes (contactos directos, pública concurrencia, incendio o explosión, características especiales, fines especiales y quirófanos).</li> <li><strong>Grave:</strong> No supone peligro inmediato pero puede serlo al originarse un fallo, o reduce sustancialmente la capacidad de uso (falta de equipotencialidad, protección contra contactos indirectos, aislamiento, protección contra cortocircuitos/sobrecargas, continuidad o sección del conductor de protección, resistencia de tierra elevada, identificación de neutro y protección, ampliaciones no tramitadas según ITC-BT 04 o reiteración de defectos leves).</li> <li><strong>Leve:</strong> No supone peligro ni perturba el funcionamiento y su desviación reglamentaria carece de valor significativo.</li> </ul>"
      ]
     },
     {
      "heading": "1.2. Métodos subjetivos y objetivos",
      "points": [
       "<strong>Método subjetivo:</strong> Se basa en el conocimiento tácito y cualitativo acumulado por técnicos expertos. Suele quedar aislado en «islas de conocimiento», por lo que se gestiona en tres fases: identificar y valorar lo intangible, transformarlo en visible/explícito y volcarlo en una herramienta informática sencilla y bidireccional.",
       "<strong>Método objetivo:</strong> Obtiene datos cuantificables con equipos calibrados según ISO 9000 e ITC-3: <ul> <li><strong>Telurómetro:</strong> Mide resistividad de pozos a tierra y pararrayos (método de Wenner) con cables verde, amarillo y rojo (estacas separadas entre 5 m y 10 m); máximo permisible de puesta a tierra: <strong>20 Ω</strong>.</li> <li><strong>Medidor de aislamiento (ITC MIE-BT 19):</strong> Hasta <strong>8 GΩ</strong> con tensiones auxiliares de 250, 500 y 1.000 V; mide hasta 950 V CC, 700 V CA y 2 kΩ.</li> <li><strong>Multímetro:</strong> Tensión CA/CC hasta 500 V, intensidad CA/CC hasta 20 A y resistencia.</li> <li><strong>Medidor de corrientes de fuga:</strong> Resolución ≤ 1 mA (habitualmente hasta 100 A), útil sin detener máquinas.</li> <li><strong>Detector de tensión:</strong> Capacitivo o resistivo para verificar ausencia de tensión antes de poner a tierra.</li> <li><strong>Analizador-registrador trifásico:</strong> Potencia activa, tensión e intensidad CA/CC, factor de potencia y armónicos.</li> <li><strong>Verificador de sensibilidad de diferenciales y curvas de magnetotérmicos:</strong> Curvas <strong>B</strong> (3–5 I<sub>n</sub>, cables), <strong>C</strong> (5–10 I<sub>n</sub>, uso general/industrial), <strong>D</strong> (10–14 I<sub>n</sub>, arranques fuertes) y <strong>Z</strong> (2,4–3,6 I<sub>n</sub>, circuitos electrónicos).</li> <li><strong>Verificador de continuidad (multímetro tipo lápiz)</strong>, <strong>medidor de resistencia de bucle</strong> (resolución ≤ 0,1 Ω), <strong>luxómetro</strong> (alumbrado de emergencia) y equipos específicos de fines especiales (analizador de perturbaciones, electrodos para aislamiento de suelos y comprobador del vigilante de aislamiento de quirófanos).</li> </ul>"
      ]
     },
     {
      "heading": "1.3 a 1.5. Mantenimiento correctivo, preventivo y predictivo",
      "points": [
       "<strong>Correctivo:</strong> Puede ser <em>programado</em> (no detiene la producción) o <em>avería</em> (la interrumpe). Exige cumplir PRL y usar EPI (casco, guantes de carnaza, gafas, arnés con línea de vida, manga larga, calzado dieléctrico y escalera dieléctrica de tijera), cortar tensión y no trabajar en exterior o subestaciones con lluvia. Incluye actuación en contactos, iluminación (lámpara, fotocelda, balastro, batería de emergencia), cuadros y transformadores (servicio externo especializado).",
       "<strong>Preventivo:</strong> Sigue cinco pasos (selección de equipos, análisis de fallos, política de mantenimiento, plan y seguimiento/control). Se programa por horas de servicio, ciclos o tiempo transcurrido, e incluye sustitución de componentes, desmontajes, engrases y cambio de líquidos en contactos, luminarias interiores/exteriores, interruptores, cuadros, registros externos, transformadores (nivel, fugas, análisis anual de laboratorio del aceite y aislamiento a tierra) y subestaciones.",
       "<strong>Predictivo:</strong> Analiza tendencias bajo condiciones normales y extremas mediante inspección <em>visual</em> (sin herramientas), <em>cercana</em> (con instrumentos, sin desmontar ni cortar tensión) y <em>detallada</em> (abriendo cubiertas). En <strong>quirófanos</strong> exige informe inicial previo a la puesta en servicio, control al menos <strong>semanal</strong> del vigilante de aislamiento y protecciones, medidas de continuidad y aislamiento al menos <strong>mensuales</strong>, revisión <strong>anual</strong> y registro firmado en el libro de mantenimiento."
      ]
     },
     {
      "heading": "1.6 y 1.7. Sistema experto (Kaizen) y selección del plan de mantenimiento",
      "points": [
       "<strong>Sistema experto y Kaizen:</strong> Integra la Gestión del Conocimiento en tres fases (identificar conocimiento tácito/tangible y barreras, formalizarlo en una base común y fortalecer su uso con incentivos). Los eventos Kaizen siguen 4 pasos cíclicos (verificación de misión, diagnóstico de causas, resolución y medida/mantenimiento de resultados) y pueden ser individuales (<em>Kaizen Teian</em>), grupales (<em>Gemba Kaizen</em>) o de cambio total de proceso (<em>Kaikaku</em>). El manual cita reducciones del <strong>26 %</strong> en ejecución preventivo/correctivo, <strong>52 %</strong> en acciones críticas no cíclicas y <strong>36 %</strong> en adiestramiento de nuevo personal.",
       "<strong>Plan y Órdenes de Trabajo (OT):</strong> Divide actividades de organización (personas, funciones, jerarquía) y de equipos. Clasifica las OT en 7 tipos: <strong>1</strong> (inspección visual), <strong>2</strong> (lubricación y niveles), <strong>3</strong> (verificaciones <em>on-line</em> con instrumentación propia), <strong>4</strong> (verificaciones con instrumentos externos sencillos o complejos), <strong>5</strong> (tareas condicionales), <strong>6</strong> (tareas sistemáticas) y <strong>7</strong> (grandes revisiones / cero horas / <em>Overhaul</em> / <em>Hard Time</em>). Asigna tipos 1–3 a fallos <em>tolerables</em>, añade 4–5 en <em>importantes</em> y abarca 1–7 en <em>críticos</em>, buscando <strong>disponibilidad, confiabilidad y mantenibilidad</strong>."
      ]
     }
    ]
   },
   "UD2": {
    "title": "UD2. Gestión del aprovisionamiento de las instalaciones eléctricas",
    "badge": "MF1182_3 · Unidad Didáctica 2",
    "sections": [
     {
      "heading": "2.1 y 2.2. Gestión, almacenamiento y costes de explotación",
      "points": [
       "<strong>Ámbitos de gestión:</strong> Recursos (materiales e inmateriales), tiempos, logística (remota o presencial) y economía (costes directos, indirectos y de oportunidad).",
       "<strong>Almacenamiento:</strong> Aunque no añade valor directo al producto, compensa costes de transporte-producción, desajustes estacionales oferta/demanda y fluctuaciones de precios de materias primas (cobre, acero, petróleo). Sustituye las pilas simples (inestables por encima de unos 7 m) por estanterías y sistemas informatizados.",
       "<strong>Diferencia entre gestión de almacenes e inventarios:</strong> Almacenes responde a <em>¿dónde?</em> y <em>¿cómo?</em>; inventarios responde a <em>¿qué?</em>, <em>¿cuánto?</em> y <em>¿a cuánto?</em>. El almacén se rige por principios de custodia única, funciones definidas, control de puertas, registro diario, código único por artículo, ubicación señalizada, inventarios físicos por personal ajeno y acceso restringido.",
       "<strong>Costes de inventario y valoración:</strong> Se dividen en costes de <strong>almacenamiento</strong> (alquiler/amortización, seguros, mermas, personal y financieros), <strong>renovación del stock</strong> (gestión de pedidos, transporte y distribución) y <strong>ruptura de pedido</strong> (parada productiva o falta de suministro). Las salidas se valoran mediante <strong>PMP</strong> (Precio Medio Ponderado), <strong>FIFO</strong> (primero en entrar, primero en salir) o <strong>LIFO</strong> (último en entrar, primero en salir). Para priorizar referencias se usa el análisis <strong>ABC</strong> (Ley de Pareto 20/80: A ≈ 20–25 % de artículos y 65–80 % del valor; B hasta el 50 % acumulado y 90–95 %; C el resto)."
      ]
     },
     {
      "heading": "2.3 y 2.4. Vida útil, reciclaje y renovación de equipos",
      "points": [
       "<strong>Amortización y deterioro:</strong> Aplica coeficientes lineales máximos y periodos máximos en años (RD 1777/2004, agrupaciones 15, 31, 32, 33 y 64) y diagnostica el deterioro con ensayos de baterías, aislamiento (≤ 1 kV y &gt; 5 kV), interruptores, inyección primaria, relés, transformadores, tangente delta, localización de fallos en cables, micrómetros, telurímetros y análisis de aceite.",
       "<strong>Tecnologías y líneas de reciclaje de RAEE:</strong> Antes de desmontar o triturar se retiran CFC, PCB, metales pesados (bario, estroncio, plomo) y pirorretardantes bromados. Se aplican cuatro métodos: desmontaje/separación manual, reciclaje mecánico, incineración/refinado y reciclaje químico, diferenciando línea marrón y línea de monitores/televisores con TRC (perforación del cono para eliminar vacío, separación de vidrios y aspiración de polvo de fósforo).",
       "<strong>Renovación y reconstrucción:</strong> Fija 20 años como límite genérico de seguridad en determinados componentes eléctricos y detalla parámetros del aceite de transformadores (pérdida por evaporación &lt; 0,2 % tras 5 h a 100 °C, índice de envejecimiento e inhibidores). Analiza el límite de vida económica con el ejemplo de montacargas (el 20 % del coste total es compra y el 80 % operación/mantenimiento; reemplazo económico entre 10.000 y 14.000 horas según motor eléctrico o combustión, intensidad y uso anual)."
      ]
     },
     {
      "heading": "2.5 a 2.10. Proveedores, almacén, catálogos, pedidos y manutención",
      "points": [
       "<strong>Normalización y certificación:</strong> AENOR emite normas UNE (adaptaciones EN e ISO, como ISO 9000) y ENAC acredita a los organismos certificadores, integrándose en Calidad Total (dirección participativa, equipos de trabajo, Kaizen y reingeniería).",
       "<strong>Diseño del almacén y catálogo de repuestos:</strong> Evalúa gestión propia frente a subcontratación, ubicación <em>glocal</em> y dimensionado en metros cúbicos. Los catálogos electrónicos <em>online</em> clasifican piezas con etiquetas (<em>tags</em>), se integran con proveedores y usan códigos de barras <strong>GTIN</strong> (GS1).",
       "<strong>Control de existencias, pedidos y logística:</strong> Divide el almacén en zonas de recepción, almacenamiento/reserva, <em>picking</em>, salida/consolidación, paso/maniobra y oficinas, con flujos <strong>LIFO</strong>, <strong>FIFO</strong> y <strong>FEFO</strong>. Incluye aprovisionamiento continuo (<strong>CRP</strong>), respuesta eficiente al consumidor (<strong>ECR</strong>), <em>just in time</em> (ejemplo SILS en automoción) y los 10 errores logísticos frecuentes (falta de aviso en puerto, revisión documental/Incoterms, errores en BL, demoras de contenedor, incumplimiento de transportistas, infradimensionamiento, falta de seguridad, inexactitud de inventario, material inservible y falta de planificación).",
       "<strong>Indicadores y equipos de manutención:</strong> Define MTBF = tiempo de funcionamiento / n.º de fallos (o MTTF + MTTR en reparables), MTTR = tiempo de inactividad / n.º de fallos y Disponibilidad = MTBF / (MTBF + MTTR). Clasifica equipos en transpaletas (manuales y motorizadas), apiladores (manuales y mixtos), carretillas trilaterales (1.000–1.500 kg, hasta 9,1 m), transelevadores y equipos guiados."
      ]
     }
    ]
   },
   "UD3": {
    "title": "UD3. Organización del mantenimiento de las instalaciones eléctricas",
    "badge": "MF1182_3 · Unidad Didáctica 3",
    "sections": [
     {
      "heading": "3.1. Documentación técnica de las instalaciones",
      "points": [
       "<strong>Fases del proyecto:</strong> Estudio Previo, Anteproyecto, Proyecto Básico (permite solicitar licencia municipal tras visado, no ejecutar) y Proyecto de Ejecución (detalle completo para ejecutar), seguidos de Dirección de obra y Liquidación y recepción.",
       "<strong>Estructura UNE 157001:2002 (8 Documentos Básicos):</strong> <strong>DB 00</strong> Índice General, <strong>DB 01</strong> Memoria, <strong>DB 02</strong> Anexos, <strong>DB 03</strong> Planos, <strong>DB 04</strong> Pliego de Condiciones, <strong>DB 05</strong> Estado de Mediciones, <strong>DB 06</strong> Presupuesto (y resumen) y <strong>DB 07</strong> Estudios con entidad propia (Seguridad y Salud, PRL, impacto ambiental). Distingue proyecto <em>administrativo</em> (autorizaciones y registros) y <em>ejecutivo o constructivo</em> (definición y valoración técnica completa)."
      ]
     },
     {
      "heading": "3.2. Averías, revisiones e inspecciones periódicas",
      "points": [
       "<strong>Avería por falta de corriente (80 % del total):</strong> <ul> <li>Fusión de fusibles por sobrecarga (<strong>40 %</strong>): nunca aumentar el calibre ni reparar un fusible fundido.</li> <li>Fusión de fusibles por cortocircuito (<strong>25 %</strong>): si funde al instante es corto; se aísla desconectando receptores, midiendo con ohmímetro (&gt; 200.000 Ω) o mediante lámpara en serie de pocos vatios.</li> <li>Fallo de aislamiento y disparo del diferencial (<strong>20 %</strong>): reconexión secuencial de receptores; ante disparos intempestivos con más de 6 equipos con fuentes rectificadas (PC, TV), repartir fases o instalar diferenciales superinmunizados, sin puentear ni anular jamás el diferencial.</li> <li>Ausencia de tensión en red (<strong>5 %</strong>), cable de alimentación cortado en extremos (<strong>5 %</strong>) y borne suelto recalentado (<strong>5 %</strong>).</li> </ul>",
       "<strong>Avería por fallo mecánico (5 %):</strong> Tornillería floja (añadir arandelas de presión), mal asentamiento de apoyos y fallos en cojinetes/rodamientos (conviene sustituir ambos rodamientos del eje a la vez).",
       "<strong>Avería del circuito eléctrico (15 %):</strong> Disparo de magnetotérmico/fusibles (sobreconsumo), disparo de diferencial (derivación a tierra), ambos simultáneos (motor quemado en dos o tres fases) o parada sin síntomas (comprobar sensores de puerta, temperatura y temporizadores)."
      ]
     },
     {
      "heading": "3.3 y 3.4. Organización de intervenciones, RRHH y herramientas",
      "points": [
       "<strong>Estructura y subcontratación:</strong> Divide tareas en grupos homogéneos con responsable y coordinación horizontal/vertical para evitar tareas «en terreno de nadie». El <em>outsourcing</em> puede ser <em>programado y externalizado</em> o <em>internalizado</em>.",
       "<strong>Documentos operativos:</strong> Informe de mantenimiento correctivo (causa, antecedentes, impacto, tiempo, mejora), hoja de parte de avería, orden de reparación e historial por máquina con resumen estadístico semestral.",
       "<strong>Familias de herramientas:</strong> Mecánicas (llaves de boca fija, mixta, estrella acodada, carraca, vaso, tubo, Allen, inglesa, Stillson, dinamométricas y extractores), eléctricas (tijeras aisladas), instrumentación (multímetro, detector de tensión), predictivo (analizador de vibraciones, cámara termográfica y boroscopio) y elevación (polipasto manual de cadena 2T y tráctel 2T)."
      ]
     }
    ]
   },
   "UD4": {
    "title": "UD4. Interpretación de la documentación técnica de las instalaciones eléctricas",
    "badge": "MF1182_3 · Unidad Didáctica 4",
    "sections": [
     {
      "heading": "4.1. Croquis, simbología, escalas y acotación",
      "points": [
       "<strong>Croquis a mano alzada:</strong> Se ejecuta en 6 fases (análisis, elección de vistas/perspectivas, replanteo, acotación y toma de medidas, anotación de especificaciones con fecha y revisión). Se clasifica en croquis posteriores a la construcción (de detalle y de conjunto/montaje), previos (de ideas, cálculo, ejecución, proyecto y trabajo) y de contornos o diagramáticos.",
       "<strong>Normativa gráfica y bornas:</strong> Aplica <strong>IEC 61082</strong> (documentación electrotécnica), <strong>EN / UNE-EN 60617</strong> (partes 2 a 13 de símbolos gráficos) e <strong>IEC 60445</strong> (marcado). Contactos principales: 1–6 (tripolares) o 1–8 (tetrapolares). Contactos auxiliares de dos cifras: la decena indica número de orden (9 y 0 para relés térmicos) y la unidad la función (1-2 NC, 3-4 NA, 5-6 NC especial/temporizado, 7-8 NA especial/temporizado). Bobinas: A1-A2 (y B1-B2 en segundo devanado); regleteros con prefijo X (X1, X2...).",
       "<strong>Proporciones, escalas y acotación:</strong> Cuarto, tercero y medio proporcional; escala natural (1:1), de reducción (1:2,5 hasta 1:50.000; viviendas 1:50 o 1:100, cuadros de contadores 1:20) y de ampliación (2:1, 5:1, 10:1). La acotación (UNE 1039-94 e ISO 129-1985) emplea cifra de cota, línea de cota, líneas auxiliares, línea indicadora y símbolo extremo."
      ]
     },
     {
      "heading": "4.2. Manuales del fabricante, marcado CE y bases de precios",
      "points": [
       "<strong>Directiva de Máquinas 2006/42/CE y RD 1644/2008:</strong> Obligan al fabricante a entregar manual de instrucciones al menos en castellano (con datos del fabricante, declaración CE, planos, uso previsto, contraindicaciones, montaje, puesta en servicio, riesgos residuales, EPI, mantenimiento, repuestos, ruido y radiaciones no ionizantes), elaborar el Expediente Técnico de Construcción, emitir la Declaración CE de conformidad y colocar el marcado CE.",
       "<strong>Software y bancos de precios:</strong> DmElect, CYPEdoc (Libro del Edificio), Tarifec On Line y bases paramétricas/FIEBDC-3 (BDC de Madrid, BCCA de Andalucía y Generador de Precios de la Región de Murcia)."
      ]
     },
     {
      "heading": "4.3 a 4.9. REBT, contratación eléctrica, medio ambiente y seguridad industrial",
      "points": [
       "<strong>REBT (artículo 18 e ITC-BT-04):</strong> Detalla los grupos que exigen proyecto técnico (industrias &gt; 20 kW, locales húmedos/polvorientos/corrosión y bombas &gt; 10 kW, mojados/generadores &gt; 10 kW, temporales &gt; 50 kW, viviendas/oficinas &gt; 100 kW por CGP, unifamiliares &gt; 50 kW, garajes con ventilación forzada o &gt;5 plazas naturales, pública concurrencia, riesgo de incendio/explosión, quirófanos, alumbrado exterior &gt; 5 kW y piscinas &gt; 5 kW) frente a los que solo requieren Memoria Técnica de Diseño (MTD). Incluye Guía Técnica de aplicación (no vinculante) y tramitación autonómica (por ejemplo TECI y plataforma CLARA en Andalucía).",
       "<strong>Contratación eléctrica (RD 216/2014):</strong> Modalidades <strong>PVPC</strong> (≤ 1 kV y ≤ 10 kW), <strong>precio fijo anual (12 meses)</strong> y <strong>contratación bilateral</strong> en mercado libre, desglosando derechos de acceso, extensión (no se repiten si la baja fue hace menos de 3 años), enganche, verificación, otros gastos y fianza.",
       "<strong>Gestión ambiental y seguridad industrial:</strong> Requisitos de <strong>EN ISO 14001:2004</strong> (política ambiental, planificación, recursos, comunicación, documentación, control operacional, emergencias, verificación/auditoría interna y revisión por la dirección), junto con el <strong>RD 1215/1997</strong> (equipos de trabajo) y la <strong>Ley 31/1995</strong> de PRL (art. 29 obligaciones del trabajador y art. 41 fabricantes, importadores y suministradores)."
      ]
     }
    ]
   },
   "UD5": {
    "title": "UD5. Planificación y gestión del mantenimiento de las instalaciones eléctricas",
    "badge": "MF1182_3 · Unidad Didáctica 5",
    "sections": [
     {
      "heading": "5.1 a 5.3. Planificación, programación, plantilla y documentos",
      "points": [
       "<strong>Niveles y tiempos:</strong> Diferencia mantenimiento <em>técnico-legal</em> y <em>técnico-legal más recomendado</em> (añade pautas del fabricante), así como MUS (de uso/visual) y MHT (<em>Hard Time</em>). Grados de preparación: 10 % sin preparación, 60 % general y 30 % exhaustiva. El ciclo de tiempos suma desplazamiento, preparación, ejecución y esperas/imprevistos, con programación a largo plazo (&gt; 1 año), medio plazo (semanal/mensual) y diaria (reservando habitualmente un 20 % para urgencias).",
       "<strong>Cálculo de personal y medios:</strong> N.º oficiales = Horas totales de mantenimiento / Horas convenio (ejemplo: 1.756 h/año en el convenio siderometalúrgico de Madrid citado en el texto) más retén 24 h. Medios: furgoneta, PC con BMS/impresora, <em>smartphone</em>/tablet, <em>walkie-talkies</em>, uniformes, EPI, herramientas y fungibles.",
       "<strong>Circuito documental y prioridades:</strong> <strong>ST</strong> (Solicitud de Trabajo, solo correctivo), <strong>OT</strong> (Orden de Trabajo), <strong>PDT</strong> (Parte Diario de Trabajo), <strong>CER</strong> (Certificaciones), <strong>VS</strong> (Vales de Salida) y <strong>BR</strong> (Bonos de Recepción). Prioridades: <strong>I</strong> (emergencia inmediata), <strong>A</strong> (urgente, 24 h), <strong>B</strong> (normal, 1 semana) y <strong>C</strong> (parada programada). Se completa con hoja de control, informe de situación inicial (al primer mes), informes mensuales y anuales, libros de mantenimiento y circuito jerárquico de compras (firma del jefe de equipo hasta <strong>500 €</strong> y del gestor por encima)."
      ]
     },
     {
      "heading": "5.4 y 5.5. Análisis de averías, calidad y control externo (OCA)",
      "points": [
       "<strong>Clasificación de fallos:</strong> Según manifestación (evidente, progresivo, súbito, oculto), magnitud (parcial, total), combinación (cataléptico o por degradación), aparición (infantil, aleatorio, desgaste), efectos (menor, significativo, crítico, catastrófico) y causa (primario, secundario, múltiple).",
       "<strong>Cuatro metodologías de análisis:</strong> Diagrama de <strong>Pareto</strong> (20/80), diagrama de <strong>Ishikawa</strong> o espina de pescado (<strong>4M</strong>: Métodos, Máquinas, Materiales y Mano de Obra), <strong>Método Sistemático</strong> (4 fases y 10 etapas) y <strong>AMFE</strong> (NPR = F × G × D, cada factor puntuado de 1 a 10).",
       "<strong>Control interno y externo (OCA):</strong> Avisos internos pactados (urgente &lt; 6 h, normal &lt; 48 h y otros). Inspecciones <strong>OCA</strong> con calificación <em>favorable</em>, <em>condicionada</em> (máximo <strong>6 meses</strong> para subsanar en instalaciones en servicio) o <em>negativa</em> (remisión inmediata a la Comunidad Autónoma). Inspecciones periódicas cada <strong>5 años</strong> en instalaciones que requirieron inspección inicial (industriales &gt; 100 kW, pública concurrencia, riesgo incendio/explosión clase I salvo garajes &lt;25 plazas, mojados &gt; 25 kW, piscinas &gt; 10 kW, quirófanos y alumbrado exterior &gt; 5 kW) y cada <strong>10 años</strong> en zonas comunes de viviendas con potencia instalada &gt; 100 kW."
      ]
     },
     {
      "heading": "5.6 a 5.11. Recursos humanos, predictivo y diagramas de Gantt",
      "points": [
       "<strong>Organización humana y contratos:</strong> Supervisores (entre 8 y 20 operarios), separación entre personal de línea y <em>staff</em>, formación continua frente a adiestramiento técnico, <strong>TPM</strong> (Mantenimiento Productivo Total y mantenimiento autónomo en 12 pasos) y contratos de subcontratación con cláusulas jurídicas, técnicas y financieras.",
       "<strong>Técnicas predictivas (intervalo P–F):</strong> Técnicas directas (inspección visual, líquidos penetrantes, partículas magnéticas, radiografía y ultrasonidos) e indirectas (análisis de lubricantes/ferrografía, vibraciones, presión, temperatura, termografía infrarroja e impulsos de choque en rodamientos).",
       "<strong>Diagramas de Gantt (MS Project):</strong> Eje vertical de tareas y horizontal de tiempo, camino crítico, dependencias fin-inicio, final-final e inicio-inicio, retardos positivos/negativos, vistas, tablas, filtros, ordenación, estilos de barra, informes personalizados y control de carga de trabajo/sobreasignación (&gt; 8 h)."
      ]
     }
    ]
   },
   "UD6": {
    "title": "UD6. Gestión de residuos de las instalaciones eléctricas",
    "badge": "MF1182_3 · Unidad Didáctica 6",
    "sections": [
     {
      "heading": "6.1. Clasificación de residuos y marco legal de los RAEE",
      "points": [
       "<strong>Tipología y peligrosidad:</strong> Residuos domésticos, comerciales y peligrosos (Ley 22/2011: explosivo E, comburente O, extremadamente inflamable F+, fácilmente inflamable F, inflamable, muy tóxico T+, tóxico T, nocivo Xn, corrosivo C, irritante Xi, peligroso para el medio ambiente N, riesgo biológico y RAEE), además de aceites usados y biorresiduos.",
       "Real Decreto 208/2005 <strong>(modificado por RD 367/2010):</strong> Abarca AEE de hasta <strong>1.000 V CA</strong> y <strong>1.500 V CC</strong> identificados con el contenedor tachado, agrupados en <strong>10 categorías</strong> (grandes electrodomésticos, pequeños electrodomésticos, informática y telecomunicaciones, electrónica de consumo, alumbrado, herramientas eléctricas/electrónicas, juguetes/deporte, aparatos médicos no implantados ni infectados, vigilancia/control y máquinas expendedoras). Fija el orden de prioridad: <strong>prevención, reutilización, reciclado, otras formas de valorización y eliminación</strong>, articulados mediante Sistemas Integrados de Gestión (SIG) / responsabilidad ampliada del productor."
      ]
     },
     {
      "heading": "6.2. Zonas y recipientes de almacenaje seguro",
      "points": [
       "<strong>Extracción obligatoria previa (Anexo III):</strong> Condensadores con PCB, componentes con mercurio, pilas y acumuladores, placas de circuitos impresos de móviles o de superficie &gt; 10 cm^2, tóneres, plásticos con pirorretardantes bromados, amianto, TRC, gases CFC/HCFC/HFC/HC, lámparas de descarga, pantallas LCD &gt; 100 cm^2 (o con retroiluminación de descarga), cables exteriores, fibras cerámicas refractarias, componentes radiactivos no exentos y condensadores electrolíticos peligrosos (altura &gt; 25 mm o diámetro &gt; 25 mm).",
       "<strong>Requisitos de zonas, envases, etiquetado y compatibilidad:</strong> Pavimento impermeable, cubierta cuando proceda, recogida de derrames, decantadores/desengrasadores y básculas en tratamiento. Envases de polietileno de alta densidad para residuos químicos y etiqueta indeleble con nombre del residuo, código <strong>LER</strong>, fecha de envasado, titular (nombre, dirección y teléfono) y pictogramas negros sobre fondo naranja. Matriz de compatibilidad: inflamables solo con inflamables o irritantes; explosivos con ninguno; tóxicos con tóxicos o irritantes; comburentes con comburentes (y condicionado con irritantes)."
      ]
     },
     {
      "heading": "6.3 y 6.4. Ciclo de gestión, RCD, trazabilidad y medios de protección",
      "points": [
       "<strong>Ciclo RAEE, RCD y Centros de Transferencia (CTR):</strong> Etapas de recogida separada, transporte, almacenamiento y tratamiento (descontaminación previa, almacenaje y valorización). Incluye los <strong>RCD</strong> (código CER 170000) y los <strong>CTR</strong> con sus zonas de descarga (báscula y tara), vertido (foso/tolva y compactadora) y carga. La trazabilidad del residuo desde origen hasta destrucción emplea etiquetas <strong>RFID</strong> y registro en la nube para evitar circuitos ilegales.",
       "<strong>Riesgos y medidas preventivas (Ley 31/1995 y NTP 717):</strong> Analiza descarga, conducción de vehículos, vertido en foso, control de prensa, mantenimiento/limpieza y carga. Medidas clave: <ul> <li>Bordillo de <strong>30 cm</strong> y barandilla homologada de <strong>90 cm</strong> en fosos.</li> <li>Arnés o cinturón anclado en trabajos en altura superiores a <strong>3,5 m</strong>.</li> <li>Señalización y protección de salientes a altura inferior a <strong>2,5 m</strong>.</li> <li>Cabinas cerradas herméticamente con filtrado de aire independiente, detección continua de gases (SH<sub>2</sub>) en depuradoras interiores, máscara de escape con filtro polivalente <strong>A2B2K2E2P3</strong>, mascarilla <strong>FFP3</strong> en limpieza con agua a presión, ropa de alta visibilidad, calzado antideslizante, casco, gafas, guantes anticorte/químicos, lavaojos y consignación eléctrica.</li> </ul>"
      ]
     }
    ]
   }
  }
 },
 "questions": [
  {
   "id": "UD1_1",
   "uf": "UD1",
   "unit": "Autoevaluación",
   "unitTitle": "Estructura del mantenimiento",
   "question": "Elija la opción correcta, respecto de la definición del mantenimiento.",
   "options": [
    "El mantenimiento es un departamento de la empresa, encargado de velar por que nada se rompa.",
    "El mantenimiento es una función dentro de las actividades empresariales encargadas del control del estado de las instalaciones.",
    "El mantenimiento permite que las instalaciones estén siempre funcionando.",
    "El mantenimiento es una actividad destinada a prolongar el ciclo de vida de las instalaciones."
   ],
   "correctIndex": 1
  },
  {
   "id": "UD1_2",
   "uf": "UD1",
   "unit": "Autoevaluación",
   "unitTitle": "Estructura del mantenimiento",
   "question": "A la actividad encargada de minimizar el número de averías de la empresa se denomina:",
   "options": [
    "Mantenimiento correctivo.",
    "Mantenimiento preventivo.",
    "Mantenimiento predictivo.",
    "b y c son válidas."
   ],
   "correctIndex": 3
  },
  {
   "id": "UD1_3",
   "uf": "UD1",
   "unit": "Autoevaluación",
   "unitTitle": "Estructura del mantenimiento",
   "question": "¿Cuál es la diferencia entre inspección y mantenimiento?",
   "options": [
    "Son la misma cosa.",
    "Las inspecciones las realiza sólo una OCA.",
    "Las inspecciones son una tarea más del mantenimiento, y por otro lado también hay obligatoriedad de pasar inspecciones por una OCA.",
    "Las inspecciones no son necesarias, lo que es necesario es hacer el mantenimiento."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD1_4",
   "uf": "UD1",
   "unit": "Autoevaluación",
   "unitTitle": "Estructura del mantenimiento",
   "question": "Los defectos se clasifican en:",
   "options": [
    "Muy grave, grave, y leve.",
    "Muy Peligroso, peligroso, leve.",
    "Avería, Fallo Grave, Fallo leve.",
    "Ninguna es verdadera."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD1_5",
   "uf": "UD1",
   "unit": "Autoevaluación",
   "unitTitle": "Estructura del mantenimiento",
   "question": "El método subjetivo es aquél que:",
   "options": [
    "Se aplica cuando no tienes ninguna otra forma de determinar la avería.",
    "Se utiliza como método de inspección visual.",
    "Utiliza todo el conocimiento tácito del experto en mantenimiento.",
    "Determina si existe avería con una tasa de fiabilidad muy grande."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD1_6",
   "uf": "UD1",
   "unit": "Autoevaluación",
   "unitTitle": "Estructura del mantenimiento",
   "question": "¿Con qué aparato mediríamos las intensidades de fuga?",
   "options": [
    "Medidor de corrientes de fuga.",
    "Telurómetro.",
    "Detector de tensión.",
    "Analizador de corriente."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD1_7",
   "uf": "UD1",
   "unit": "Autoevaluación",
   "unitTitle": "Estructura del mantenimiento",
   "question": "¿En un entorno empresarial, es obligatorio, para un técnico de mantenimiento, el verificar la normativa de Prevención de Riesgos Laborales?",
   "options": [
    "Sí, siempre.",
    "Sólo cuando va a efectuar las tareas propias de su función.",
    "Nunca, no es competencia suya.",
    "Sólo cuando prevea que puede haber peligro."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD1_8",
   "uf": "UD1",
   "unit": "Autoevaluación",
   "unitTitle": "Estructura del mantenimiento",
   "question": "Un sistema experto de mejora continua sirve para:",
   "options": [
    "Incluir el conocimiento tácito de los expertos de mantenimiento en las pautas de actuación del plan de mantenimiento.",
    "Para mejorar día a día como su nombre indica.",
    "Para aumentar el ciclo de vida de la instalación eléctrica.",
    "Ninguna es válida."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD1_9",
   "uf": "UD1",
   "unit": "Autoevaluación",
   "unitTitle": "Estructura del mantenimiento",
   "question": "¿Cuál de las siguientes NO es función del departamento de mantenimiento?",
   "options": [
    "Elaborar el plan de mantenimiento.",
    "Fijar los plazos, las frecuencias, los recursos necesarios para realizar dicha actividad.",
    "Gestionar la compra de material para el mantenimiento.",
    "Negociar con los proveedores los precios del material de mantenimiento."
   ],
   "correctIndex": 3
  },
  {
   "id": "UD1_10",
   "uf": "UD1",
   "unit": "Autoevaluación",
   "unitTitle": "Estructura del mantenimiento",
   "question": "El plan de mantenimiento debe incluir:",
   "options": [
    "Las personas y las funciones de esas personas.",
    "Las personas, sus funciones, responsabilidades y jerarquía, las tareas de trabajo, las instalaciones, sus características y su frecuencia de actuación.",
    "Los partes de las OT realizadas para el mantenimiento.",
    "Los costes de las tareas de mantenimiento."
   ],
   "correctIndex": 1
  },
  {
   "id": "UD2_1",
   "uf": "UD2",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión del aprovisionamiento",
   "question": "¿Cuál de las siguientes NO forma parte de la gestión del mantenimiento?",
   "options": [
    "Gestión de Recursos.",
    "Gestión de los tiempos.",
    "Gestión de la estrategia de negocio.",
    "Gestión económica del mantenimiento."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD2_2",
   "uf": "UD2",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión del aprovisionamiento",
   "question": "¿Cuál de las siguientes NO forma parte de los procesos logísticos?",
   "options": [
    "Gestión de existencias.",
    "Gestión de almacenes.",
    "Gestión de pedidos y distribución.",
    "Gestión de RRHH."
   ],
   "correctIndex": 3
  },
  {
   "id": "UD2_3",
   "uf": "UD2",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión del aprovisionamiento",
   "question": "¿Cuál de los siguientes NO es un coste de inventario?",
   "options": [
    "Costes de almacenamiento.",
    "Costes de acatamiento.",
    "Costes de renovación del stock.",
    "Costes de ruptura del pedido."
   ],
   "correctIndex": 1
  },
  {
   "id": "UD2_4",
   "uf": "UD2",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión del aprovisionamiento",
   "question": "¿Cuál de las siguientes NO es causa para sustituir un conductor eléctrico?",
   "options": [
    "La sección no es acorde con la potencia consumida por la instalación.",
    "Cuando existen diferencias de grosor en su recorrido, por deficiencia en la calidad.",
    "Cuando existe entrecruzamiento en su trayecto.",
    "Cuando existe algún daño mecánico."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD2_5",
   "uf": "UD2",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión del aprovisionamiento",
   "question": "Los elementos que participan en la gestión de la calidad total son: (señale la correcta).",
   "options": [
    "La dirección anticipativa.",
    "Los equipos de bombeo.",
    "La mejora discontinua (Kaizen).",
    "La ingeniería de campo."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD2_6",
   "uf": "UD2",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión del aprovisionamiento",
   "question": "¿Cuál de los siguientes NO es un subproceso de la gestión de actividades del almacén?",
   "options": [
    "Recepción.",
    "Almacenamiento.",
    "Traslación.",
    "Movimiento."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD2_7",
   "uf": "UD2",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión del aprovisionamiento",
   "question": "¿Cuál de las siguientes NO es una ventaja de disponer de un catálogo informatizado?",
   "options": [
    "La creación del catálogo es intuitiva e inmediata.",
    "Posibilidad de integración con otras Bases de Datos.",
    "Consulta online desde cualquier lugar geográfico.",
    "Posibilidad de una gestión con diferentes usuarios, con diferentes permisos de acceso."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD2_8",
   "uf": "UD2",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión del aprovisionamiento",
   "question": "El proceso de Recepción en el control de existencia incluye este objetivo (señale el que proceda).",
   "options": [
    "Planificación de la entrada de recursos humanos.",
    "La descarga en el puerto marítimo.",
    "La verificación del material recibido.",
    "La actualización de los registros de usuarios en la Base de Datos."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD2_9",
   "uf": "UD2",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión del aprovisionamiento",
   "question": "La entrega paletizada es:",
   "options": [
    "Una entrega de material que requiere de recursos para el movimiento del material.",
    "Una entrega de paletas para la construcción.",
    "La entrega de lienzos en blanco en el sector artístico.",
    "La entrega pautada a una determinada hora."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD2_10",
   "uf": "UD2",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión del aprovisionamiento",
   "question": "¿Cuál de las siguientes NO es una zona del almacén?",
   "options": [
    "Zona de recepción.",
    "Zona de salida.",
    "Zona de oficinas.",
    "Zona de administración."
   ],
   "correctIndex": 3
  },
  {
   "id": "UD3_1",
   "uf": "UD3",
   "unit": "Autoevaluación",
   "unitTitle": "Organización del mantenimiento",
   "question": "¿Cuál de los siguientes NO es un documento técnico que deba redactarse en las fases de un proyecto?",
   "options": [
    "Estudio Previo.",
    "Anteproyecto.",
    "Proyecto Clásico.",
    "Proyecto de Ejecución."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD3_2",
   "uf": "UD3",
   "unit": "Autoevaluación",
   "unitTitle": "Organización del mantenimiento",
   "question": "¿Qué contiene el Documento Básico 00?",
   "options": [
    "El índice.",
    "El presupuesto.",
    "El alcance.",
    "Las normas de referencia."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD3_3",
   "uf": "UD3",
   "unit": "Autoevaluación",
   "unitTitle": "Organización del mantenimiento",
   "question": "¿Qué contiene el Documento Básico 01?",
   "options": [
    "El presupuesto.",
    "El índice.",
    "El alcance.",
    "Las normas y las referencias."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD3_4",
   "uf": "UD3",
   "unit": "Autoevaluación",
   "unitTitle": "Organización del mantenimiento",
   "question": "¿Qué contiene el Documento Básico 02?",
   "options": [
    "El presupuesto.",
    "Los requisitos de diseño.",
    "Los anexos.",
    "Las normas y las referencias."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD3_5",
   "uf": "UD3",
   "unit": "Autoevaluación",
   "unitTitle": "Organización del mantenimiento",
   "question": "¿Qué contiene el Documento Básico 03?",
   "options": [
    "Los planos.",
    "Los requisitos de diseño.",
    "Los anexos.",
    "Las normas y las referencias."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD3_6",
   "uf": "UD3",
   "unit": "Autoevaluación",
   "unitTitle": "Organización del mantenimiento",
   "question": "¿Qué contiene el Documento Básico 04?",
   "options": [
    "Los requisitos de diseño.",
    "Los anexos.",
    "Los pliego de condiciones.",
    "Las normas y las referencias."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD3_7",
   "uf": "UD3",
   "unit": "Autoevaluación",
   "unitTitle": "Organización del mantenimiento",
   "question": "¿Qué contiene el Documento Básico 06?",
   "options": [
    "Los requisitos de diseño.",
    "Los presupuestos.",
    "Las condiciones de índice económica.",
    "Las normas y las referencias."
   ],
   "correctIndex": 1
  },
  {
   "id": "UD3_8",
   "uf": "UD3",
   "unit": "Autoevaluación",
   "unitTitle": "Organización del mantenimiento",
   "question": "¿Qué contiene el Documento Básico 07?",
   "options": [
    "Estudio Básico de Seguridad y Salud.",
    "Los requisitos de diseño.",
    "Las condiciones de índice económica.",
    "Las normas y las referencias."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD3_9",
   "uf": "UD3",
   "unit": "Autoevaluación",
   "unitTitle": "Organización del mantenimiento",
   "question": "¿Qué tipo de avería es la más frecuente?",
   "options": [
    "Las averías electrónicas.",
    "Las averías mecánicas.",
    "Las averías por falta de corriente.",
    "Las averías por fallo eléctrico."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD3_10",
   "uf": "UD3",
   "unit": "Autoevaluación",
   "unitTitle": "Organización del mantenimiento",
   "question": "¿Cuál de las siguientes averías NO se debe a falta de corriente?",
   "options": [
    "Fusión de los fusibles por sobrecarga.",
    "Fusión de los fusibles por cortocircuito.",
    "Mal ajuste de la tornillería.",
    "Existencia de un borne suelto."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD4_1",
   "uf": "UD4",
   "unit": "Autoevaluación",
   "unitTitle": "Interpretación de la documentación técnica",
   "question": "¿Qué contiene un croquis técnico?",
   "options": [
    "Los detalles técnicos del diseño.",
    "Una escala predefinida y precisa.",
    "Un esbozo del diseño.",
    "El trazado preciso del dibujo con las dimensiones exactas, tolerancias, tipos de material según las normas de referencia."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD4_2",
   "uf": "UD4",
   "unit": "Autoevaluación",
   "unitTitle": "Interpretación de la documentación técnica",
   "question": "¿Qué instrumentos se usan para realizar el croquis?",
   "options": [
    "Un programa de software.",
    "Escuadras, cartabones, y regla milimetrada.",
    "Ninguno, se realiza a mano alzada.",
    "Plumilla de 0,5, y escalímetro."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD4_3",
   "uf": "UD4",
   "unit": "Autoevaluación",
   "unitTitle": "Interpretación de la documentación técnica",
   "question": "¿Es necesario acotar en un croquis?",
   "options": [
    "No, nunca.",
    "Sí, hay que medir con aparatos de medida.",
    "No, no es necesario.",
    "Sí, pero no se realiza ninguna medición."
   ],
   "correctIndex": 1
  },
  {
   "id": "UD4_4",
   "uf": "UD4",
   "unit": "Autoevaluación",
   "unitTitle": "Interpretación de la documentación técnica",
   "question": "¿Qué tipos de croquis hay después de que haberse construido la pieza/ construcción?",
   "options": [
    "Detalle.",
    "Especificaciones.",
    "Global.",
    "Parcial."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD4_5",
   "uf": "UD4",
   "unit": "Autoevaluación",
   "unitTitle": "Interpretación de la documentación técnica",
   "question": "¿Cuál de los siguientes NO es un tipo de croquis previo a la construcción de una pieza o instalación?",
   "options": [
    "Cálculo.",
    "Ejecución.",
    "Conjunto.",
    "Ideas."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD4_6",
   "uf": "UD4",
   "unit": "Autoevaluación",
   "unitTitle": "Interpretación de la documentación técnica",
   "question": "¿Cuál de las siguientes normas NO rige los símbolos gráficos para esquemas?",
   "options": [
    "EN 60617-2.",
    "EN 60617-6.",
    "EN 60617-10.",
    "EN 60617-5."
   ],
   "correctIndex": 3
  },
  {
   "id": "UD4_7",
   "uf": "UD4",
   "unit": "Autoevaluación",
   "unitTitle": "Interpretación de la documentación técnica",
   "question": "¿Es obligatorio redactar el manual de Instrucciones del fabricante?",
   "options": [
    "Sí, siempre y por parte del fabricante.",
    "Sí, siempre y por parte del usuario.",
    "No, nunca.",
    "No es necesario."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD4_8",
   "uf": "UD4",
   "unit": "Autoevaluación",
   "unitTitle": "Interpretación de la documentación técnica",
   "question": "¿Qué es el catálogo del fabricante?",
   "options": [
    "Es el documento utilizado para la redacción de presupuestos.",
    "Contiene el muestrario de los productos del proveedor.",
    "Es la carpeta de ventas del fabricante.",
    "Es el documento que muestra al conjunto de fabricantes que suministran productos a una empresa."
   ],
   "correctIndex": 1
  },
  {
   "id": "UD4_9",
   "uf": "UD4",
   "unit": "Autoevaluación",
   "unitTitle": "Interpretación de la documentación técnica",
   "question": "¿Dónde se encuentra la normativa para la redacción de la documentación que se precisa para la ejecución y puesta en servicio de las instalaciones?",
   "options": [
    "En el ITC-19.",
    "En el ITC-20.",
    "En el ITC-04.",
    "En el ITC-03."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD4_10",
   "uf": "UD4",
   "unit": "Autoevaluación",
   "unitTitle": "Interpretación de la documentación técnica",
   "question": "¿Cuál de los siguientes NO es un tipo actual de contrato de suministro eléctrico?",
   "options": [
    "Tarifa regulada PVPC.",
    "Precio fijo anual del kWh consumido.",
    "Contratación bilateral.",
    "Tarifa PEHD."
   ],
   "correctIndex": 3
  },
  {
   "id": "UD5_1",
   "uf": "UD5",
   "unit": "Autoevaluación",
   "unitTitle": "Planificación y gestión del mantenimiento",
   "question": "¿Cuál de las siguientes NO es una tarea de la planificación del mantenimiento preventivo?",
   "options": [
    "Preparación de los trabajos.",
    "Determinación de los procedimientos.",
    "Obtención de los permisos.",
    "Realizar las pruebas de selección del equipo técnico."
   ],
   "correctIndex": 3
  },
  {
   "id": "UD5_2",
   "uf": "UD5",
   "unit": "Autoevaluación",
   "unitTitle": "Planificación y gestión del mantenimiento",
   "question": "¿En qué se diferencia el mantenimiento técnico legal del mantenimiento técnico?",
   "options": [
    "En que tiene en consideración lo estipulado por las normativas vigentes en cada momento.",
    "En que lo realiza el abogado de la empresa.",
    "En que está sellado por los tribunales.",
    "En que será formalmente presentado para su aceptación por las Administraciones Públicas."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD5_3",
   "uf": "UD5",
   "unit": "Autoevaluación",
   "unitTitle": "Planificación y gestión del mantenimiento",
   "question": "¿Cuál de los siguientes NO es un tiempo que se mida en mantenimiento?",
   "options": [
    "Tiempo de desplazamiento.",
    "Tiempo de preparación.",
    "Tiempo de ejecución.",
    "Tiempo de anulación."
   ],
   "correctIndex": 3
  },
  {
   "id": "UD5_4",
   "uf": "UD5",
   "unit": "Autoevaluación",
   "unitTitle": "Planificación y gestión del mantenimiento",
   "question": "¿Cuál de los siguientes NO es un tipo de trabajo de mantenimiento?",
   "options": [
    "Trabajos diversos.",
    "Redundantes.",
    "De ayuda a producción.",
    "Mantenimiento extraordinario."
   ],
   "correctIndex": 1
  },
  {
   "id": "UD5_5",
   "uf": "UD5",
   "unit": "Autoevaluación",
   "unitTitle": "Planificación y gestión del mantenimiento",
   "question": "¿Cuál de las siguientes NO es una periodicidad de planificación de los trabajos?",
   "options": [
    "Inmediata.",
    "A MP.",
    "A LP.",
    "Diariamente."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD5_6",
   "uf": "UD5",
   "unit": "Autoevaluación",
   "unitTitle": "Planificación y gestión del mantenimiento",
   "question": "¿Cuál de los siguientes NO es un objetivo de la organización del mantenimiento preventivo?",
   "options": [
    "Adecuar las periodicidades de todas las intervenciones de mantenimiento.",
    "Organizar las tareas del staff de recursos humanos.",
    "Ahorrar tiempo.",
    "Homogeneizar la curva de tiempo."
   ],
   "correctIndex": 1
  },
  {
   "id": "UD5_7",
   "uf": "UD5",
   "unit": "Autoevaluación",
   "unitTitle": "Planificación y gestión del mantenimiento",
   "question": "¿Cuál de los siguientes NO es un medio técnico necesario para el personal de mantenimiento?",
   "options": [
    "iphone de última generación.",
    "Furgoneta.",
    "Equipo PC.",
    "EPI’s."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD5_8",
   "uf": "UD5",
   "unit": "Autoevaluación",
   "unitTitle": "Planificación y gestión del mantenimiento",
   "question": "Según cómo se manifiesta el fallo, ¿cuál de los siguientes NO es un tipo de avería?",
   "options": [
    "Evidentes.",
    "Regresivas.",
    "Súbitas.",
    "Ocultas."
   ],
   "correctIndex": 1
  },
  {
   "id": "UD5_9",
   "uf": "UD5",
   "unit": "Autoevaluación",
   "unitTitle": "Planificación y gestión del mantenimiento",
   "question": "¿Cuál de los siguientes aspectos NO se estudia en el análisis de recursos humanos?",
   "options": [
    "Integración Jefe-Técnico.",
    "Número de supervisores.",
    "Funciones del personal.",
    "Número de efectivos."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD5_10",
   "uf": "UD5",
   "unit": "Autoevaluación",
   "unitTitle": "Planificación y gestión del mantenimiento",
   "question": "¿Cuál es la herramienta más utilizada para la planificación sistemática y ordenada de tareas?",
   "options": [
    "Diagrama de Gantt.",
    "Diagrama de Pareto.",
    "Diagrama de Ishikawa.",
    "Diagrama sistemático."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD6_1",
   "uf": "UD6",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión de residuos",
   "question": "¿Cuál es la normativa relativa a los aparatos eléctricos y electrónicos y la gestión de sus residuos?",
   "options": [
    "Real Decreto 251/2006, de 3 de marzo.",
    "Real Decreto 228/2006, de 24 de febrero.",
    "Real Decreto 208/2005, de 25 de febrero.",
    "Real Decreto 1619/2005, de 30 de diciembre."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD6_2",
   "uf": "UD6",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión de residuos",
   "question": "¿Cuál de los siguientes NO es un objetivo del RD 208/2005?",
   "options": [
    "Prevenir la generación de estos residuos.",
    "Reducir su eliminación y la peligrosidad de sus componentes.",
    "Fomentar la reutilización de los aparatos.",
    "Evaluación de los residuos."
   ],
   "correctIndex": 3
  },
  {
   "id": "UD6_3",
   "uf": "UD6",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión de residuos",
   "question": "¿A qué sección pertenecen las aspiradoras según la clasificación de los AEE definida en el RD 208/2005?",
   "options": [
    "Juguetes y equipos deportivos o de tiempo libre.",
    "Pequeños electrodomésticos.",
    "Aparatos de alumbrado.",
    "Aparatos electrónicos de consumo."
   ],
   "correctIndex": 1
  },
  {
   "id": "UD6_4",
   "uf": "UD6",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión de residuos",
   "question": "¿A qué sección pertenecen las Herramientas para soldar (con o sin aleación) o para aplicaciones similares, dentro de la clasificación de los AEE definida en el RD 208/2005?",
   "options": [
    "Juguetes y equipos deportivos o de tiempo libre.",
    "Herramientas eléctricas o electrónicas.",
    "Aparatos de alumbrado.",
    "Aparatos electrónicos de consumo."
   ],
   "correctIndex": 1
  },
  {
   "id": "UD6_5",
   "uf": "UD6",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión de residuos",
   "question": "¿Cuál de los siguientes componentes NO es necesario extraer de los AEE recogidos por medios selectivos?",
   "options": [
    "Pilas.",
    "Componentes de Mercurio.",
    "Plásticos inertes.",
    "Cables eléctricos exteriores."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD6_6",
   "uf": "UD6",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión de residuos",
   "question": "¿Cuál de las siguientes NO es una condición exigida a las zonas de almacenamiento de RAEE?",
   "options": [
    "Pavimento impermeable.",
    "Recipientes apropiados para pilas y acumuladores.",
    "Disponer de básculas para pesar.",
    "Disponer de aparatos higrómetros."
   ],
   "correctIndex": 3
  },
  {
   "id": "UD6_7",
   "uf": "UD6",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión de residuos",
   "question": "¿Cuál es la etapa previa a los que deben ser sometidos los RAEE que puedan ser reciclados y valorizados?",
   "options": [
    "Descontaminación.",
    "Descomposición en partes más pequeñas.",
    "Desinsectación.",
    "Desestimación de componentes inútiles."
   ],
   "correctIndex": 0
  },
  {
   "id": "UD6_8",
   "uf": "UD6",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión de residuos",
   "question": "¿Dónde NO deben entregar los ciudadanos los RAEE procedentes del hogar?",
   "options": [
    "En los puntos limpios.",
    "En los contenedores de basura habituales.",
    "Al distribuidor/comercios de venta.",
    "A la empresas de recogida/reutilización."
   ],
   "correctIndex": 1
  },
  {
   "id": "UD6_9",
   "uf": "UD6",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión de residuos",
   "question": "¿Cuál de las siguientes NO es una de las tres zonas de un Centro de Transferencia de Residuos?",
   "options": [
    "Zona de carga.",
    "Zona de vertido.",
    "Zona de recogida.",
    "Zona de descarga."
   ],
   "correctIndex": 2
  },
  {
   "id": "UD6_10",
   "uf": "UD6",
   "unit": "Autoevaluación",
   "unitTitle": "Gestión de residuos",
   "question": "¿Cuál es la normativa que rige el reglamento de medios de protección de los trabajadores que gestionan los RAEE, entre otros?",
   "options": [
    "RD 208/2005.",
    "Ley 2/2011, de 4 de marzo.",
    "Ley 31/1995 de PRL.",
    "Real Decreto-ley 17/2012, de 4 de mayo."
   ],
   "correctIndex": 2
  },
  {
   "id": "TEST_1",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿De qué está compuesta la función de aprovisionamiento?",
   "options": [
    "Está compuesta por las actividades de logística, adquisición y almacenamiento de las materias primas.",
    "Está compuesta por todas aquellas actividades que se ocupan de seleccionar, adquirir y almacenar las materias primas necesarias en el proceso productivo, y del almacenamiento de los productos fabricados por la empresa.",
    "Estás compuesta por las actividades que se ocupan de seleccionar, adquirir, almacenar y financiar las materias primas necesarias en el proceso productivo, y del almacenamiento de los productos fabricados por la empresa.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 1
  },
  {
   "id": "TEST_2",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Qué es un sistema Just in Time?",
   "options": [
    "Es un sistema de precios justos.",
    "Es un sistema que permite reducir los tiempos de almacenamiento.",
    "Es un sistema que permite reducir los tiempos de aprovisionamiento.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 1
  },
  {
   "id": "TEST_3",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Cuál de las siguientes NO es una técnica de mantenimiento predictivo?",
   "options": [
    "Partículas magnéticas.",
    "Partículas eléctricas.",
    "Inspección radiográfica.",
    "Ultrasonidos."
   ],
   "correctIndex": 1
  },
  {
   "id": "TEST_4",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Qué es una estrategia GLOCAL?",
   "options": [
    "Es una forma mal escrita de Global.",
    "Es una estrategia para la gestión del material.",
    "Es una estrategia, que aplicada a la ubicación geográfica de los almacenes, permite un doble enfoque: local y global.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 2
  },
  {
   "id": "TEST_5",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Cuál de los siguientes NO forma parte de los informes anuales a realizar?",
   "options": [
    "Relación de intervenciones.",
    "Relación de proveedores.",
    "Inventario de los equipos.",
    "Propuestas de mejoras."
   ],
   "correctIndex": 1
  },
  {
   "id": "TEST_6",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Qué contiene un diagrama de Gantt?",
   "options": [
    "Una representación del camino crítico.",
    "Una valoración de los recursos y sus costes.",
    "Una representación gráfica de las tareas del proyecto respecto del tiempo.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 2
  },
  {
   "id": "TEST_7",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Cómo arranca una tarea de mantenimiento correctivo?",
   "options": [
    "Con una orden de trabajo.",
    "Con un parte de avería.",
    "Con una hoja de conformidad.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 1
  },
  {
   "id": "TEST_8",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Cuál es el objetivo del mantenimiento correctivo?",
   "options": [
    "Es el conjunto de actividades que conducen a la corrección de faltas y anormalidades en los equipos a medida que se van presentando, en el funcionamiento habitual de las instalaciones.",
    "Es el conjunto de actividades que conducen al análisis de faltas y anormalidades en los equipos a medida que se van presentando, en el funcionamiento habitual de las instalaciones.",
    "Es el conjunto de actividades que conducen a la prevención de faltas y anormalidades en los equipos a medida que se van presentando, en el funcionamiento habitual de las instalaciones.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 0
  },
  {
   "id": "TEST_9",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Para qué se desarrolla el expediente técnico de construcción?",
   "options": [
    "Para facilitar la información sobre el diseño.",
    "Para ayudar en la fabricación.",
    "Para especificar el funcionamiento de la máquina.",
    "Todas son ciertas."
   ],
   "correctIndex": 3
  },
  {
   "id": "TEST_10",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Qué significa valorizar los RAEE?",
   "options": [
    "Significa evaluar su valor económico.",
    "Significa extraer lo que es valioso de los RAEE.",
    "Significa comercializar los RAEE.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 1
  },
  {
   "id": "TEST_11",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Qué significa tener el mantenimiento en outsourcing?",
   "options": [
    "Es la estrategia de externalizar todas las tareas en un servicio de mantenimiento externo.",
    "Es contratar a un equipo de mantenimiento externo para que trabaje dentro de la empresa.",
    "Ay B son ciertas.",
    "Ninguna es cierta."
   ],
   "correctIndex": 0
  },
  {
   "id": "TEST_12",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Qué es el análisis de averías?",
   "options": [
    "Es el conjunto de actividades de investigación que, aplicadas sistemáticamente, trata de identificar las causas de las averías y establecer un plan que permita su eliminación.",
    "Es el conjunto de técnicas para reproducir la avería y conseguir así descubrir su origen.",
    "Es el conjunto de métodos que se encargan de determinar el origen de las averías con el fin de que no vuelvan a producirse.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 0
  },
  {
   "id": "TEST_13",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Qué es el manual de instrucciones del fabricante?",
   "options": [
    "Es el documento informativo básico e imprescindible para poder llevar a cabo un buen uso de la máquina de acuerdo con las previsiones del fabricante recogidas en el expediente técnico de construcción.",
    "Es un documento no obligatorio que ha de realizar el fabricante para que el usuario conozca las instrucciones y los riesgos de uso de la máquina.",
    "Es un manual que será elaborado por el usuario cuando comience a utilizar la máquina.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 0
  },
  {
   "id": "TEST_14",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Qué es la Tarifa regulada PVPC?",
   "options": [
    "La tarifa que factura un precio fijo por el KWh consumido.",
    "La tarifa que aplica el precio real que tenga el mercado.",
    "La tarifa que es debida a un contrato bilateral.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 1
  },
  {
   "id": "TEST_15",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Qué regula el Real Decreto 208/2005?",
   "options": [
    "Legislación que recoge la normativa de los residuos generados por los aparatos eléctricos y electrónicos y su gestión.",
    "Es la legislación que aplica a la Prevención de Riesgos Laborales.",
    "Es la legislación que regula los residuos generados por las edificaciones.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 0
  },
  {
   "id": "TEST_16",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Cuál es el objetivo del mantenimiento predictivo?",
   "options": [
    "Evitar que vuelvan a aparecer averías.",
    "Garantizar el funcionamiento de las instalaciones bajo las mismas condiciones de funcionamiento base y bajo condiciones extremas.",
    "Conseguir el funcionamiento de las instalaciones, cuando éstas fallan.",
    "Conseguir que la instalación logre pasar las pruebas ytests en el peor de los casos de funcionamiento."
   ],
   "correctIndex": 1
  },
  {
   "id": "TEST_17",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Qué función está atribuida específicamente al mantenimiento eléctrico?",
   "options": [
    "Gestión de Compras.",
    "Gestión de Recursos Humanos.",
    "Todas las anteriores.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 3
  },
  {
   "id": "TEST_18",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Qué es el KAIZEN?",
   "options": [
    "Es una filosofía de mejora continua, gestión integral de la documentación, el aprendizaje a través del aprendizaje y de la experiencia permite conseguir la implementación del sistema de calidad total.",
    "Es un método de trabajo que permite mejorar en la gestión del mantenimiento basado en el aprendizaje continuo y en la implementación de un sistema de calidad.",
    "Es una estrategia de negocio para incrementar los beneficios debidos a la reducción del coste del mantenimiento.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 1
  },
  {
   "id": "TEST_19",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Cómo se calcula el número de oficiales de mantenimiento necesarios?",
   "options": [
    "Haciendo el cálculo en función del presupuesto del servicio de mantenimiento.",
    "Calculándolo en función del salario que se está dispuesto a pagar por cada oficial.",
    "Dividiendo el número de horas de servicio entre el número de horas del convenio.",
    "Ninguna de las anteriores."
   ],
   "correctIndex": 2
  },
  {
   "id": "TEST_20",
   "uf": "TEST",
   "unit": "Test Final",
   "unitTitle": "Test Final del módulo",
   "question": "¿Cuál de los siguientes NO es un método de análisis de averías?",
   "options": [
    "AMFE.",
    "Bareto.",
    "Sistemático de Averías.",
    "Ishikawa."
   ],
   "correctIndex": 1
  }
 ]
};
