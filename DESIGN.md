---
name: Avatares IA
description: Tres asesores con IA (Carlos, Diana y Roberto) en una sala de chat cercana y en español.
colors:
  azul-carlos: "#2f62e8"
  azul-carlos-hondo: "#2552c9"
  rosa-diana: "#d94f8a"
  verde-roberto: "#1f8a6c"
  tinta-pizarra: "#1d2330"
  gris-murmullo: "#646c7e"
  linea-suave: "#e2e5ea"
  borde-control: "#8a91a0"
  niebla-de-oficina: "#f4f5f7"
  papel-blanco: "#ffffff"
  error-fondo: "#fdecec"
  error-texto: "#a12121"
  codigo-claro: "#e8eaf0"
  velo: "rgba(20, 24, 35, .55)"
  codigo-en-linea: "rgba(29, 35, 48, .07)"
typography:
  headline:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
  title:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
rounded:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  full: "50%"
spacing:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "20px"
  xl: "28px"
components:
  button-primary:
    backgroundColor: "{colors.azul-carlos}"
    textColor: "{colors.papel-blanco}"
    rounded: "{rounded.sm}"
    padding: "9px 18px"
  button-primary-hover:
    backgroundColor: "{colors.azul-carlos-hondo}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.tinta-pizarra}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
  button-ghost-hover:
    backgroundColor: "{colors.niebla-de-oficina}"
  input-field:
    backgroundColor: "{colors.papel-blanco}"
    textColor: "{colors.tinta-pizarra}"
    rounded: "{rounded.sm}"
    padding: "8px 10px"
  bubble-user:
    backgroundColor: "{colors.azul-carlos}"
    textColor: "{colors.papel-blanco}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  bubble-model:
    backgroundColor: "{colors.papel-blanco}"
    textColor: "{colors.tinta-pizarra}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  avatar-item:
    backgroundColor: "transparent"
    textColor: "{colors.tinta-pizarra}"
    rounded: "{rounded.md}"
    padding: "10px"
  avatar-item-active:
    backgroundColor: "{colors.niebla-de-oficina}"
  modal-card:
    backgroundColor: "{colors.papel-blanco}"
    rounded: "{rounded.lg}"
    padding: "28px"
    width: "440px"
---

# Design System: Avatares IA

## Overview

**Creative North Star: "La Sala de Chat Amable"**

Avatares IA debe sentirse como una app de mensajería que cualquiera ya sabe usar, pero con tres especialistas al otro lado. La estructura es la de siempre: lista de contactos a la izquierda, conversación a la derecha y el campo de escritura abajo. Nadie debería tener que aprender la interfaz antes de hacer su primera pregunta. La cercanía viene de las superficies blancas y suaves, de las esquinas redondeadas y de los tres retratos ilustrados. No viene del adorno.

La densidad es media y tranquila. Hay un solo fondo gris muy claro, paneles blancos separados por líneas finas y nada de sombras, salvo en el modal de la API Key. El color tiene dos trabajos: el azul marca la acción principal y la voz del usuario, y el color de cada avatar dice con quién estás hablando. La interfaz no debe parecer un juguete infantil, porque es una herramienta de trabajo para profesionales. Tampoco debe parecer una consola de desarrollador, porque quienes la usan no son técnicos.

**Key Characteristics:**
- La estructura de mensajería conocida (barra lateral, conversación, composer) es invariante.
- Superficies planas y claras. La profundidad se logra con tonos y líneas finas, no con sombras.
- El color de cada avatar sirve para identificarlo, no para decorar.
- Formas redondeadas y amables en todos los elementos.
- Tipografía del sistema operativo: familiar y sin pretensiones.

## Colors

La paleta es neutra y fría, como papel de oficina. Sobre ella aparecen tres colores de personaje y un azul que funciona como acento de la app.

### Primary
- **Azul Carlos** (`azul-carlos`): el acento fijo de la app. Se oscureció para que el texto blanco encima y los enlaces sobre blanco pasen el contraste AA (5.2:1). Al pasar el mouse sobre el botón principal toma el **Azul Carlos Hondo** (`azul-carlos-hondo`). Se usa en el botón Enviar, en la burbuja del usuario, en los enlaces y en el botón "Cambiar API Key". También es el color de Carlos, pero en esos usos funciona como color de la app y **no cambia** cuando se selecciona otro avatar.

### Secondary
- **Rosa Diana** (`rosa-diana`): el color de Diana. Aparece en el fondo de su retrato, en el borde de su fila cuando está seleccionada y en el filete izquierdo de sus respuestas.
- **Verde Roberto** (`verde-roberto`): el color de Roberto. Se usa igual que el de Diana.

Los tres colores de avatar se aplican con la variable CSS `--color`, que [app.js](app.js) asigna en `:root` y en cada retrato al seleccionar el avatar. Carlos no tiene un valor propio en app.js: usa `var(--accent)`, así el azul se define en un solo lugar.

### Neutral
- **Tinta Pizarra** (`tinta-pizarra`): el texto principal. También es el fondo de los bloques de código y el color de los ojos y la boca en los retratos.
- **Gris Murmullo** (`gris-murmullo`): el texto secundario (roles, etiquetas, placeholders, estado vacío) y los puntos del indicador "escribiendo". Pasa 4.5:1 tanto sobre blanco como sobre Niebla de Oficina.
- **Línea Suave** (`linea-suave`): los divisores entre paneles y el borde de las burbujas del modelo.
- **Borde de Control** (`borde-control`): el borde de campos, select y botones fantasma. Pasa 3:1 sobre blanco para que se vea dónde se escribe.
- **Niebla de Oficina** (`niebla-de-oficina`): el fondo de la app y el estado hover/activo de las filas y de los botones fantasma.
- **Papel Blanco** (`papel-blanco`): los paneles (barra lateral, cabecera, composer, modal), los campos y la burbuja del modelo.
- **Error** (`error-fondo` / `error-texto`): los mensajes de error en el chat y en el modal, y el borde del campo de API Key cuando es inválido.
- **Velo** (`velo`): el fondo translúcido detrás del modal.
- **Código en línea** (`codigo-en-linea`): el fondo del código en línea dentro de las respuestas.

### Named Rules
**The Avatar Identity Rule.** El color de un avatar solo aparece donde identifica a ese avatar: su retrato, su borde de selección y el filete de sus respuestas. Nunca se usa en botones, fondos ni acciones generales.

**The One Accent Rule.** El Azul Carlos es el único color de acción. La burbuja del usuario y Enviar siempre van en azul, sin importar qué avatar esté activo.

## Typography

**Body Font:** system-ui (con -apple-system, Segoe UI, Roboto, sans-serif)

**Character:** Hay una sola familia, la del sistema operativo. Así la app se siente propia del equipo de cada persona, como cualquier chat que ya usa. La jerarquía se marca con peso y tamaño, no con fuentes distintas.

### Hierarchy
- **Headline** (700, 1.2rem): el título del modal de la API Key.
- **Title** (700, 1.05rem): el nombre del avatar en la cabecera del chat y la marca "Avatares IA" en la barra lateral.
- **Body** (400, 1rem, line-height 1.5): las burbujas de mensajes. Una burbuja ocupa como máximo el 75 % del ancho del chat.
- **Label** (400, 0.85rem): el rol del avatar, las etiquetas de los ajustes, los textos de ayuda del modal, la casilla "Recordar" y los errores. Es un único tamaño (`--label`). Va en Gris Murmullo, salvo los errores.
- **Code** (monoespaciada del navegador, 0.9em): el código en línea y los bloques de código dentro de las respuestas.

### Named Rules
**The Familiar Voice Rule.** No se agregan fuentes web decorativas. Lo que hace cercana a la app es la familiaridad, no una tipografía de marca.

## Layout

Es una cuadrícula de dos columnas a pantalla completa: barra lateral fija de 240 px y chat flexible (`100vh`). El chat es una columna con cabecera, mensajes desplazables y composer anclado abajo. Los mensajes del usuario van alineados a la derecha, los del modelo a la izquierda, y los errores centrados.

El espaciado es compacto: 6 a 14 px entre elementos y 20 px de margen en paneles y mensajes. El modal tiene 28 px de padding.

Las columnas usan `minmax(0, 1fr)` para que nada las ensanche más allá de la pantalla.

**Responsive (≤1000px):** la cuadrícula pasa a una sola columna. La barra lateral queda arriba, con un borde inferior en lugar del lateral, y la lista de avatares se vuelve una fila con scroll horizontal propio (el avatar activo se desplaza a la vista). El chat ocupa el 85dvh.

## Elevation & Depth

El sistema es plano por defecto. Los paneles blancos se separan del fondo Niebla de Oficina con líneas finas en Línea Suave, nunca con sombras. Hay una sola excepción: el modal de la API Key flota sobre un velo oscuro translúcido, con una sombra amplia y difusa.

### Shadow Vocabulary
- **Modal** (`box-shadow: 0 20px 50px rgba(0,0,0,.25)`): solo en la tarjeta del modal, sobre el velo `rgba(20, 24, 35, .55)`.

### Named Rules
**The Flat Room Rule.** Ningún elemento de la sala de chat proyecta sombra. La elevación queda solo para lo que interrumpe el flujo, como el modal.

## Shapes

Todo es redondeado y amable:
- 12 px en burbujas y filas de avatar.
- 8 px en botones, campos y bloques de código.
- 16 px en el modal.
- 4 px en el código en línea.
- Círculo perfecto en los retratos.

Las burbujas tienen una "cola" sutil: la esquina inferior del lado de quien habla baja a 4 px. El modelo además lleva un filete izquierdo de 3 px en el color del avatar.

## Components

### Buttons
Amables y redondeados.
- **Shape:** esquinas suaves (8 px).
- **Primary (Enviar, Validar y continuar):** fondo Azul Carlos y texto blanco, padding 9 px × 18 px.
- **Primary hover:** Azul Carlos Hondo.
- **Ghost (Limpiar conversación):** fondo transparente, borde Borde de Control y texto Tinta Pizarra. En hover toma Niebla de Oficina.
- **Link (Cambiar API Key):** sin fondo ni borde, texto Azul Carlos.
- **Disabled:** opacidad del 50 % y cursor `not-allowed`. Mientras el avatar responde, Enviar muestra "Pensando…".

### Inputs / Fields
- **Style:** fondo blanco, borde de 1 px en Borde de Control, radio de 8 px y padding de 8 × 10 px. Aplica a select, contraseña y textarea.
- **Composer:** el textarea crece solo hasta 160 px. Enter envía y Shift+Enter hace un salto de línea.
- **Focus:** contorno de 2 px en Azul Carlos. En los campos va pegado al borde (offset 0) y el borde también se vuelve azul.
- **Etiqueta:** el composer tiene una etiqueta oculta, "Mensaje para [avatar]", que cambia con el avatar.
- **Error:** texto en Error debajo del campo, con `role="alert"` y ligado al campo con `aria-describedby`. El campo marca `aria-invalid` y su borde pasa a Error.

### Navigation (lista de avatares)
- **Fila:** retrato circular de 44 px sobre el color del avatar, nombre en negrita y rol en Gris Murmullo. Padding de 10 px, radio de 12 px y borde transparente.
- **Hover:** fondo Niebla de Oficina.
- **Activo:** fondo Niebla de Oficina, borde de 1 px en el color del avatar y `aria-current="true"`. Los botones se crean una vez y no se redibujan, así el foco del teclado se conserva.
- **Móvil:** las filas se ordenan en horizontal, con scroll.

### Message Bubbles (signature)
- **Usuario:** Azul Carlos con texto blanco, alineada a la derecha, con la esquina inferior derecha a 4 px.
- **Modelo:** blanca con borde Línea Suave y filete izquierdo de 3 px en el color del avatar, alineada a la izquierda, con la esquina inferior izquierda a 4 px. Muestra markdown mínimo (código, negrita, cursiva).
- **Escribiendo:** tres puntos de 6 px en Gris Murmullo que parpadean en secuencia (ciclo de 1.2 s, desfase de 0.2 s), con el texto oculto "[Avatar] está escribiendo…". Con reducir movimiento, los puntos quedan fijos al 60 % de opacidad; el botón Enviar sigue mostrando "Pensando…".
- **Región viva:** la conversación es un `role="log"`. Las burbujas nuevas se agregan al final; solo se redibuja todo al cambiar de avatar o limpiar, con la región silenciada para no releer el historial.
- **Error:** centrada, con fondo y texto Error, a 0.9rem.
- **Vacío:** texto centrado en Gris Murmullo, de 360 px de ancho máximo, que invita a iniciar la conversación.

### Avatar Portrait (signature)
Es una ilustración SVG plana y simple: cara ovalada, ojos de punto, sonrisa de línea y torso blanco, sobre un círculo del color del avatar. Diana lleva pelo largo, Roberto barba y pelo canoso, Carlos pelo corto. Está dibujada en código, en [app.js](app.js) (`avatarSVG`).

### Modal (API Key)
Tarjeta blanca de 440 px de ancho máximo, con radio de 16 px, padding de 28 px y la sombra del modal, centrada sobre el Velo. Mientras está abierto, el resto de la app queda `inert`: no se alcanza con Tab ni la lee el lector de pantalla. Contiene el título, la ayuda con el enlace a AI Studio, el campo de contraseña, la casilla "Recordar", el error y el botón primario.

## Do's and Don'ts

### Do:
- **Do** conserva la estructura de mensajería conocida (lista de avatares, conversación y composer) en cualquier pantalla nueva.
- **Do** usa el color del avatar solo para identificarlo: retrato, borde activo y filete de 3 px en sus respuestas.
- **Do** mantén el Azul Carlos como único color de acción, también en la burbuja del usuario.
- **Do** separa los paneles con líneas de 1 px en Línea Suave sobre Niebla de Oficina, sin sombras.
- **Do** redondea con la escala existente: 8 px en controles, 12 px en burbujas y filas, 16 px en diálogos.
- **Do** usa las variables de `:root` para todo color; no escribas hex sueltos en el CSS.
- **Do** comprueba el contraste de cualquier color nuevo: 4.5:1 para texto y 3:1 para bordes de controles.

### Don't:
- **Don't** hagas que la interfaz parezca un juguete infantil: nada de colores saturados de fondo, ilustraciones recargadas ni tipografías caricaturescas.
- **Don't** la conviertas en una consola de desarrollador: nada de temas oscuros técnicos, tipografía monoespaciada fuera del código ni jerga en la interfaz.
- **Don't** apliques sombras a paneles, burbujas o filas. La única elevación es la del modal.
- **Don't** agregues fuentes web: la tipografía es la del sistema operativo.
