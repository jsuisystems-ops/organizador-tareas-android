# PRD — Organizador LAB10

> Contexto permanente del proyecto. Prioriza el "por qué" y el "qué"; minimiza
> detalles de implementación. Debe ser estable en el tiempo.

## FUNDAMENTOS

## 1. Problema
El usuario pierde el hilo de sus tareas pendientes porque no tiene un lugar único y
rápido donde registrarlas junto con su nivel de urgencia. Las apps existentes (Todoist,
TickTick, etc.) son demasiado complejas y saturadas para el uso personal cotidiano;
generan fricción y terminan abandonándose. El usuario necesita capturar una tarea en
segundos y entender de un vistazo qué es urgente y qué puede esperar, sin ruido visual.

## 2. Usuario objetivo
- **Quién:** usuario individual (el propio desarrollador del proyecto) que gestiona
  tareas personales y profesionales de forma autónoma.
- **Contexto:** usa el teléfono Android durante el día para anotar lo que no quiere
  olvidar, con distintos niveles de urgencia.
- **Objetivos:** registrar tareas rápido, identificar prioridades de un vistazo, marcar
  lo que ya hizo y limpiar la lista sin fricción.
- **Frustraciones:** apps complejas con demasiadas opciones, notificaciones invasivas,
  interfaces saturadas que distraen en lugar de ayudar.
- **Nivel técnico:** desarrollador; entiende el stack y participará activamente en las
  decisiones de implementación.

## 3. Visión
Una herramienta de productividad personal minimalista que crezca de forma incremental,
integrando persistencia en la nube (Supabase) y posiblemente recordatorios en fases
futuras, sin perder jamás su identidad limpia y sin fricciones.

## 4. Estrategia
MVP de frontend puro para validar flujo y experiencia de usuario antes de invertir en
backend. Si la experiencia diaria es satisfactoria y el hábito se forma, se integra
Supabase (fase 2) para persistencia real. No compite con apps del mercado; es una
herramienta personal a medida.

---

## PRODUCTO

## 5. Principios del producto
1. **Velocidad de captura ante todo** — crear una tarea debe tomar menos de 10 segundos.
2. **Diseño minimalista estricto** — ningún elemento visual que no cumpla una función.
3. **Prioridad visible de un vistazo** — el color es el único indicador; no hace falta leer.
4. **Sin fricción para completar y eliminar** — un toque para completar, un swipe para eliminar.
5. **Código limpio y escalable** — el MVP es la base de la fase 2 con Supabase; no se
   aceptan atajos que rompan la arquitectura futura.

## 6. Propuesta de valor
La única app de tareas diseñada exactamente para este usuario: sin features que no usa,
con las cuatro categorías de prioridad que reflejan su lenguaje natural ("solo para que
no se me olvide") y un diseño que da gusto abrir.

## 7. Casos de uso principales
1. **Crear tarea** — el usuario abre la app, toca el botón principal, completa nombre +
   descripción + prioridad y guarda. La tarea aparece al top de la lista pendiente.
2. **Ver lista pendiente** — el usuario ve todas las tareas activas con su color de
   prioridad, ordenadas por orden de creación.
3. **Completar tarea** — el usuario toca la casilla/botón de completado; la tarea se
   mueve a la sección "Terminadas" con texto tachado y colores atenuados.
4. **Eliminar tarea pendiente** — el usuario desliza la tarea de derecha a izquierda,
   aparece el ícono de basura, confirma en el diálogo nativo y la tarea desaparece.
5. **Eliminar tarea completada** — igual que el caso 4, desde la sección "Terminadas".
6. **Ver tareas terminadas** — el usuario desplaza hacia abajo y ve la sección de
   completadas con estilo atenuado para distinguirla de las activas.

---

## ALCANCE

## 8. MVP
**P0 — Imprescindibles:**
- Formulario de creación de tarea (nombre, descripción, prioridad).
- Cuatro opciones de prioridad: "Urgente", "Normal", "Puede esperar",
  "Solo para que no se me olvide".
- Lista de tareas pendientes con código de colores por prioridad.
- Botón/casilla para marcar tarea como completada.
- Sección de tareas terminadas (texto tachado + colores atenuados).
- Swipe derecha→izquierda para revelar botón de eliminar.
- Alerta nativa de confirmación antes de eliminar.
- Estado en memoria (sin persistencia).

**P1 — Importantes pero no bloqueantes:**
- Animación de transición al completar una tarea.
- Orden de prioridad dentro de la lista (Urgentes primero).

**P2 — Futuro (fase 2+):**
- Persistencia con Supabase.
- Edición de tarea existente.
- Recordatorios / notificaciones.
- Fecha límite (due date).
- Búsqueda / filtros.

## 9. Qué NO vamos a construir (MVP)
- Edición de tareas ya creadas.
- Persistencia local (AsyncStorage) ni backend.
- Notificaciones o recordatorios.
- Fechas límite o calendario.
- Múltiples listas o categorías.
- Autenticación o usuarios.
- Modo oscuro / temas.
- Gestos adicionales (swipe izquierda→derecha, long press).
- Reordenar tareas con drag & drop.

## 10. Roadmap
- **V1 (MVP actual):** frontend puro, estado en memoria, flujo completo.
- **V1.1:** persistencia con Supabase + login básico.
- **V2:** recordatorios, fechas límite, filtros, modo oscuro.

---

## COMPORTAMIENTO

## 11. Requisitos funcionales

**Creación de tarea:**
- Un botón flotante (FAB) o botón principal visible abre un formulario modal/sheet.
- El formulario tiene tres campos: nombre (texto, obligatorio), descripción (texto
  multilinea, opcional), prioridad (selector de una opción, obligatorio).
- Las opciones de prioridad son exactamente: "Urgente", "Normal", "Puede esperar",
  "Solo para que no se me olvide".
- Al guardar, la tarea aparece en la lista pendiente y el formulario se cierra.
- No se puede guardar sin nombre ni sin prioridad seleccionada.

**Lista de tareas pendientes:**
- Muestra todas las tareas con estado "pendiente".
- Cada ítem muestra: nombre, descripción (si existe) e indicador de prioridad (color).
- El color es el indicador: rojo para Urgente, ámbar/amarillo para Normal,
  azul claro para "Puede esperar", gris para "Solo para que no se me olvide".
- Cada ítem tiene un checkbox o botón de completado.

**Completar tarea:**
- Al marcar la casilla, la tarea pasa a la sección "Terminadas".
- El texto aparece tachado y los colores se atenúan (menor opacidad o tonos grises).
- La acción es inmediata, sin confirmación.

**Eliminar tarea:**
- El usuario desliza el ítem de derecha a izquierda (swipe).
- Se revela un área con ícono de bote de basura (rojo o neutro).
- Al tocar el ícono, aparece una alerta nativa del sistema pidiendo confirmación.
- Si confirma, la tarea se elimina definitivamente del estado.
- Si cancela, la tarea vuelve a su posición original.

**Sección terminadas:**
- Sección separada debajo de las pendientes (o pantalla/tab separada).
- Mismas reglas de swipe para eliminar.

## 12. Happy paths
1. El usuario abre la app → ve lista vacía con mensaje amigable → toca el FAB →
   completa el formulario → guarda → la tarea aparece en la lista con el color correcto.
2. El usuario toca el checkbox de una tarea → la tarea desaparece de pendientes y
   aparece en terminadas con texto tachado.
3. El usuario hace swipe sobre una tarea → aparece el ícono de basura → confirma →
   la tarea desaparece.

## 13. Unhappy paths
- Intentar guardar sin nombre: el formulario muestra un error inline y no cierra.
- Intentar guardar sin prioridad: ídem.
- Cancelar el diálogo de confirmación de eliminación: el ítem vuelve a su lugar.
- Lista vacía (pendientes o terminadas): mostrar un estado vacío amigable, no una
  pantalla en blanco.

## 14. Requisitos no funcionales
- Debe correr en Android (Expo Go / Emulador Android) sin errores.
- NativeWind v4 para todos los estilos (sin StyleSheet de React Native mezclado).
- TypeScript estricto; no usar `any`.
- Componentes reutilizables: `TaskItem`, `TaskList`, `TaskForm`, `PriorityBadge`.
- El estado debe estar encapsulado de forma que sea fácil reemplazarlo por llamadas
  a Supabase en la fase 2 (custom hook o contexto).

---

## VALIDACIÓN Y CIERRE

## 15. Criterios de aceptación
- [ ] Dado que la lista está vacía, cuando abro la app, veo un mensaje de estado vacío.
- [ ] Dado que toco el FAB, cuando completo nombre + prioridad y guardo, la tarea
  aparece en la lista pendiente con el color correcto.
- [ ] Dado que intento guardar sin nombre, el formulario muestra error y no cierra.
- [ ] Dado que toco el checkbox de una tarea, la tarea pasa a "Terminadas" con texto
  tachado y colores atenuados.
- [ ] Dado que hago swipe sobre una tarea y confirmo eliminar, la tarea desaparece.
- [ ] Dado que hago swipe y cancelo el diálogo, la tarea permanece en su lugar.
- [ ] Las cuatro prioridades muestran exactamente los colores definidos.

## 16. Métricas de éxito
- El usuario crea al menos una tarea por día durante la primera semana de uso.
- No hay crashes ni errores de layout en el emulador Android.
- El flujo completo (crear → completar → eliminar) toma menos de 30 segundos.

## 17. Open Questions
- ~~¿Las tareas pendientes se ordenan por prioridad (Urgente primero) o por fecha de
  creación (más reciente primero)?~~ → **Resuelto: por prioridad (Urgente primero).**
- ~~¿La sección "Terminadas" es un scroll continuo debajo de las pendientes o una
  pestaña/pantalla separada?~~ → **Resuelto: misma pantalla, sección debajo con separador.**

## 18. Links
- [DESIGN.md](../DESIGN.md)
- [CLAUDE.md](../CLAUDE.md)
- [Estado del producto](PRODUCTO-ESTADO.md)
