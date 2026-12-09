# Guía técnica de los proyectos

Guía de estudio para comprender el código, ejecutarlo y explicar sus decisiones. Los proyectos se han desarrollado con ayuda de IA; antes de una entrevista, revisa y personaliza el código, reproduce las pruebas y explica solo aquello que puedas demostrar.

## SmartTicket
**Problema:** registrar, clasificar y gestionar incidencias IT.

- Frontend HTML/CSS/JavaScript, peticiones fetch y DOM. Backend Python/FastAPI. SQLite para persistencia local.
- POST /api/tickets valida entradas con Pydantic, clasifica y almacena. PATCH actualiza estados; GET recupera tickets.
- Las consultas parametrizadas evitan interpolar entradas en SQL. La autenticación HTTP Basic es local y de un solo operador, no un sistema de roles.
- Tres modos: reglas por palabras clave, Naive Bayes multinomial entrenado sobre ejemplos sintéticos (categoría; prioridad mediante reglas), y LLM opcional. Se valida la salida del LLM y se aplica fallback si falla.
- El modelo local se evalúa con un conjunto sintético independiente. No extrapolar la exactitud a tickets reales. La demo web no llama al backend ni a un LLM.
- Prueba: crea una incidencia de VPN, comprueba categoría/prioridad, cambia el estado y filtra. Ejecuta las pruebas; para una llamada real al proveedor configura una clave fuera de GitHub.

**Preguntas que debes poder responder:** ¿Qué diferencia hay entre reglas, Naive Bayes y LLM? ¿Qué es una API REST? ¿Por qué una consulta parametrizada? ¿Qué falta antes de desplegar para usuarios reales? ¿Qué mide la matriz de confusión?

## RunTrack
**Problema:** registrar y analizar sesiones de running, inspirado en la preparación de una media maratón.

- Prototipo web en JavaScript y versión Android en Kotlin con UI nativa, DatePickerDialog y persistencia SharedPreferences en JSON.
- Training.kt separa lógica de dominio: validación, ritmo, resumen y cálculo de días.
- Ritmo medio ponderado = minutos totales / kilómetros totales. No es la media simple de los ritmos individuales.
- La fecha de carrera es 4 de abril de 2027; LocalDate evita errores por hora del día.
- Los datos son locales; no hay GPS, sincronización entre dispositivos ni plan prescrito.
- Prueba: añade 5 km en 30 min y 10 km en 55 min. Ritmo combinado 5:40/km. Elimina una sesión, gira la pantalla y vuelve a abrir la app.

**Preguntas:** ¿Por qué Kotlin? ¿Cómo separaste lógica y UI? ¿Qué conserva SharedPreferences y qué no? ¿Por qué pruebas unitarias? ¿Cómo evolucionarías a Room o a una API remota?

## DataInsight
**Problema:** convertir datos de ventas ficticios en indicadores de negocio.

- CSV común de 24 filas; JavaScript agrega y filtra el dashboard, Python y SQLite verifican los KPIs con SQL.
- Power BI: proyecto PBIP con modelo TMDL, consulta Power Query M, medidas DAX y definición PBIR. Abrir en Desktop para verificar el renderizado y refrescar los datos.
- Ingresos = SUM(unidades × precio); beneficio bruto = SUM(unidades × (precio − coste)); margen = beneficio / ingresos. No promediar márgenes por fila.
- Los totales sin filtros esperados son 66.890 € de ingresos, 36.565 € de beneficio bruto, 561 unidades y aproximadamente 54,66% de margen.
- Prueba: filtra región y categoría, compara las cifras del CSV y de SQL y verifica el filtro en Power BI.

**Preguntas:** ¿Qué diferencia hay entre BI y un informe estático? ¿Qué diferencia hay entre una medida DAX y una columna calculada? ¿Cómo tratas ingresos cero? ¿Por qué verificaste los mismos KPIs en SQL? ¿Cómo crearías dimensiones y una tabla de hechos en una evolución futura?

## FlowAgent
**Problema:** procesar solicitudes internas de forma controlada. El motor JavaScript valida, clasifica por reglas, asigna departamentos y aplica políticas de aprobación. Las acciones generan borradores ficticios y un registro de eventos. Un modelo opcional propone la categoría, pero nunca puede rebajar una aprobación exigida por las reglas. n8n dispone de una plantilla de recepción y enrutamiento, no de ejecución real.

**Prueba:** crea una compra, comprueba que no hay acción antes de aprobar, rechaza otra solicitud y verifica su historial. Ejecuta las pruebas de transiciones. No confundas una simulación de workflow con un agente autónomo conectado a servicios reales.

**Preguntas:** ¿Por qué separar clasificación de autorización? ¿Cómo impedirías acciones duplicadas? ¿Cómo harías persistente la auditoría? ¿Qué aporta un LLM frente a reglas? ¿Qué controles añadirías a un webhook público?

## Portfolio
HTML semántico, CSS responsive, modo claro/oscuro con localStorage, versión española e inglesa, GitHub Pages, demos en iframe y visor de imágenes con dialog y retorno de foco. La web es estática; no despliega un servidor Python.

## Preparación práctica
Ejecuta cada proyecto, lee sus módulos, haz un pequeño cambio propio y crea un commit que puedas explicar. Practica una exposición de 60 segundos: problema → arquitectura → decisión técnica → prueba → mejora futura. No memorices una explicación de código que todavía no has revisado.
