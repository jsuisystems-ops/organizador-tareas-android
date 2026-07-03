# CLAUDE.md — Organizador LAB10

> Ver contexto completo en [docs/PRD.md](docs/PRD.md) y [DESIGN.md](DESIGN.md).

## Qué es
App móvil minimalista de gestión de tareas con prioridades, swipe para eliminar y
sección de tareas completadas. MVP de frontend puro (sin persistencia).

## Stack
- **React Native 0.86 + Expo SDK 57** — framework móvil
- **TypeScript (strict)** — nunca usar `any`
- **NativeWind v4 + Tailwind CSS v3** — estilos (ver advertencia abajo)
- **PanResponder de React Native** — swipe-to-delete (sin dependencias extra)

## Comandos
```bash
npm run android    # Lanzar en emulador Android
npm run start      # Metro bundler (escanear QR con Expo Go)
npm run ios        # Solo en macOS
```

## Estructura
```
src/
  components/
    PriorityBadge.tsx   # Badge de color por prioridad
    TaskItem.tsx        # Tarjeta de tarea con swipe y checkbox
    TaskForm.tsx        # Bottom sheet modal para crear tarea
  hooks/
    useTasks.ts         # Estado centralizado de tareas (reemplazar con Supabase en fase 2)
  types/
    index.ts            # Task, Priority, constantes de colores y etiquetas
App.tsx                 # Pantalla principal
global.css              # @tailwind directives (requerido por NativeWind)
```

## Reglas
1. **Estilos:** usar `style={}` inline para valores dinámicos; NativeWind/Tailwind para
   clases estáticas. No mezclar `StyleSheet` de React Native con NativeWind en el mismo
   componente.
2. **Colores:** los únicos acentos cromáticos son los de prioridad definidos en
   `src/types/index.ts` (`PRIORITY_COLORS`). No introducir otros colores de acento.
3. **Estado:** todo el estado de tareas vive en `useTasks`. El hook es la capa de
   abstracción que en fase 2 se reemplaza por llamadas a Supabase.
4. **Sin edición:** no implementar edición de tareas en el MVP.
5. **Sin persistencia:** no usar AsyncStorage ni ningún storage local en el MVP.
6. **TypeScript estricto:** no usar `any`; definir tipos en `src/types/index.ts`.
7. **Gestos:** el swipe usa `PanResponder` nativo. No agregar `react-native-gesture-handler`
   para el swipe; solo si se necesita para otra cosa.

## NativeWind — advertencia
El preset de NativeWind v4 genera clases CSS para React Native. Si una clase de
Tailwind no tiene equivalente nativo, se silencia sin error. Para colores de prioridad
(dinámicos en runtime), usar siempre `style={{}}` inline con los valores de
`PRIORITY_COLORS`; no usar clases de Tailwind para colores dinámicos.

## Próxima fase (no implementar en MVP)
- Supabase: reemplazar `useTasks` con llamadas a la API.
- Autenticación: Supabase Auth.
- Persistencia: tabla `tasks` en Supabase.
