# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Participantes de un curso sobre el uso de la inteligencia artificial para automatizar procesos en empresas. Son profesionales de áreas corporativas, en general no técnicos. Usan la app para hacer consultas reales de su trabajo a tres asesores especializados con IA.

## Product Purpose

Avatares IA reúne en un solo lugar a tres asesores conversacionales, cada uno con su rol, su contexto (system prompt) y su historial aparte. Funciona sobre Gemini (Google AI Studio). Hay éxito cuando los participantes resuelven consultas reales de su trabajo y reciben respuestas útiles y accionables, de forma recurrente. Ser solo una demo del concepto no basta.

## Positioning

En lugar de un chat genérico, ofrece un pequeño elenco fijo de especialistas. Cada uno tiene su propia voz y reglas, y guarda una memoria aparte por conversación. Además, todo corre en el navegador con la clave del propio usuario: no hay servidor, cuenta ni intermediario.

## Operating Context

- La persona genera su propia API Key en aistudio.google.com/app/apikey y la pega en un modal al entrar. La clave se valida cargando la lista de modelos. Se guarda en sessionStorage, o en localStorage si marca "Recordar".
- Elige un avatar en la barra lateral y conversa. Puede cambiar de avatar mientras otro sigue respondiendo, y cada historial queda aparte.
- Puede elegir el modelo Gemini (por defecto `gemini-3.8-flash`), limpiar una conversación o cambiar la API Key.
- El historial vive solo en memoria: se pierde al recargar la página.

## Capabilities and Constraints

- **Elenco fijo de tres avatares:** Carlos (asesor de tecnología), Diana (especialista en marketing) y Roberto (analista financiero). No se planea agregar más.
- **Solo en español:** la interfaz y las respuestas.
- **Sin servidor:** el sitio es 100 % estático (index.html, styles.css, app.js, sin build). Cada usuario trae su API Key y esta nunca sale de su navegador, salvo hacia la API de Google.
- Las respuestas del modelo se muestran con un markdown mínimo: bloques de código, código en línea, negrita y cursiva.
- Los avatares son ilustraciones SVG generadas en el código. Cada uno tiene un color propio.
- Comportamiento actual, no confirmado como requisito: el prompt de Roberto aclara que sus respuestas son orientativas.
- Sin decidir: si el historial debe sobrevivir a una recarga.

## Brand Commitments

- Nombre: "Avatares IA".
- Los nombres y roles de los avatares (Carlos, Diana, Roberto) son fijos.

## Evidence on Hand

- No hay testimonios, métricas de uso ni casos reales. Ningún trabajo futuro debe inventarlos.

## Product Principles

1. **Respuestas que sirvan para trabajar.** Cada avatar debe aportar valor concreto a consultas reales del día a día corporativo, no solo lucir bien en una demo.
2. **Tres expertos distintos y claros.** La identidad, el rol y la memoria de cada avatar deben ser fáciles de reconocer, y nunca deben mezclarse.
3. **La clave es del usuario.** Nada de backend. Cualquier cambio mantiene la API Key en el navegador y explica con claridad dónde se guarda.
4. **Accesible para personas no técnicas.** Configurar la clave y empezar a conversar no debe exigir conocimientos técnicos.
