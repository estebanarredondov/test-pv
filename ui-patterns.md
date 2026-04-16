# UI Patterns — Páginas de listado

Las páginas de listado siguen una estructura fija con dos `app-section-card`: una para filtros y otra para resultados.

## Estructura de carpetas del feature

```text
features/[feature]/
├── components/
│   ├── [feature]-filters/
│   │   ├── [feature]-filters.component.ts
│   │   ├── [feature]-filters.component.html
│   │   └── [feature]-filters.component.css   ← obligatorio
│   └── [feature]-table/
│       ├── [feature]-table.component.ts
│       ├── [feature]-table.component.html
│       └── [feature]-table.component.css      ← obligatorio
├── pages/
│   ├── [feature]-list.page.ts
│   ├── [feature]-list.page.html
│   └── [feature]-list.page.css
├── services/
└── models/
```

## Template de la página (`[feature]-list.page.html`)

```html
<div class="page-wrapper">
  <!-- Encabezado + Filtros Unificados -->
  <app-section-card>
    <app-section-header
      title="Título de la sección"
      subtitle="Descripción breve">
      <button mat-stroked-button type="button" (click)="onLimpiarFiltros()">Limpiar</button>
      <button mat-flat-button color="primary" type="button" (click)="load[Entidad]()">
        <mat-icon>search</mat-icon>
        Buscar
      </button>
    </app-section-header>

    <div class="filters-section">
      <h3 class="filters-title">Filtros</h3>
      <app-[feature]-filters
        #filtrosComponent
        [opcion]="opcionesData"
        (filterChange)="onFilterChange($event)">
      </app-[feature]-filters>
    </div>
  </app-section-card>

  <!-- Tabla de Resultados -->
  <app-section-card class="results-card">
    <app-section-header title="Resultados" />
    <app-[feature]-table
      [items]="dataSource"
      [totalCount]="totalCount"
      [page]="page"
      [pageSize]="pageSize"
      (pageChange)="onPageChange($event)">
    </app-[feature]-table>
  </app-section-card>
</div>
```

## Componente de filtros (`[feature]-filters.component.ts`)

- Gestiona su propio `FormGroup` internamente
- Emite `filterChange` con `debounceTime(400)` en `valueChanges`
- Expone método público `reset()` para que la página lo invoque vía `@ViewChild`
- **No** tiene botones de limpiar/buscar (los botones van en el header de la página)
- **Siempre debe tener `styleUrl`** apuntando a su propio CSS. Los estilos de layout del form (`.filter-form`, `.filter-field`) deben estar en el CSS del componente, **no en el CSS de la página**, porque la encapsulación de Angular impide que los estilos de un componente padre penetren en un componente hijo.

```css
/* [feature]-filters.component.css */
.filter-form {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: flex-end;
}

.filter-field {
  flex: 1;
  min-width: 200px;
}
```

```typescript
@Component({
  selector: 'app-[feature]-filters',
  templateUrl: './[feature]-filters.component.html',
  styleUrl: './[feature]-filters.component.css',   // ← requerido
  standalone: true,
  imports: [/* ... */]
})
export class [Feature]FiltersComponent implements OnInit, OnDestroy {
  @Input() opciones: OpcionDto[] = [];
  @Output() filterChange = new EventEmitter<[Feature]Filter>();

  filterForm = new FormGroup({ /* campos */ });
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.filterForm.valueChanges
      .pipe(debounceTime(400), takeUntil(this.destroy$))
      .subscribe(value => this.filterChange.emit({ /* mapeo */ }));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  reset(): void {
    this.filterForm.reset({ /* valores por defecto */ });
  }
}
```

## Componente de tabla (`[feature]-table.component.ts`)

- Recibe los datos y estado de paginación vía `@Input()`
- Emite `pageChange` al paginator
- `displayedColumns` se define dentro del componente (no en la página), siempre incluyendo `'acciones'` al final
- Emite `ver`, `editar` y `eliminar` con la fila completa — la página decide qué hacer
- La columna `acciones` usa `stickyEnd` para quedar fija a la derecha al hacer scroll horizontal
- El CSS del componente debe incluir `white-space: nowrap` en `.col-acciones` para que los tres botones queden en una sola línea

```typescript
@Component({
  selector: 'app-[feature]-table',
  templateUrl: './[feature]-table.component.html',
  styleUrl: './[feature]-table.component.css',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatPaginatorModule, MatButtonModule, MatIconModule, MatTooltipModule, /* ... */]
})
export class [Feature]TableComponent {
  @Input() items: ItemDto[] = [];
  @Input() totalCount = 0;
  @Input() page = 0;
  @Input() pageSize = 10;
  @Output() pageChange = new EventEmitter<PageEvent>();
  @Output() ver = new EventEmitter<ItemDto>();
  @Output() editar = new EventEmitter<ItemDto>();
  @Output() eliminar = new EventEmitter<ItemDto>();

  displayedColumns = ['col1', 'col2', /* ... */, 'acciones'];

  onPageChange(event: PageEvent): void {
    this.pageChange.emit(event);
  }
}
```

```html
<!-- columna acciones — siempre al final, stickyEnd -->
<ng-container matColumnDef="acciones" stickyEnd>
  <th mat-header-cell *matHeaderCellDef class="col-acciones"></th>
  <td mat-cell *matCellDef="let row" class="col-acciones">
    <button mat-icon-button matTooltip="Ver" (click)="ver.emit(row)">
      <mat-icon>visibility</mat-icon>
    </button>
    <button mat-icon-button matTooltip="Editar" (click)="editar.emit(row)">
      <mat-icon>edit</mat-icon>
    </button>
    <button mat-icon-button matTooltip="Eliminar" color="warn" (click)="eliminar.emit(row)">
      <mat-icon>delete</mat-icon>
    </button>
  </td>
</ng-container>
```

```css
/* [feature]-table.component.css */
.col-acciones {
  width: 120px;
  white-space: nowrap;  /* botones en una sola línea */
  text-align: right;
}
```

La página escucha los outputs y maneja la navegación o el diálogo de confirmación:

```html
<app-[feature]-table
  [items]="dataSource"
  [totalCount]="totalCount"
  [page]="page"
  [pageSize]="pageSize"
  (pageChange)="onPageChange($event)"
  (ver)="onVer($event)"
  (editar)="onEditar($event)"
  (eliminar)="onEliminar($event)">
</app-[feature]-table>
```

## CSS de la página (`[feature]-list.page.css`)

El scroll único lo maneja el `app-main` del shell (que ya tiene `overflow-y: auto`). La página **no debe fijar altura ni agregar scroll propio**.

```css
:host {
  display: block;  /* no usar display: flex / height: 100% */
}

.page-wrapper {
  width: 97%;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  /* sin height, sin overflow */
}

.filters-section {
  margin-top: 0.5rem;
}

.filters-title {
  margin: 0 0 1rem 0;
  font-size: 1rem;
  font-weight: 500;
  color: #1e293b;
}
```

## Página (`[feature]-list.page.ts`)

- Usa `@ViewChild('filtrosComponent')` para invocar `reset()` del filtros
- Mantiene `currentFilter` privado con el último valor emitido por el componente de filtros
- `onLimpiarFiltros()` solo llama `filtrosComponent.reset()` — el reset del form dispara `filterChange` que recarga
- No importa módulos de Material directamente si ya los importan los componentes hijos

```typescript
export class [Feature]ListPage implements OnInit, OnDestroy {
  @ViewChild('filtrosComponent') filtrosComponent!: [Feature]FiltersComponent;

  private currentFilter: [Feature]Filter = { /* defaults */ };

  dataSource: ItemDto[] = [];
  totalCount = 0;
  page = 0;
  pageSize = 10;

  onFilterChange(filter: [Feature]Filter): void {
    this.currentFilter = filter;
    this.page = 0;
    this.load[Entidad]();
  }

  onLimpiarFiltros(): void {
    this.filtrosComponent.reset();
  }

  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex;
    this.pageSize = event.pageSize;
    this.load[Entidad]();
  }
}
```
