# CLAUDE.md — Nomenclaturas y Convenciones del Proyecto

Este archivo documenta las convenciones de nomenclatura y estructura del proyecto Angular Polaris, administrador de seguros. Todas las instrucciones aquí tienen prioridad sobre el comportamiento por defecto.

## Stack tecnológico

- **Angular 19.2** (standalone components, signals disponibles)
- **Angular Material 19.2** — Material Design 3 (M3)
- **RxJS 7.8**
- **TypeScript** (modo estricto)

---

## Estructura de carpetas

```
src/app/
├── core/                    # Servicios, interceptores y modelos compartidos globalmente
│   ├── errors/              # Manejo de errores HTTP
│   ├── interceptors/
│   ├── models/
│   ├── paging/
│   └── services/
├── domains/                 # Dominios de negocio (feature-based)
│   └── [dominio]/
│       ├── features/
│       │   └── [feature]/
│       │       ├── components/
│       │       ├── pages/
│       │       │   └── [nombre-pagina]/     # Una carpeta por página
│       │       │       ├── [nombre-pagina].page.ts
│       │       │       ├── [nombre-pagina].page.html
│       │       │       └── [nombre-pagina].page.css
│       │       ├── services/
│       │       ├── models/
│       │       └── [feature].routes.ts
│       └── [dominio].routes.ts
└── shared/                  # Componentes reutilizables entre dominios
    └── components/
```

---

## Nomenclatura de archivos

Todos los archivos usan **kebab-case** con sufijos descriptivos:

| Tipo | Patrón | Ejemplo |
|------|--------|---------|
| Componente | `[nombre].component.ts` | `contact-header.component.ts` |
| Página (contenedor) | `[nombre].page.ts` | `conversations-list.page.ts` |
| Servicio | `[nombre].service.ts` | `grupo-conversacion.service.ts` |
| Modelo (UI) | `[nombre].model.ts` | `conversacion.model.ts` |
| DTO (API) | `[nombre].dto.ts` | `conversacion-contacto.dto.ts` |
| Rutas | `[nombre].routes.ts` | `conversacion.routes.ts` |
| Interceptor | `[nombre].interceptor.ts` | `loading.interceptor.ts` |
| Template | `[nombre].component.html` | — |
| Estilos | `[nombre].component.css` | — |
| Tests | `[nombre].component.spec.ts` | — |

---

## Nomenclatura de clases e interfaces

Usar **PascalCase** con sufijo que describe el tipo:

```
// Componentes
ContactHeaderComponent
MessageInputComponent
GrupoConversacionFiltersComponent

// Páginas
ConversationsListPage
GrupoConversacionListPage

// Servicios
ConversationsService
GrupoConversacionService

// Modelos (UI)
ConversacionModel
ContactoModel

// DTOs (API contract)
ConversacionDto
ConversacionContactoDto
ConversacionSearchDto
ConversacionSearchRequestDto
GetParticipantesGrupoConversacionRequest
CreateParticipanteGrupoConversacionRequest

// Interfaces genéricas
ApiResult<T>
GrupoConversacionFilter
ParticipanteGrupoRow
StatCardData
```

### Separación modelo vs DTO
- `.model.ts` → representación en la UI (frontend)
- `.dto.ts` → contrato con la API (incluye campos `null`-safe y opcionales)

---

## Nomenclatura de variables y propiedades

Usar **camelCase**. Sin prefijo `_` para privadas (usar `private` keyword).

```typescript
// Observables y Subjects — sufijo $
loading$: Observable<boolean>
groupsList$: BehaviorSubject<ConversacionGrupoDto[]>
selectedGroupId$: BehaviorSubject<number | null>
private destroy$: Subject<void>
private searchTerm$: Subject<string>

// BehaviorSubjects privados se exponen como Observable con sufijo $
private loadingSubject = new BehaviorSubject<boolean>(false);
public loading$: Observable<boolean> = this.loadingSubject.asObservable();

// Booleanos
isLoading: boolean
isSending: boolean
isSelected: boolean
```

---

## Nomenclatura de métodos

Usar **camelCase** descriptivo:

```typescript
// Manejadores de eventos — prefijo on[Evento]
onSearch()
onSendMessage()
onSelectConversation()
onFilterChange()
onEliminar()
onToggleActivo()

// Recuperación de datos
loadGroups()
getConversationById()
searchConversations()

// Lógica de negocio (nombres en español según el dominio)
tomarConversacion()
buildFilas()
formatFechaCSV()
```

---

## Componentes Angular

Todos los componentes son **standalone** (Angular 14+):

```typescript
@Component({
  selector: 'app-[kebab-case-nombre]',
  standalone: true,
  imports: [/* módulos Material, otros componentes */],
  templateUrl: './[nombre].component.html',
  styleUrl: './[nombre].component.css'
})
```

### Selectores
Formato: `app-[kebab-case]`

Ejemplos: `app-contact-header`, `app-message-input`, `app-shell`

### Inputs / Outputs

```typescript
@Input() titulo: string = '';
@Output() messageSent = new EventEmitter<string>();
@Output() conversationSelected = new EventEmitter<number>();
```

No usar prefijo en `@Input()`. Los `@Output()` se nombran en camelCase descriptivo (no `on[Evento]`).

---

## Servicios

```typescript
@Injectable({ providedIn: 'root' })
export class GrupoConversacionService {
  // ...
}
```

Patrón de respuesta con `ApiResult<T>`:

```typescript
this.http.post<ApiResult<number>>(`${this.apiUrl}/mensajes`, body)
  .pipe(
    switchMap(result =>
      result.isSuccess ? of(result.value!) : throwError(() => result.error)
    )
  );
```

---

## Rutas

- Paths en **kebab-case**: `/comunicacion`, `/comunicacion/grupo-conversacion`
- Constantes de rutas en **SCREAMING_SNAKE_CASE**: `COMUNICACION_ROUTES`, `CONVERSACION_ROUTES`
- Lazy loading con `loadChildren()` en todas las rutas de dominio

```typescript
export const COMUNICACION_ROUTES: Routes = [
  {
    path: 'conversacion',
    loadChildren: () => import('./features/conversacion/conversacion.routes')
      .then(m => m.CONVERSACION_ROUTES)
  }
];
```

---

## RxJS y gestión de estado

- Observables y Subjects usan sufijo `$`
- Patrón de destrucción con `takeUntil`:

```typescript
private destroy$ = new Subject<void>();

ngOnInit() {
  this.service.data$
    .pipe(takeUntil(this.destroy$))
    .subscribe(data => { /* ... */ });
}

ngOnDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}
```

- Operadores comunes: `switchMap`, `debounceTime`, `map`, `catchError`, `finalize`, `combineLatest`

---

## Angular Material (M3)

El proyecto usa **Angular Material 19.2 con Material Design 3 (M3)**. Respetar siempre el sistema de temas M3 y no forzar estilos propios sobre los tokens de Material.

**Reglas:**

- Importar módulos individuales por componente, nunca un barrel global tipo `MatModule`
- Usar los componentes M3 nativos antes de crear componentes propios equivalentes
- No mezclar estilos propios con las variables CSS de M3 (`--mat-*`, `--mdc-*`)

```typescript
imports: [MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule]
```

---

## Loading global compartido

**No crear spinners ni flags `isLoading` locales en componentes.** El proyecto tiene infraestructura centralizada de loading:

| Pieza | Ubicación | Responsabilidad |
| ----- | --------- | --------------- |
| `LoadingService` | `core/services/loading.service.ts` | Estado global (`loading$`) con contador de requests |
| `LoadingInterceptor` | `core/interceptors/loading.interceptor.ts` | Llama `show()`/`hide()` automáticamente en cada HTTP request |
| `LoadingComponent` | `shared/components/loading/loading.component.ts` | Muestra el spinner; se incluye una sola vez en el shell |

**Cómo usar:**

```typescript
// En componentes que necesiten reaccionar al estado de loading
private loadingService = inject(LoadingService);
isLoading$ = this.loadingService.loading$;
```

```html
<!-- Solo en el shell/layout raíz, NO en páginas individuales -->
<app-loading />
```

El interceptor activa el loading automáticamente en toda llamada HTTP. Solo llamar `loadingService.show()`/`hide()` manualmente para operaciones asíncronas que no sean HTTP.

---

## Manejo de errores HTTP

El proyecto tiene infraestructura centralizada de errores en `core/errors/`.

| Pieza | Ubicación | Responsabilidad |
| ----- | --------- | --------------- |
| `ErrorInterceptor` | `core/errors/error.interceptor.ts` | Captura errores HTTP globales, notifica via `NotificationService`, siempre relanza |
| `http-error.mapper.ts` | `core/errors/http-error.mapper.ts` | Función pura que traduce `HttpErrorResponse` a mensaje amigable |
| `SKIP_GLOBAL_ERROR` | `core/errors/http-context-tokens.ts` | Token para deshabilitar el interceptor en requests puntuales |
| `NotificationService` | `core/services/notification.service.ts` | Único punto de contacto con `MatSnackBar` en toda la app |

### Regla principal: ¿quién conoce el contexto?

| Situación | Manejo | Herramienta |
| --------- | ------ | ----------- |
| 401, 403, 500, error de red | Global — interceptor automático | `MatSnackBar` via `NotificationService` |
| 400 con mensaje de negocio genérico | Global — interceptor automático | `MatSnackBar` |
| 400 en formulario con campos inválidos | Local — componente/page | `mat-error` inline |
| Error en exportar/descargar (Blob) | Global por defecto, local si se usa `SKIP_GLOBAL_ERROR` | `MatSnackBar` o mensaje en pantalla |
| "Ya existe un registro con ese nombre" | Local — componente/page | Mensaje en pantalla o `mat-error` |

### Error global (transversal)

El servicio no hace nada especial. El interceptor actúa automáticamente:

```typescript
// servicio — solo acceso a datos, sin lógica de UI
getAll(): Observable<CoberturaDto[]> {
  return this.http.get<CoberturaDto[]>(this.apiUrl);
  // Si falla con 500/403/red → el interceptor muestra snackbar automáticamente
}
```

### Error local (contextual)

Usar `SKIP_GLOBAL_ERROR` en el servicio y capturar localmente en el componente:

```typescript
// servicio — deshabilita el snackbar global para este request
import { HttpContext } from '@angular/common/http';
import { SKIP_GLOBAL_ERROR } from '../../../../../core/errors/http-context-tokens';

create(request: SaveCoberturaRequest): Observable<void> {
  return this.http.post<void>(this.apiUrl, request, {
    context: new HttpContext().set(SKIP_GLOBAL_ERROR, true)
  });
}

// componente — captura y maneja localmente
import { mapHttpError } from '../../../../../core/errors/http-error.mapper';

onGuardar(): void {
  this.coberturaService.create(...)
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: () => this.onVolver(),
      error: (err: HttpErrorResponse) => {
        const mapped = mapHttpError(err);
        this.errorMessage = mapped.message;         // mensaje inline, o...
        // this.notificationService.error(mapped.message); // snackbar local si aplica
      }
    });
}
```

### Error en Blob (exportar/descargar archivos)

El interceptor maneja Blob automáticamente. Para manejo local usar `mapBlobError` (async):

```typescript
import { mapBlobError } from '../../../../../core/errors/http-error.mapper';

error: async (err: HttpErrorResponse) => {
  const mapped = await mapBlobError(err);
  this.errorMessage = mapped.message;
}
```

### Error en formulario reactivo con mat-error

```typescript
error: (err: HttpErrorResponse) => {
  const serverErrors = (err.error as Record<string, Record<string, string[]>>)['errors'] ?? {};
  Object.entries(serverErrors).forEach(([campo, mensajes]) => {
    const key = campo.charAt(0).toLowerCase() + campo.slice(1); // PascalCase → camelCase
    this.form.get(key)?.setErrors({ serverError: mensajes[0] });
  });
}
```

```html
<mat-error>
  @if (form.get('descripcion')?.hasError('serverError')) {
    {{ form.get('descripcion')?.getError('serverError') }}
  }
</mat-error>
```

### Reglas estrictas

- Los servicios HTTP **nunca** inyectan `NotificationService`, `MatSnackBar` ni `MatDialog`
- `NotificationService` es el **único** punto de contacto con `MatSnackBar`
- El interceptor **siempre** relanza el error (`throwError`) — nunca lo suprime
- Usar `mat-error` para validaciones de formulario, **nunca** snackbar
- Si un componente usa `SKIP_GLOBAL_ERROR`, es su responsabilidad mostrar el error

---

## Patrones de UI

Ver [ui-patterns.md](./ui-patterns.md) para los patrones de estructura de páginas de listado (filtros + tabla).

---

## Idioma en el código

- Nombres de dominio de negocio en **español** cuando reflejan terminología del cliente
  - `tomarConversacion()`, `onEliminar()`, `buildFilas()`
- Nombres técnicos/infraestructura en **inglés**
  - `loadGroups()`, `destroy$`, `searchTerm$`
