# VeciRed — Sistema para Reportar Problemas en una Colonia

> **Actividad 3. Creación de un prototipo de plataforma para mejorar la convivencia social**
>
> **Idea central:** ¿Cómo puede un sistema informático contribuir a mejorar las relaciones sociales?
>
> **Sustento teórico (Bloque 3):** Integra *Sociedad y grupos sociales* (Semana 15), *Instituciones sociales* (Semana 16) y *Roles sociales* (Semana 17), con proyección al cuidado del entorno comunitario (Semana 18).

**VeciRed** es una propuesta de plataforma digital vecinal diseñada para canalizar, organizar y dar seguimiento transparente a los problemas cotidianos de una colonia (luminarias fundidas, baches, fugas de agua, acumulación de basura, áreas verdes descuidadas y conflictos de convivencia), transformando la queja informal en colaboración comunitaria ordenada.

---

## Tabla de Contenido

1. [Descripción del problema social](#1-descripción-del-problema-social)
2. [Identificación de los grupos de usuarios](#2-identificación-de-los-grupos-de-usuarios)
3. [Definición de normas de uso](#3-definición-de-normas-de-uso)
4. [Asignación de roles y permisos](#4-asignación-de-roles-y-permisos)
5. [Boceto de la plataforma (Canva + Prototipo Visual Interactivo)](#5-boceto-de-la-plataforma)
6. [Explicación de cómo la propuesta contribuye a mejorar la convivencia](#6-cómo-contribuye-a-mejorar-la-convivencia-social)
7. [Estructura del repositorio y cómo visualizar el prototipo](#7-estructura-del-repositorio)

---

## 1. Descripción del problema social

En muchas colonias y comunidades urbanas, los problemas que afectan el entorno común —como alumbrado público deficiente, fugas de agua, baches, acumulación de desechos, parques en mal estado o conflictos por ruido y estacionamiento— suelen comunicarse de forma desordenada mediante grupos informales de mensajería instantánea, redes sociales o comentarios aislados.

Desde la sociología, esta dinámica refleja una agrupación dispersa carente de estructura formal, normas claras y asignación de responsabilidades, lo que genera tres problemáticas sociales concretas:
- **Pérdida y duplicidad de información:** Los avisos importantes se pierden entre conversaciones cotidianas, sin ubicación precisa, categoría ni historial.
- **Conflictos interpersonales y desgaste vecinal:** Las quejas sin mediación suelen escalar en discusiones personales, acusaciones directas o rumores que debilitan la cohesión entre vecinos.
- **Desconfianza hacia el comité vecinal y las autoridades:** Al no existir visibilidad sobre qué reportes ya fueron recibidos, cuáles están en trámite y cuáles fueron resueltos, la comunidad percibe indiferencia o falta de transparencia.

---

## 2. Identificación de los grupos de usuarios

*(Tema integrado: Sociedad y grupos sociales — Semana 15: identificación de usuarios y necesidades)*

En **VeciRed**, los habitantes pasan de interactuar como una simple aglomeración de mensajes aislados a conformar una **comunidad virtual** y un **grupo secundario y formal**, organizado en torno a objetivos comunes, cooperación y normas compartidas:

| Grupo de usuarios | Quiénes lo integran | Necesidades principales |
| :--- | :--- | :--- |
| **Vecinos y residentes** | Familias, jóvenes, adultos mayores y personas arrendatarias que habitan en la colonia. | Contar con un medio sencillo, accesible y seguro para reportar fallas sin exponerse a confrontaciones directas y consultar el avance real de las soluciones. |
| **Comité vecinal / Mesa directiva (o ADESCO)** | Representantes comunitarios elegidos por la colonia para coordinar mejoras. | Centralizar incidencias, evitar reportes repetidos, establecer prioridades objetivas y mantener un ambiente de respeto en la comunicación vecinal. |
| **Autoridades municipales y cuadrillas** | Personal técnico de la alcaldía o servicios públicos (alumbrado, agua potable, obras, limpieza y áreas verdes). | Recibir reportes validados con dirección o punto exacto, fotografía, categoría y nivel de urgencia para optimizar rutas de atención y evidenciar su trabajo. |
| **Comercios locales y planteles escolares** | Tiendas, negocios de barrio, escuelas y centros comunitarios dentro de la colonia. | Alertar sobre afectaciones en zonas de alta afluencia peatonal o escolar y coordinarse con la comunidad en jornadas de mejora y cuidado del entorno. |

---

## 3. Definición de normas de uso

*(Tema integrado: Instituciones sociales — Semana 16: establecimiento de normas y mecanismos de organización)*

Para que la plataforma funcione adecuadamente, es clave distinguir entre:
- **Institución social:** El **Reglamento de Convivencia VeciRed**, es decir, el conjunto estable de **normas formales** (reglas explícitas de uso y sanciones) y **normas informales** (respeto mutuo, colaboración y cortesía digital) que regulan la conducta colectiva y cumplen funciones de **regulación social, integración social y resolución de conflictos**.
- **Organización social:** Las agrupaciones concretas encargadas de operar y hacer cumplir estas reglas (el **Comité vecinal / Mesa directiva** y las **cuadrillas o enlace municipal**).

Todo usuario debe aceptar las **7 normas del Reglamento de Convivencia VeciRed**:

1. **Respeto y lenguaje constructivo:** Quedan prohibidos los insultos, las descalificaciones personales, las amenazas, el acoso o cualquier expresión discriminatoria. Se reportan **situaciones y hechos**, no se ataca a personas.
2. **Protección de la privacidad y datos personales:** No se permite publicar teléfonos privados, nombres sin autorización, placas vehiculares en denuncias no verificadas ni fotografías donde aparezcan rostros de menores de edad o interiores de domicilios particulares.
3. **Veracidad y evidencia mínima:** Cada reporte debe incluir una descripción objetiva, ubicación aproximada (calle y referencias dentro de la colonia), categoría correcta y, preferentemente, una fotografía real y reciente.
4. **No duplicidad y voto solidario (control social informal):** Antes de crear un reporte nuevo, el usuario debe verificar si el problema ya fue publicado en el mapa/lista para sumarse con el botón **"También me afecta"** en lugar de saturar la plataforma.
5. **Uso estrictamente comunitario:** Se prohíbe el spam, la publicidad comercial no autorizada, la venta de productos y la propaganda político-partidista.
6. **Sanciones graduales y derecho de réplica (control social formal):**
   - *Falta leve:* Advertencia educativa del moderador y solicitud de edición.
   - *Reincidencia:* Ocultamiento de publicación y suspensión temporal (7 días).
   - *Falta grave (acoso, amenazas o difusión de datos sensibles):* Suspensión definitiva revisable por el Administrador.
7. **Cierre verificable:** Ningún reporte puede marcarse como **Resuelto** sin una nota técnica y/o fotografía de evidencia publicada por el Supervisor.

---

## 4. Asignación de roles y permisos

*(Tema integrado: Roles sociales — Semana 17: asignación de responsabilidades y permisos de los usuarios)*

En la plataforma se diferencia el **estatus social** (la posición que ocupa la persona en la colonia: residente, representante vecinal, enlace técnico o directivo) del **rol social** (el conjunto de comportamientos, derechos, deberes y expectativas asociados a esa posición). Estos roles son **adquiridos y formales**, combinan funciones **expresivas** (cuidar la cohesión y el respeto) e **instrumentales** (organizar tareas y resolver fallas), e integran roles propios de la **era digital**:

| Rol y equivalente digital | Quién lo ejerce (Estatus) | Responsabilidades principales | Permisos en el sistema y prototipo | Restricciones |
| :--- | :--- | :--- | :--- | :--- |
| **Usuario** *(Ciudadano digital)* | Vecinos, residentes, comercios y escuelas de la colonia. | Ejercer derechos y deberes de convivencia digital: detectar fallas reales, redactar reportes objetivos y confirmar incidencias. | Crear reportes con evidencia, usar **"También me afecta"**, filtrar mapa/tablero y consultar historial y bitácora. | No puede editar o borrar reportes de terceros, cambiar estados oficiales ni suspender usuarios. |
| **Moderador** *(Moderador de comunidades virtuales)* | Integrantes del Comité de Convivencia Vecinal. | Regular la participación y convivencia digital, prevenir conflictos verbales y evitar duplicidad de información. | Validar normas (`En revisión`), ocultar reportes infractores o duplicados, emitir avisos preventivos en bitácora y restaurar publicaciones. | No marca soluciones técnicas como resueltas ni altera la gobernanza general del sistema. |
| **Supervisor** *(Rol instrumental operativo)* | Enlace municipal / alcaldía o jefe de cuadrilla. | Evaluar viabilidad técnica, programar atención en campo y documentar el cierre verificable de cada solución. | Cambiar estado oficial (`En proceso` → `Resuelto`) con nota técnica y evidencia de cierre; consultar apoyos vecinales. | No modera debates vecinales, no oculta denuncias ciudadanas ni administra cuentas. |
| **Administrador** *(Gobernanza y auditoría)* | Mesa Directiva y soporte técnico del sistema. | Garantizar la operación, transparencia, seguridad, rendición de cuentas y revisión de apelaciones. | Supervisar bitácora auditable, validar o restaurar reportes en respaldo, registrar resolución de apelaciones y gestionar configuración. | Sus acciones quedan registradas de forma visible en la bitácora para mantener legitimidad social. |

---

## 5. Boceto de la plataforma

*(Producto 5: Boceto visual en Canva + prototipo navegable de respaldo en el repositorio)*

- **Diseño editable en Canva:** [Abrir boceto de VeciRed en Canva](https://canva.link/vlfeyxd21odlgez)
- **Archivos exportados en el repositorio:**
  - Presentación PDF: [`docs/VeciRed-Boceto-Canva.pdf`](docs/VeciRed-Boceto-Canva.pdf)
  - Presentación PowerPoint: [`docs/VeciRed-Boceto-Canva.pptx`](docs/VeciRed-Boceto-Canva.pptx)
- **Prototipo visual interactivo (HTML/CSS/JS):** Abre [`prototype/index.html`](prototype/index.html) en cualquier navegador (o publícalo con **GitHub Pages**) para explorar de forma visual e interactiva las pantallas del boceto:
  1. **Inicio / Tablero de la Colonia:** Mapa esquemático interactivo, métricas de transparencia y lista de reportes filtrables por categoría y estado.
  2. **Crear Nuevo Reporte:** Formulario guiado paso a paso con selección de categoría, ubicación en la colonia, nivel de urgencia y aceptación explícita de las normas de uso.
  3. **Normas de Convivencia:** Reglamento claro visible antes y durante el uso de la plataforma.
  4. **Simulador de Roles (Usuario / Moderador / Supervisor / Administrador):** Selector superior que cambia las acciones disponibles en pantalla para demostrar los permisos reales de cada rol social.

---

## 6. Cómo contribuye a mejorar la convivencia social

La plataforma **VeciRed** responde a la pregunta central *"¿Cómo puede un sistema informático contribuir a mejorar las relaciones sociales?"* al transformar la comunicación vecinal en tres dimensiones clave:

1. **Del conflicto interpersonal a la colaboración estructurada (Semana 15):** Al sustituir reclamos impulsivos en chats informales por una **comunidad virtual** organizada como **grupo formal y secundario** con formularios objetivos centrados en el problema, se reducen los malentendidos, los ataques personales y la polarización entre vecinos.
2. **Institucionalización de reglas justas y roles equilibrados (Semanas 16 y 17):** La creación de un reglamento explícito (*institución social*) junto con la separación entre *Usuario* (ciudadano digital), *Moderador* (moderador de comunidad virtual), *Supervisor* y *Administrador* evita que una sola persona concentre poder arbitrario, fortalece la **integración social** y permite la **resolución pacífica de conflictos**.
3. **Transparencia, legitimidad y cuidado del entorno (Semanas 16 y 18):** Cuando los habitantes ven que su reporte es tomado en cuenta, recibe prioridad por respaldo comunitario y cierra con evidencia real, crece la legitimidad del comité y de las autoridades, además de impulsar la corresponsabilidad en la **gestión de desechos** y el cuidado de parques y áreas verdes de la colonia.

---

## 7. Estructura del repositorio

```text
sistema-reporte-colonia/
├── README.md                          # Documento principal con los 6 productos de la actividad
├── LICENSE                            # Licencia MIT
├── .gitignore                         # Exclusiones básicas de Git
├── docs/                              # Documentación ampliada y respaldo del boceto
│   ├── 01-problema-y-usuarios.md      # Análisis del problema y grupos sociales
│   ├── 02-normas-y-roles.md           # Reglamento de uso y matriz detallada de roles
│   ├── 03-impacto-convivencia.md      # Sustento social y relación con los temas de clase
│   ├── VeciRed-Boceto-Canva.pdf       # Exportación PDF de la presentación en Canva
│   └── VeciRed-Boceto-Canva.pptx      # Exportación PowerPoint del boceto en Canva
└── prototype/                         # Boceto visual interactivo (listo para GitHub Pages)
    ├── index.html                     # Interfaz principal del prototipo VeciRed
    ├── styles.css                     # Diseño cívico moderno y responsivo
    └── app.js                         # Simulación visual de reportes, filtros y cambio de roles
```

### Cómo probar el prototipo visual localmente

1. Clona o descarga este repositorio.
2. Abre el archivo `prototype/index.html` haciendo doble clic en tu navegador web favorito (Chrome, Edge, Firefox).
3. Cambia el **Rol activo** en la barra superior (`Usuario`, `Moderador`, `Supervisor`, `Administrador`) para observar cómo cambian los permisos y botones en el boceto.
