---
version: alpha
name: Organizador LAB10
description: App de tareas minimalista para Android — limpia, directa y sin ruido visual.
colors:
  background: "#F9FAFB"
  surface: "#FFFFFF"
  text-primary: "#111827"
  text-secondary: "#6B7280"
  text-disabled: "#D1D5DB"
  border: "#E5E7EB"
  priority-urgent: "#EF4444"
  priority-urgent-bg: "#FEF2F2"
  priority-normal: "#F59E0B"
  priority-normal-bg: "#FFFBEB"
  priority-later: "#3B82F6"
  priority-later-bg: "#EFF6FF"
  priority-memo: "#9CA3AF"
  priority-memo-bg: "#F9FAFB"
  completed-text: "#9CA3AF"
  completed-bg: "#F3F4F6"
  danger: "#EF4444"
  danger-bg: "#FEF2F2"
typography:
  screen-title:
    fontFamily: System (default Expo)
    fontSize: 24
    fontWeight: "700"
    color: "{colors.text-primary}"
  task-name:
    fontFamily: System
    fontSize: 16
    fontWeight: "500"
    color: "{colors.text-primary}"
  task-description:
    fontFamily: System
    fontSize: 14
    fontWeight: "400"
    color: "{colors.text-secondary}"
  section-label:
    fontFamily: System
    fontSize: 12
    fontWeight: "600"
    letterSpacing: 0.5
    color: "{colors.text-secondary}"
  priority-label:
    fontFamily: System
    fontSize: 12
    fontWeight: "500"
rounded:
  sm: 8
  md: 12
  lg: 16
  full: 9999
spacing:
  xs: 4
  sm: 8
  md: 16
  lg: 24
  xl: 32
components:
  fab:
    backgroundColor: "{colors.text-primary}"
    textColor: "{colors.surface}"
    size: 56
    rounded: "{rounded.full}"
    elevation: 4
  task-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    borderColor: "{colors.border}"
    borderWidth: 1
  task-card-completed:
    backgroundColor: "{colors.completed-bg}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    opacity: 0.7
  priority-badge:
    rounded: "{rounded.sm}"
    padding: "2px 8px"
    typography: "{typography.priority-label}"
  checkbox:
    size: 22
    rounded: "{rounded.full}"
    borderColor: "{colors.border}"
    checkedBackgroundColor: "{colors.text-primary}"
  swipe-delete-action:
    backgroundColor: "{colors.danger}"
    width: 72
    rounded: "{rounded.md}"
  section-separator:
    borderTopWidth: 1
    borderTopColor: "{colors.border}"
    marginVertical: "{spacing.lg}"
  empty-state:
    textColor: "{colors.text-secondary}"
    typography: "{typography.task-description}"
  form-input:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    borderWidth: 1
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  form-priority-option:
    backgroundColor: "{colors.surface}"
    selectedBorderColor: "{colors.text-primary}"
    borderWidth: 2
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
---

## Overview
Organizador LAB10 debe sentirse como una hoja en blanco con intención: cada elemento
está ahí porque cumple una función, y nada más. La paleta es casi monocromática con
los únicos toques de color reservados exclusivamente para los indicadores de prioridad.
La interfaz comunica calma y control; abrir la app debe bajar la ansiedad, no sumarla.

## Colors
La paleta es intencionalmente restringida. El fondo general (#F9FAFB) y las tarjetas
(#FFFFFF) crean profundidad sin sombras agresivas. El negro (#111827) es el único
color "activo" (FAB, checkboxes marcados, texto de títulos); todo lo demás es neutro.

Los **únicos** cuatro colores de acento son para prioridades:
- **Urgente** — rojo (#EF4444) sobre fondo rojo muy suave (#FEF2F2).
- **Normal** — ámbar (#F59E0B) sobre fondo ámbar muy suave (#FFFBEB).
- **Puede esperar** — azul (#3B82F6) sobre fondo azul muy suave (#EFF6FF).
- **Solo para que no se me olvide** — gris (#9CA3AF) sobre fondo casi blanco (#F9FAFB).

Cuando una tarea está completada, sus colores de prioridad desaparecen: el badge y el
texto pasan a grises (#9CA3AF / #D1D5DB) y la opacidad de la tarjeta baja a 0.7.

## Typography
Usar la fuente del sistema (React Native default). No importar fuentes externas en el MVP.
- **Título de pantalla:** 24px · bold · #111827
- **Nombre de tarea:** 16px · medium (500) · #111827 (tachado y #9CA3AF si completada)
- **Descripción de tarea:** 14px · regular · #6B7280
- **Etiqueta de sección:** 12px · semibold (600) · #6B7280 · todo en mayúsculas
- **Badge de prioridad:** 12px · medium (500)

No hay itálicas ni subrayados. El único tratamiento tipográfico especial es el
**tachado** en el nombre de la tarea completada.

## Layout
- Padding horizontal de pantalla: 16px en ambos lados.
- Las tarjetas de tarea van en lista vertical con 8px de separación entre ellas.
- El FAB (botón de creación) flota en la esquina inferior derecha: 24px del borde
  inferior y 24px del borde derecho.
- La sección "Terminadas" está separada de las pendientes por una línea divisora fina
  (#E5E7EB) con la etiqueta "TERMINADAS" en texto pequeño mayúscula (#6B7280).
- El formulario de creación se presenta como un bottom sheet modal.

## Elevation & Depth
- Tarjetas: borde 1px #E5E7EB en lugar de sombra. Sin elevación visible.
- FAB: sombra suave (elevation 4 en Android) para destacar sobre el contenido.
- Bottom sheet del formulario: sombra moderada para indicar que flota sobre la lista.
- Nunca usar sombras en los badges de prioridad ni en los checkboxes.

## Shapes
- Tarjetas de tarea: border-radius 12px.
- Badges de prioridad: border-radius 8px.
- FAB: circular (border-radius 9999).
- Campos del formulario: border-radius 8px.
- Área roja de swipe-to-delete: border-radius 12px (igual que la tarjeta).

## Components
**FAB (Floating Action Button):**
- Negro (#111827) con ícono "+" blanco.
- 56×56px, circular, elevación suave.
- Siempre visible; no desaparece al hacer scroll.

**Tarjeta de tarea (TaskCard):**
- Fondo blanco, borde 1px gris claro, border-radius 12px.
- Contenido: [Checkbox | Nombre + Descripción | Badge de prioridad].
- El badge de prioridad se alinea a la derecha o debajo del nombre.
- Estado completada: fondo #F3F4F6, opacidad 0.7, nombre tachado, badge gris.

**Badge de prioridad (PriorityBadge):**
- Texto corto de la prioridad sobre fondo de color suave (ver tokens de colores).
- Sin borde adicional; solo fondo de color.

**Checkbox:**
- Círculo 22px con borde gris cuando está vacío.
- Cuando está marcado: relleno negro (#111827) con checkmark blanco.
- Sin animaciones complejas en el MVP; transición simple.

**Swipe-to-delete:**
- Deslizar de derecha a izquierda revela un área roja (#EF4444) de 72px de ancho.
- Ícono de bote de basura blanco centrado en el área.
- Al tocar, abre alerta nativa del sistema (Alert de React Native).

**Formulario (bottom sheet):**
- Tres campos: Nombre (text input), Descripción (multiline text input), Prioridad
  (grupo de opciones, una sola selección).
- Las opciones de prioridad son tarjetas pequeñas con el color del badge; la
  seleccionada tiene un borde negro grueso (2px).
- Botón "Guardar" principal negro al fondo del sheet.
- Botón "Cancelar" en texto simple arriba o como gesto de cerrar (swipe down).

**Estado vacío:**
- Texto centrado en gris (#6B7280): "Nada por hacer. ¡Creá tu primera tarea!"
- Sin ilustraciones en el MVP.

## Do's and Don'ts
**HACER:**
- Usar el color de prioridad SOLO en el badge y el indicador lateral (si se agrega).
- Mantener las tarjetas completamente planas (sin sombra); solo el borde las delimita.
- El único elemento con elevación real es el FAB.
- Consistencia absoluta: si una tarjeta tiene 12px de border-radius, todas la tienen.
- El tachado en el nombre de la tarea completada es el único efecto tipográfico.

**NUNCA HACER:**
- No usar gradientes en ningún lugar de la interfaz.
- No usar más de un color de acento por vista (excepto los badges de prioridad, que
  son el sistema de color por definición).
- No agregar íconos decorativos, ilustraciones ni emojis.
- No usar sombras en las tarjetas de tarea; solo el borde las separa del fondo.
- No mezclar `StyleSheet` de React Native con clases de NativeWind en el mismo
  componente; elegir uno y mantenerlo.
- No usar colores de prioridad para otros elementos UI (botones, headers, etc.).
- No mostrar más de dos líneas de descripción en la tarjeta de tarea; truncar con "…".
- No agregar animaciones elaboradas en el MVP; mantener transiciones simples y rápidas.
- No saturar el formulario con campos opcionales; los tres campos definidos son todo.
