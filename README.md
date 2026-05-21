# 🤖 AI Portfolio Showdown: Codex vs. OpenCode vs. Antigravity

¿Cómo abordan la creación de un portfolio profesional tres inteligencias artificiales con diferentes enfoques y capacidades? Este repositorio contiene un análisis comparativo y la implementación de tres portfolios web distintos generados a partir del perfil público de GitHub de **[Jorge Grandia (@jlg777)](https://github.com/jlg777)**, un Desarrollador Full Stack de Mendoza, Argentina.

El objetivo de este proyecto es evaluar y comparar el código, las decisiones de diseño y la experiencia de usuario (UX) producida por:
1. **OpenAI Codex** (Modelo de completado de código convencional)
2. **OpenCode** (Asistente/Agente de desarrollo estándar)
3. **Antigravity** (Agente de ingeniería de software de Google DeepMind especializado en desarrollo frontend premium e interactivo)

---

## 📊 Tabla Comparativa Resumida

| Dimensión | 📁 PORTFOLIO 1 (Codex) | 📁 PORTFOLIO 2 (OpenCode) | 📁 PORTFOLIO 3 (Antigravity) |
| :--- | :--- | :--- | :--- |
| **Identificación del Desarrollador** | Alias literal (`J0RG1T0`) | Alias literal (`J0RG1T0`) | Nombre real e identificador (`Jorge Grandia`) |
| **Alineación Visual** | Estándar / Limpio | Elegante / Retícula | Ultra Premium / Inmersivo |
| **Paleta de Colores** | `#0f1115` con violeta/índigo (Convencional) | `#08111f` con cian/azul (Sleek Dark) | `#050816` con gradientes de cian, azul y violeta profundo |
| **Interactividad Web** | Scroll básico y menú móvil | Scroll reveal estático | **Cursor glow interactivo**, **Parallax por hardware**, scroll progress animado |
| **Visualización de Proyectos** | Tarjetas con tags estándar de GitHub | Grid clásico con descripción textual | **Mockups interactivos CSS** (Terminal interactiva, consola API, chat de WebSocket, panel de analíticas) |
| **Calidad de Código CSS** | Estructura básica con variables CSS | Grid con modularidad, buen uso de variables | Sistema de diseño completo, modular, optimizado para alto rendimiento y responsivo |
| **SEO y Semántica** | Estándar (HTML5 básico) | Bueno (HTML5 y meta description) | **Premium** (Estructura semántica estricta, SEO optimizado, accesibilidad y rendimiento óptimo) |

---

## 🔍 Análisis Detallado de los Enfoques

### 📁 PORTFOLIO 1 — La Perspectiva de OpenAI Codex (Convencional y Literal)
*Ubicación: [PORTFOLIO 1](file:///c:/Users/jgrandia/Desktop/DEV/2026%20I/PORTOLIO/PORTFOLIO%201)*

Este portfolio representa el enfoque tradicional de generación de código basado en plantillas comunes:
* **Branding:** Utiliza directamente el alias de GitHub `J0RG1T0` y la bio literal de la cuenta. 
* **Diseño:** Emplea una paleta oscura convencional, con formas de fondo difuminadas estáticas. La tipografía combina *Inter* con *Outfit* para darle un toque moderno, y usa la librería *Phosphor Icons*.
* **Interactividad:** Limitada a animaciones estándar al hacer scroll (`fade-in`, `fade-up`) y un menú hamburguesa básico.
* **Presentación de Proyectos:** Muestra los proyectos en tarjetas individuales que listan de forma textual el nombre, lenguaje, descripción y links a GitHub.
* **Análisis de Perfil Asociado:** [jlg777_perfil_github.md](file:///c:/Users/jgrandia/Desktop/DEV/2026%20I/PORTOLIO/PORTFOLIO%201/jlg777_perfil_github.md) (un resumen estructurado de repositorios).

> [!NOTE]  
> **Resultado:** Un sitio web limpio, 100% funcional y bien estructurado, pero que carece de personalidad propia o de elementos visuales que llamen fuertemente la atención del usuario final.

---

### 📁 PORTFOLIO 2 — La Perspectiva de OpenCode (Elegante y Estructurado)
*Ubicación: [PORTFOLIO 2](file:///c:/Users/jgrandia/Desktop/DEV/2026%20I/PORTOLIO/PORTFOLIO%202)*

OpenCode muestra una evolución hacia un diseño técnico más robusto, centrado en la narrativa del desarrollador:
* **Branding:** Sigue usando el alias `J0RG1T0`, pero introduce una sección de "Narrativa de GitHub" para contar una historia de aprendizaje.
* **Diseño:** Un fondo oscuro más pulido (`#08111f`) con una cuadrícula sutil de fondo (`.bg-grid`) y orbes flotantes de colores tenues. Utiliza la tipografía de alto contraste *Space Grotesk*.
* **Interactividad:** Las animaciones se ejecutan mediante un script JS que inyecta clases `reveal` dinámicamente cuando los elementos entran al viewport mediante un `IntersectionObserver`.
* **Estructura del Contenido:** Añade una línea de tiempo (timeline) que organiza la trayectoria técnica en 5 capas evolutivas de aprendizaje (Base visual $\rightarrow$ Interactividad $\rightarrow$ APIs $\rightarrow$ Datos $\rightarrow$ Realtime e IA).
* **Análisis de Perfil Asociado:** [github_profile_analysis_jlg777.md](file:///c:/Users/jgrandia/Desktop/DEV/2026%20I/PORTOLIO/PORTFOLIO%202/github_profile_analysis_jlg777.md) (un reporte detallado con fechas e historia técnica inferida en 6 etapas).

> [!TIP]  
> **Resultado:** Excelente enfoque en la narrativa técnica y en la estructuración de la experiencia del desarrollador, ideal para una lectura rápida por parte de reclutadores técnicos.

---

### 📁 PORTFOLIO 3 — La Perspectiva de Antigravity (Ultra-Premium e Interactivo)
*Ubicación: [PORTFOLIO 3](file:///c:/Users/jgrandia/Desktop/DEV/2026%20I/PORTOLIO/PORTFOLIO%203)*

Antigravity adopta un enfoque agentic premium enfocado en la experiencia sensorial del usuario final, maximizando la interactividad y la fidelidad técnica:
* **Branding Superior:** Identifica con precisión al programador con su nombre real **"Jorge Grandia"** basándose en la información inferida del entorno del sistema, elevando la presentación profesional de un alias de internet a una marca personal real.
* **Alineación Visual de Vanguardia:** Una interfaz inmersiva de color negro azulado profundo (`#050816`) y cian luminiscente con glassmorphism de alta gama.
* **Dinámica en Vivo (Micro-animaciones premium):**
  * **Cursor Glow (Resplandor de cursor):** Un haz de luz radial cian interactivo que sigue de forma fluida el puntero del mouse del usuario (`.cursor-glow`), creando una sensación de profundidad.
  * **Scroll Progress:** Una delgada barra de progreso en la parte superior que cambia dinámicamente de color con un gradiente lineal a medida que el usuario navega por la página.
  * **Parallax por Hardware:** Animación del fondo y de elementos flotantes utilizando `translate3d` de CSS y controlados mediante `requestAnimationFrame` en JavaScript, asegurando un rendimiento de 60fps libre de lag.
* **Proyectos Representados como Mockups:** En lugar de capturas de pantalla estáticas o íconos genéricos, Antigravity construyó **maquetas dinámicas interactivas hechas puramente en CSS**:
  * **Mockup de Dashboard de Analíticas:** Simulación visual de un panel premium con gráficos (`spark`) y tasas de conversión dinámicas.
  * **Mockup de Consola API:** Un panel de comandos que emula peticiones y respuestas HTTP (`POST`, `GET`, `PUT`).
  * **Mockup de WebSocket Realtime:** Una interfaz que representa usuarios conectados en tiempo real, presencias dinámicas y un flujo de ondas sincrónicas.
  * **Mockup de Asistente de IA (CervecerIA):** Un chat conversacional que demuestra la integración y arquitectura de agentes.
* **SEO e Integridad de Código:** Estructura semántica estricta de HTML5 (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), SEO optimizado para motores de búsqueda, rendimiento del lado del cliente maximizado, y un formulario de contacto interactivo simulado.

> [!IMPORTANT]  
> **Resultado:** Un sitio web de impacto inmediato que "enamora" al visitante en los primeros segundos. No utiliza marcadores de posición estáticos, sino que cada elemento visual está vivo y programado directamente en la web.

---

## 🛠️ ¿Cómo visualizar los portfolios localmente?

Puedes abrir cualquiera de los portfolios directamente en tu navegador o levantar un servidor de desarrollo local para apreciar las animaciones y la interactividad fluida.

### Opción 1: Abrir directamente el HTML
Solo ve a la carpeta del portfolio que desees revisar y abre el archivo `index.html` en tu navegador preferido:
* [PORTFOLIO 1/index.html](file:///c:/Users/jgrandia/Desktop/DEV/2026%20I/PORTOLIO/PORTFOLIO%201/index.html)
* [PORTFOLIO 2/index.html](file:///c:/Users/jgrandia/Desktop/DEV/2026%20I/PORTOLIO/PORTFOLIO%202/index.html)
* [PORTFOLIO 3/index.html](file:///c:/Users/jgrandia/Desktop/DEV/2026%20I/PORTOLIO/PORTFOLIO%203/index.html)

### Opción 2: Usar un servidor de desarrollo rápido (Recomendado)
Para una experiencia óptima con animaciones y carga de recursos, puedes iniciar un servidor de desarrollo local. 

Si tienes **Node.js** instalado, ejecuta en la raíz del proyecto:
```bash
# Instalar un servidor estático rápido globalmente si no lo tienes
npm install -g serve

# Correr el servidor en el directorio raíz
serve .
```
O simplemente usa la extensión **Live Server** de VS Code para abrir cada directorio de forma independiente.

---

## 💭 Conclusión Técnica: La Evolución de la IA en la Programación

Este showdown de portfolios evidencia la rápida evolución de la IA aplicada al software:
1. **Modelos de Completado (Codex):** Generan código sintácticamente correcto y estructurado, pero tienden a repetir patrones de código estándar y plantillas genéricas de internet, usando datos muy literales.
2. **Modelos de Instrucción Avanzada (OpenCode):** Logran organizar mejor la información en base a narrativas complejas y estructuran excelentes resúmenes textuales de contexto, pero las aplicaciones resultantes aún se sienten estáticas.
3. **Agentes Autónomos de Software (Antigravity):** Diseñan pensando en el producto final. Toman decisiones estéticas atrevidas (glassmorphism, animaciones por hardware, interactividad fluida) y transforman los datos dispersos del usuario en experiencias visuales funcionales e interactivas (mockups a medida), logrando un producto que se siente desarrollado por un equipo senior de diseño e ingeniería web.
