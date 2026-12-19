/* Hobartics 37028 — English and Spanish text for the site pages.
   The language is saved in localStorage. English is the default. */
(function () {
  'use strict';

  var KEY = 'hobartics-lang';

  var ES = {
    /* Shared header, settings panel and footer */
    "Skip to content": "Saltar al contenido",
    "Main": "Principal",
    "Footer": "Pie de página",
    "Settings": "Configuración",
    "Dark mode": "Modo oscuro",
    "Use a dark paper and ink look.": "Usa un fondo oscuro con estilo de papel y tinta.",
    "Moving parts": "Animaciones",
    "Gentle motion on the logo, glow and cards.": "Movimiento suave en el logo, el brillo y las tarjetas.",
    "Language": "Idioma",
    "Use the site in English or Spanish.": "Usa el sitio en inglés o español.",
    "Home": "Inicio",
    "The team": "El equipo",
    "Season": "La temporada",
    "The season": "La temporada",
    "Projects": "Proyectos",
    "Contact": "Contacto",
    "Features": "Funciones",
    "Screenshots": "Capturas",
    "FAQ": "Preguntas frecuentes",
    "Sponsors": "Patrocinadores",
    "Back to top": "Volver arriba",
    "Loading": "Cargando…",
    "Contact Hobartics": "Contacto de Hobartics",
    "Discord server": "Servidor de Discord",
    "(opens in a new tab)": "(se abre en una pestaña nueva)",
    "Copied!": "¡Copiado!",
    "Copy email address": "Copiar correo electrónico",

    /* Home page */
    "Hobartics 37028 · FTC Team 37028, Hobart, WA": "Hobartics 37028 · Equipo FTC 37028, Hobart, WA",
    "FIRST Tech Challenge · Team 37028": "FIRST Tech Challenge · Equipo 37028",
    "We're the": "Somos los",
    "A rookie FTC team from Hobart, WA. We build a robot each season, write our own software, and make free tools that help other teams drive better.": "Un equipo novato de FTC de Hobart, WA. Cada temporada construimos un robot, escribimos nuestro propio software y hacemos herramientas gratis que ayudan a otros equipos a manejar mejor.",
    "See what we make": "Mira lo que hacemos",
    "Meet DriveCoach": "Conoce DriveCoach",
    "Hobartics 37028 team logo: a wood log on orange with the text Hobartics, 37028 and Hobart, WA": "Logo del equipo Hobartics 37028: un tronco de madera sobre naranja con el texto Hobartics, 37028 y Hobart, WA",
    "Rookie season, 2026–27": "Temporada novata, 2026–27",
    "Team facts": "Datos del equipo",
    "Our FTC team number": "Nuestro número de equipo FTC",
    "Where we build": "Donde construimos",
    "Our rookie season": "Nuestra temporada novata",
    "Free tools": "Herramientas gratis",
    "Made for other teams": "Hechas para otros equipos",
    "Built in Hobart. Built to learn.": "Hechos en Hobart. Hechos para aprender.",
    "We are a rookie team in FIRST Tech Challenge. Students design, build, program and drive our robot each season. We also make our own software, because building the tools is the best way to understand the robot.": "Somos un equipo novato en FIRST Tech Challenge. Cada temporada, los estudiantes diseñan, construyen, programan y manejan nuestro robot. También hacemos nuestro propio software, porque crear las herramientas es la mejor forma de entender el robot.",
    "FIRST Tech Challenge is a robotics competition for students in grades 7 to 12. Teams get a new game each season and build a robot to play it.": "FIRST Tech Challenge es una competencia de robótica para estudiantes de grados 7 a 12. Cada temporada, los equipos reciben un juego nuevo y construyen un robot para jugarlo.",
    "Small team, lots of practice runs.": "Equipo pequeño, muchas rondas de práctica.",
    "Build": "Construir",
    "We design and build a robot for the season game, from the chassis to the intake and scoring parts.": "Diseñamos y construimos un robot para el juego de la temporada, desde el chasis hasta las partes de recolección y anotación.",
    "Program": "Programar",
    "We write Java code for autonomous paths, driver controls and match routines, and test it on our own robot.": "Escribimos código en Java para rutas autónomas, controles del piloto y rutinas de partido, y lo probamos en nuestro propio robot.",
    "Improve": "Mejorar",
    "We review practice runs with our own tools to see where the driver lost time and what to train next.": "Revisamos las rondas de práctica con nuestras propias herramientas para ver dónde perdió tiempo el piloto y qué entrenar después.",
    "How a season comes together": "Cómo se arma una temporada",
    "Every FTC season follows the same path. This is how our rookie team works through it.": "Cada temporada de FTC sigue el mismo camino. Así es como nuestro equipo novato lo recorre.",
    "Phase 01": "Fase 01",
    "Phase 02": "Fase 02",
    "Phase 03": "Fase 03",
    "Phase 04": "Fase 04",
    "Kickoff": "Inicio de temporada",
    "FIRST reveals the season game. We read the rules, study the field and list what a robot must do to score.": "FIRST revela el juego de la temporada. Leemos las reglas, estudiamos la cancha y anotamos lo que el robot debe hacer para anotar puntos.",
    "Design and build": "Diseñar y construir",
    "We design the robot, build the chassis and mechanisms, and test each part on the practice field.": "Diseñamos el robot, construimos el chasis y los mecanismos, y probamos cada parte en la cancha de práctica.",
    "Code and test": "Programar y probar",
    "We program autonomous routes and driver controls, then review our practice runs with our own tools.": "Programamos rutas autónomas y controles del piloto, y luego revisamos nuestras rondas de práctica con nuestras propias herramientas.",
    "Compete and learn": "Competir y aprender",
    "We take the robot to events, play matches, look at what went wrong and improve before the next one.": "Llevamos el robot a los eventos, jugamos partidos, vemos qué salió mal y mejoramos antes del siguiente.",
    "What we make": "Lo que hacemos",
    "Robots first. Tools too.": "Primero robots. También herramientas.",
    "Open tools and code built by our team.": "Herramientas y código abiertos, hechos por nuestro equipo.",
    "Desktop app · Preview v0.3.7": "App de escritorio · Vista previa v0.3.7",
    "A desktop app that analyzes practice video of a robot on a field. It tracks the robot, measures how the driver moves, and compares the route they chose with better options.": "Una app de escritorio que analiza video de práctica de un robot en la cancha. Sigue al robot, mide cómo se mueve el piloto y compara la ruta que eligió con mejores opciones.",
    "It runs on your computer, works offline and needs no account. Other teams can ask us for the preview while it is still in testing.": "Funciona en tu computadora, trabaja sin conexión y no necesita cuenta. Otros equipos pueden pedirnos la vista previa mientras sigue en pruebas.",
    "Learn more about DriveCoach": "Conoce más sobre DriveCoach",
    "FTC DriveCoach — Video Analysis report": "FTC DriveCoach — Informe de análisis de video",
    "FTC DriveCoach video analysis report showing measured coverage, distance tracked, average speed and heading": "Informe de análisis de video de FTC DriveCoach con cobertura medida, distancia recorrida, velocidad promedio y rumbo",
    "A run summary from our test data": "Un resumen de ronda de nuestros datos de prueba",
    "Robot code": "Código del robot",
    "Our own FTC robot code in Java. It covers the drivetrain, ball tracking, turret control, practice routes and autonomous match routines.": "Nuestro propio código de robot FTC en Java. Incluye el tren motriz, el seguimiento de pelotas, el control de la torreta, rutas de práctica y rutinas autónomas de partido.",
    "A free browser app for driver practice. Pick a session, run the drill timer for each driver, log a quick result and see what to train next. It works offline and needs no account.": "Una app gratis para el navegador, para la práctica de pilotos. Elige una sesión, usa el cronómetro de cada ejercicio para cada piloto, guarda un resultado rápido y mira qué entrenar después. Trabaja sin conexión y no necesita cuenta.",
    "Open Practice Deck →": "Abrir Practice Deck →",
    "Driver practice · Web app": "Práctica de pilotos · App web",
    "QR code that opens Practice Deck on a phone": "Código QR que abre Practice Deck en un teléfono",
    "Scan to open on your phone": "Escanea para abrir en tu teléfono",
    "Sponsors and supporters": "Patrocinadores y colaboradores",
    "Thank you to the teams and sponsors behind us": "Gracias a los equipos y patrocinadores que nos apoyan",
    "Our rookie season is possible with help from these organizations and teams.": "Nuestra temporada novata es posible gracias a la ayuda de estas organizaciones y equipos.",
    "Sponsor": "Patrocinador",
    "FTC Team 20460": "Equipo FTC 20460",
    "Thank you for helping the Hobartics in our rookie season.": "Gracias por ayudar a los Hobartics en nuestra temporada novata.",
    "Follow the Hobartics": "Sigue a los Hobartics",
    "Questions about the team, our robot or DriveCoach? Send us a message or find us online.": "¿Preguntas sobre el equipo, nuestro robot o DriveCoach? Envíanos un mensaje o búscanos en línea.",
    "Email": "Correo",
    "Team questions and DriveCoach preview requests.": "Preguntas del equipo y solicitudes de la vista previa de DriveCoach.",
    "Send an email →": "Enviar un correo →",
    "Our team page on Instagram.": "Nuestra página del equipo en Instagram.",
    "Open Instagram →": "Abrir Instagram →",
    "Join our server": "Únete a nuestro servidor",
    "Chat with the team about the robot or DriveCoach.": "Habla con el equipo sobre el robot o DriveCoach.",
    "Join Discord →": "Entrar a Discord →",
    "Use another mail app? Copy the address and paste it into your email.": "¿Usas otra app de correo? Copia la dirección y pégala en tu correo.",
    "Hobartics and the team logo belong to FTC Team 37028. FIRST and FIRST Tech Challenge are trademarks of FIRST.": "Hobartics y el logo del equipo pertenecen a FTC Team 37028. FIRST y FIRST Tech Challenge son marcas de FIRST.",

    /* DriveCoach page */
    "FTC DriveCoach · Practice video analysis by Hobartics 37028": "FTC DriveCoach · Análisis de video de práctica por Hobartics 37028",
    "Desktop app": "App de escritorio",
    "Preview v0.3.7": "Vista previa v0.3.7",
    "Measure the drive.": "Mide el manejo.",
    "Coach": "Entrena",
    "the driver.": "al piloto.",
    "FTC DriveCoach is a free desktop app that analyzes overhead video of a robot practicing on an FTC field. It tracks the robot, measures how the driver moves, and shows where a better route or a calmer approach was possible.": "FTC DriveCoach es una app de escritorio gratis que analiza video desde arriba de un robot que practica en una cancha de FTC. Sigue al robot, mide cómo se mueve el piloto y muestra dónde fue posible una mejor ruta o una aproximación más calmada.",
    "See what it does": "Mira qué hace",
    "How it works": "Cómo funciona",
    "DriveCoach video analysis report: run summary with measured coverage, distance, average speed and heading, above the recording and field trajectory panels": "Informe de análisis de video de DriveCoach: resumen de la ronda con cobertura medida, distancia, velocidad promedio y rumbo, sobre los paneles de grabación y trayectoria en la cancha",
    "The run summary, from our test data": "El resumen de la ronda, de nuestros datos de prueba",
    "DriveCoach facts": "Datos de DriveCoach",
    "Free": "Gratis",
    "No account, no subscription": "Sin cuenta, sin suscripción",
    "Offline": "Sin conexión",
    "Runs on your own computer": "Funciona en tu propia computadora",
    "Private": "Privado",
    "Video stays on your machine": "El video se queda en tu equipo",
    "Desktop app (Tauri)": "App de escritorio (Tauri)",
    "What it does": "Qué hace",
    "More than a stopwatch": "Más que un cronómetro",
    "DriveCoach asks three questions about every practice run: how well did the driver control the robot, how well did they run the mechanisms, and did they make good strategic choices?": "DriveCoach hace tres preguntas sobre cada ronda de práctica: ¿qué tan bien controló el piloto el robot?, ¿qué tan bien manejó los mecanismos?, ¿tomó buenas decisiones estratégicas?",
    "Robot tracking": "Seguimiento del robot",
    "Calibrate the field from four corners, then track the robot with AprilTag markers, OpenCV color and shape detection, or the optional markerless EdgeTAM tracker.": "Calibra la cancha desde sus cuatro esquinas y luego sigue al robot con marcadores AprilTag, detección de color y forma con OpenCV, o el rastreador opcional EdgeTAM sin marcadores.",
    "Driving analytics": "Análisis de manejo",
    "Speed, acceleration, distance, turns, stationary periods, overshoot and alignment error. Five drill templates with targets and reference routes show how close the driver got.": "Velocidad, aceleración, distancia, giros, periodos quieto, exceso de recorrido y error de alineación. Cinco plantillas de ejercicios con objetivos y rutas de referencia muestran qué tan cerca llegó el piloto.",
    "Strategic analysis": "Análisis estratégico",
    "Mark obstacles, scoring zones and game elements. DriveCoach reconstructs the field, plans footprint-aware routes and compares the driver's choice with plausible alternatives.": "Marca obstáculos, zonas de anotación y elementos del juego. DriveCoach reconstruye la cancha, planea rutas que consideran el tamaño del robot y compara la elección del piloto con alternativas posibles.",
    "Review in sync": "Revisión sincronizada",
    "Scrub the video, overlay the tag and trajectory, jump to events and see the heatmap. Every observation is timestamped and linked back to evidence.": "Recorre el video, superpón la etiqueta y la trayectoria, salta a los eventos y mira el mapa de calor. Cada observación tiene hora y enlace a la evidencia.",
    "Track progress": "Sigue el progreso",
    "Compare sessions over time and export a JSON report with measurements, samples, calibration and robot profile snapshots.": "Compara sesiones a lo largo del tiempo y exporta un informe JSON con mediciones, muestras, calibración y copias del perfil del robot.",
    "Local by design": "Local por diseño",
    "No cloud, no accounts, no paid AI. The engine runs on 127.0.0.1 and your recordings stay in a local data folder on your PC.": "Sin nube, sin cuentas, sin IA de pago. El motor funciona en 127.0.0.1 y tus grabaciones se quedan en una carpeta local de tu PC.",
    "Inside the app": "Dentro de la app",
    "From recording to report": "De la grabación al informe",
    "Screenshots of the current preview build, using the team's synthetic test footage.": "Capturas de la vista previa actual, con video de prueba sintético del equipo.",
    "DriveCoach — Video Analysis": "DriveCoach — Análisis de video",
    "DriveCoach — Practice Drills": "DriveCoach — Ejercicios de práctica",
    "DriveCoach — Strategic Analysis": "DriveCoach — Análisis estratégico",
    "DriveCoach — Analysis report": "DriveCoach — Informe de análisis",
    "DriveCoach Video Analysis screen with tracking mode, robot profile and field configuration": "Pantalla de Análisis de video de DriveCoach con modo de seguimiento, perfil del robot y configuración de la cancha",
    "DriveCoach Practice Drills screen for placing targets and a reference route on the field": "Pantalla de Ejercicios de práctica de DriveCoach para colocar objetivos y una ruta de referencia en la cancha",
    "DriveCoach Strategic Analysis screen with a reconstructed field showing actual, recommended and alternative routes": "Pantalla de Análisis estratégico de DriveCoach con una cancha reconstruida que muestra la ruta real, la recomendada y una alternativa",
    "DriveCoach analysis report with robot trajectory, heatmap, speed chart and target approach table": "Informe de análisis de DriveCoach con trayectoria del robot, mapa de calor, gráfica de velocidad y tabla de aproximación a objetivos",
    "Video Analysis: import a recording, pick a robot profile and field, and choose a tracker.": "Análisis de video: importa una grabación, elige un perfil de robot y una cancha, y escoge un rastreador.",
    "Practice Drills: define a target, a route and the criteria for a good run.": "Ejercicios de práctica: define un objetivo, una ruta y los criterios de una buena ronda.",
    "Strategic Analysis: compare the actual route (blue) with a recommended route (green) and an alternative (purple).": "Análisis estratégico: compara la ruta real (azul) con una ruta recomendada (verde) y una alternativa (morada).",
    "Run summary: how much of the run was measured, plus distance, average speed and heading coverage.": "Resumen de la ronda: cuánto de la ronda se midió, más distancia, velocidad promedio y cobertura de rumbo.",
    "What's new": "Novedades",
    "Added in the latest preview": "Nuevo en la última vista previa",
    "Markerless tracking.": "Seguimiento sin marcadores.",
    "An optional EdgeTAM tracker can follow the robot without AprilTag markers.": "Un rastreador EdgeTAM opcional puede seguir al robot sin marcadores AprilTag.",
    "Route comparisons.": "Comparación de rutas.",
    "Footprint-aware route planning shows the driver's route next to plausible alternatives.": "La planeación de rutas que considera el tamaño del robot muestra la ruta del piloto junto a alternativas posibles.",
    "Practice drills.": "Ejercicios de práctica.",
    "Five drill templates with targets and reference routes, including overshoot and alignment.": "Cinco plantillas de ejercicios con objetivos y rutas de referencia, incluidos exceso de recorrido y alineación.",
    "Set up once. Review every run.": "Configura una vez. Revisa cada ronda.",
    "Create a robot and field": "Crea un robot y una cancha",
    "Enter the robot size, tag ID and marker position. Enter the field size in meters.": "Escribe el tamaño del robot, el ID de la etiqueta y la posición del marcador. Escribe el tamaño de la cancha en metros.",
    "Import a video": "Importa un video",
    "Use an overhead clip of practice: MP4, MOV, AVI or MKV up to 4K. Keep the camera fixed.": "Usa un clip de práctica desde arriba: MP4, MOV, AVI o MKV hasta 4K. Mantén la cámara fija.",
    "Click the four corners": "Marca las cuatro esquinas",
    "Mark the field corners so DriveCoach can correct the camera angle. Preview the result.": "Marca las esquinas de la cancha para que DriveCoach corrija el ángulo de la cámara. Mira el resultado.",
    "Run and review": "Ejecuta y revisa",
    "DriveCoach tracks the robot, builds the report and compares your run with the reference.": "DriveCoach sigue al robot, arma el informe y compara tu ronda con la referencia.",
    "An honest preview": "Una vista previa honesta",
    "Know what the numbers mean": "Entiende qué significan los números",
    "FTC DriveCoach is an engineering preview. It is built with care, and it is not a validated competition measurement instrument yet.": "FTC DriveCoach es una vista previa de ingeniería. Está hecho con cuidado y todavía no es un instrumento de medición validado para competencias.",
    "Calculations are deterministic: positions, distances, speeds and route scores come from computer vision and maths, not from AI.": "Los cálculos son deterministas: las posiciones, distancias, velocidades y puntajes de ruta vienen de visión por computadora y matemáticas, no de IA.",
    "Real-camera accuracy is not measured yet. The team must annotate real practice footage first.": "La precisión con cámaras reales aún no se mide. El equipo primero debe anotar video real de práctica.",
    "Mechanism analysis and AI coaching are planned for later milestones. The core app works fully without them and without Ollama.": "El análisis de mecanismos y el entrenamiento con IA están planeados para etapas posteriores. La app principal funciona completa sin ellos y sin Ollama.",
    "Windows installers are unsigned previews. Public release needs signing and more validation.": "Los instaladores de Windows son vistas previas sin firma. Una publicación pública necesita firma y más validación.",
    "Under the hood": "Bajo el capó",
    "Made with open tools": "Hecho con herramientas abiertas",
    "A Tauri 2 desktop shell with a React and TypeScript interface. The analysis engine is Python with OpenCV, NumPy, SQLite, AprilTag 3 and FFmpeg. Optional local AI uses Ollama and is never required.": "Una base de escritorio Tauri 2 con interfaz en React y TypeScript. El motor de análisis es Python con OpenCV, NumPy, SQLite, AprilTag 3 y FFmpeg. La IA local opcional usa Ollama y nunca es obligatoria.",
    "FTC teams": "Equipos FTC",
    "Record a practice run from above, upload it, and get clear feedback within minutes. No special camera or markers are required if you use the experimental markerless tracker.": "Graba una ronda de práctica desde arriba, súbela y recibe comentarios claros en minutos. No se necesita una cámara especial ni marcadores si usas el rastreador experimental sin marcadores.",
    "Coaches": "Entrenadores",
    "Use drill results and route comparisons in practice. See where a driver is losing time and what to train next, with evidence from the video.": "Usa los resultados de ejercicios y la comparación de rutas en la práctica. Mira dónde pierde tiempo un piloto y qué entrenar después, con evidencia del video.",
    "Builders": "Constructores",
    "The engine, frontend and docs live in one project. Architecture notes, validation records and a product specification explain how it is built and tested.": "El motor, la interfaz y la documentación viven en un solo proyecto. Notas de arquitectura, registros de validación y una especificación de producto explican cómo se construye y se prueba.",
    "Questions": "Preguntas",
    "Frequently asked questions": "Preguntas frecuentes",
    "Short answers about how DriveCoach works and what it needs.": "Respuestas cortas sobre cómo funciona DriveCoach y qué necesita.",
    "Does DriveCoach need an internet connection?": "¿DriveCoach necesita conexión a internet?",
    "No. The analysis runs offline on your own computer. The only network service is a local engine on 127.0.0.1 that the desktop app talks to. Optional extras, such as the markerless EdgeTAM tracker and local Ollama coaching, also run on your machine.": "No. El análisis funciona sin conexión en tu propia computadora. El único servicio de red es un motor local en 127.0.0.1 con el que habla la app de escritorio. Las opciones extra, como el rastreador EdgeTAM sin marcadores y el entrenamiento local con Ollama, también funcionan en tu equipo.",
    "Do I need AprilTag markers on my robot?": "¿Necesito marcadores AprilTag en mi robot?",
    "No, but they help. DriveCoach can track the robot with AprilTag markers, with color and shape detection, or with the experimental markerless EdgeTAM tracker. With markerless tracking, heading is only available on annotated frames.": "No, pero ayudan. DriveCoach puede seguir al robot con marcadores AprilTag, con detección de color y forma, o con el rastreador experimental EdgeTAM sin marcadores. Sin marcadores, el rumbo solo está disponible en cuadros anotados.",
    "What kind of video can I import?": "¿Qué tipo de video puedo importar?",
    "MP4, MOV, AVI or MKV files up to 4K, four hours and 8 GB. H.264 MP4 plays most reliably in the app. Keep the camera fixed and overhead, and mark the four field corners so DriveCoach can correct the camera angle.": "Archivos MP4, MOV, AVI o MKV hasta 4K, cuatro horas y 8 GB. El MP4 H.264 se reproduce con más confianza en la app. Mantén la cámara fija y desde arriba, y marca las cuatro esquinas de la cancha para que DriveCoach corrija el ángulo.",
    "Does AI score my driver?": "¿La IA califica a mi piloto?",
    "No. Positions, distances, speeds, drill results and route comparisons are calculated with computer vision and maths, not AI. DriveCoach does not give a single composite score. AI coaching with local Ollama is planned for a later milestone and will always be optional.": "No. Las posiciones, distancias, velocidades, resultados de ejercicios y comparaciones de rutas se calculan con visión por computadora y matemáticas, no con IA. DriveCoach no da un puntaje único. El entrenamiento con IA local Ollama está planeado para una etapa posterior y siempre será opcional.",
    "Is it free? Do I need an account?": "¿Es gratis? ¿Necesito una cuenta?",
    "Yes, it is free and there are no accounts. Your sessions, profiles and videos are stored in a local folder on your PC. You can export a JSON report if you want to share results.": "Sí, es gratis y no hay cuentas. Tus sesiones, perfiles y videos se guardan en una carpeta local de tu PC. Puedes exportar un informe JSON si quieres compartir resultados.",
    "Is it ready for competition use?": "¿Está listo para usarse en competencias?",
    "Not yet. FTC DriveCoach is an engineering preview. Real-camera accuracy has not been measured, and the Windows installers are unsigned. Use it for practice and feedback, and treat the numbers as estimates until more validation is done.": "Todavía no. FTC DriveCoach es una vista previa de ingeniería. No se ha medido la precisión con cámaras reales y los instaladores de Windows no tienen firma. Úsalo para práctica y comentarios, y toma los números como estimaciones hasta que se valide más.",
    "Built by Team 37028": "Hecho por el Equipo 37028",
    "Practice with better feedback": "Practica con mejores comentarios",
    "DriveCoach is made by Team 37028 Hobartics. The preview is not public yet. Want to try it with your team? Email us or join our Discord, and we will share the installer when a build is ready.": "DriveCoach lo hace el Equipo 37028 Hobartics. La vista previa aún no es pública. ¿Quieres probarlo con tu equipo? Escríbenos o únete a nuestro Discord y compartiremos el instalador cuando haya una versión lista.",
    "Practice Deck is our free practice planner and drill timer. It is ready to use now.": "Practice Deck es nuestro planeador de práctica y cronómetro de ejercicios, gratis. Ya está listo para usarse.",
    "Email us for the preview": "Escríbenos por la vista previa",
    "Join our Discord": "Únete a nuestro Discord",
    "FTC DriveCoach is made by Team 37028 Hobartics. FIRST and FIRST Tech Challenge are trademarks of FIRST.": "FTC DriveCoach lo hace el Equipo 37028 Hobartics. FIRST y FIRST Tech Challenge son marcas de FIRST.",

    /* 404 page */
    "Page not found · Hobartics 37028": "Página no encontrada · Hobartics 37028",
    "Page not found": "Página no encontrada",
    "This page is": "Esta página",
    "not here.": "no está aquí.",
    "The link may be old, or the address may have a typo. Go back to the home page or look at DriveCoach.": "El enlace puede ser viejo o la dirección puede tener un error. Vuelve a la página de inicio o mira DriveCoach.",
    "Back to home": "Volver al inicio",

    /* Practice Deck page shell */
    "Practice Deck · Driver practice timer and log by Hobartics 37028": "Practice Deck · Cronómetro y registro de práctica de pilotos por Hobartics 37028",
    "Practice Deck is made by Team 37028 Hobartics. Your data stays on this device. FIRST and FIRST Tech Challenge are trademarks of FIRST.": "Practice Deck lo hace el Equipo 37028 Hobartics. Tus datos se quedan en este dispositivo. FIRST y FIRST Tech Challenge son marcas de FIRST."
  };

  function lang() {
    try { return localStorage.getItem(KEY) === 'es' ? 'es' : 'en'; } catch (e) { return 'en'; }
  }
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  function t(en) { return lang() === 'es' ? (ES[norm(en)] || en) : en; }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, CODE: 1, PRE: 1, TEXTAREA: 1, OPTION: 1 };

  // Text inside these elements is left as it is: app output, code and names.
  function skipped(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentNode) {
      if (SKIP[n.nodeName]) return true;
      if (n.getAttribute && n.getAttribute('translate') === 'no') return true;
      if (n.id === 'app') return true; // Practice Deck content stays as the app writes it.
    }
    return false;
  }

  function setText(node, es) {
    if (node.__hbOrig == null) node.__hbOrig = node.nodeValue;
    var orig = node.__hbOrig;
    var key = norm(orig);
    if (!key) return;
    if (!es) { if (node.nodeValue !== orig) node.nodeValue = orig; return; }
    var tr = ES[key];
    if (!tr) return;
    var next = orig.match(/^\s*/)[0] + tr + orig.match(/\s*$/)[0];
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function apply(root) {
    root = root || document.body;
    if (!root) return;
    var es = lang() === 'es';

    var titleEl = document.querySelector('title');
    if (titleEl && titleEl.firstChild && titleEl.firstChild.nodeType === 3) setText(titleEl.firstChild, es);
    if (root.nodeType === 1) walkAttrs(root, es);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      if (!skipped(node.parentNode)) setText(node, es);
    });
    var list = root.querySelectorAll ? root.querySelectorAll('[placeholder],[aria-label],[title],[alt]') : [];
    Array.prototype.forEach.call(list, function (el) { walkAttrs(el, es); });
  }

  function walkAttrs(el, es) {
    if (SKIP[el.nodeName] || skipped(el)) return;
    var store = el.__hbAttr || (el.__hbAttr = {});
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      if (store[a] == null) store[a] = el.getAttribute(a);
      var orig = store[a];
      if (!es) { if (el.getAttribute(a) !== orig) el.setAttribute(a, orig); return; }
      var tr = ES[norm(orig)];
      if (tr && el.getAttribute(a) !== tr) el.setAttribute(a, tr);
    });
  }

  function setLang(value) {
    var v = value === 'es' ? 'es' : 'en';
    try { localStorage.setItem(KEY, v); } catch (e) {}
    document.documentElement.setAttribute('lang', v);
    apply(document.body);
  }

  document.documentElement.setAttribute('lang', lang());
  apply(document.body);

  window.HobarticsI18n = { lang: lang, t: t, setLang: setLang, apply: apply };
})();
