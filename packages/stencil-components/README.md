# Stencil Components

Web Components library built with Stencil.

## Components

### `stencil-select`
Custom dropdown select component.

**Props:**
- `options: SelectOption[]` - Array of { label, value }
- `value: string` - Selected value
- `placeholder: string` - Placeholder text

**Events:**
- `change` - Emitted when selection changes

### `stencil-table`
Flexible data table component.

**Props:**
- `columns: TableColumn[]` - Column definitions
- `data: TableRow[]` - Table data
- `loading: boolean` - Loading state
- `selectable: boolean` - Enable row selection
- `emptyMessage: string` - Message when no data

**Events:**
- `sort` - Emitted when column is sorted
- `rowSelect` - Emitted when row is selected

## Development

```bash
# Install dependencies
npm install

# Run dev server with watch
npm run dev

# Build for production
npm run build

# Start dev server
npm run start
```

## Performance Testing

### Lighthouse

Run Lighthouse audit to measure performance, accessibility, and best practices:

```bash
npm run lighthouse
```

This will:
1. Build the production bundle
2. Start a preview server
3. Run Lighthouse audit
4. Generate `lighthouse-report.html`

The report includes:
- Performance score
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Total Blocking Time (TBT)
- Cumulative Layout Shift (CLS)
- Bundle size analysis

### Bundle Analysis

Analyze bundle size with Stencil's built-in stats:

```bash
npm run analyze
```

This generates build statistics including:
- Bundle sizes
- Component sizes
- Code splitting information
- Lazy loading chunks

## React Integration

This package is configured to generate React wrappers automatically:

```bash
npm run build
```

The React wrappers will be generated in `../stencil-react/src/components/stencil-generated/`

## Bundle Size

Stencil generates optimized outputs:

- **dist/**: ES modules and CommonJS
- **dist-custom-elements/**: Individual custom elements
- **loader/**: Dynamic loader

Expected bundle sizes (minified + gzipped):
- Core runtime: ~6-8KB
- Per component: ~1-3KB

Check build output:
```bash
npm run build
ls -lh dist/
```

## Output Targets

This library generates multiple outputs:

1. **Distribution bundle** (`dist/`): Standard bundle
2. **Custom Elements** (`dist-custom-elements/`): Tree-shakeable
3. **React Wrappers** (`../stencil-react/`): React components
4. **WWW** (dev only): Dev server content

## Usage

### Vanilla JavaScript
```html
<script type="module" src="node_modules/stencil-components/dist/stencil-components/stencil-components.esm.js"></script>

<stencil-select id="select"></stencil-select>
```

### React (with generated wrappers)
```typescript
import { StencilSelect, StencilTable } from 'stencil-react';

<StencilSelect options={options} onChangeEvent={handleChange} />
<StencilTable columns={columns} data={data} selectable />
```
