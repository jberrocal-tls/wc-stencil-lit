# Lit Components

Web Components library built with Lit.

## Components

### `lit-select`
Custom dropdown select component.

**Props:**
- `options: SelectOption[]` - Array of { label, value }
- `value: string` - Selected value
- `placeholder: string` - Placeholder text

**Events:**
- `change` - Emitted when selection changes

### `lit-table`
Flexible data table component.

**Props:**
- `columns: TableColumn[]` - Column definitions
- `data: TableRow[]` - Table data
- `loading: boolean` - Loading state
- `selectable: boolean` - Enable row selection
- `emptyMessage: string` - Message when no data

**Events:**
- `sort` - Emitted when column is sorted
- `row-select` - Emitted when row is selected

## Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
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

Analyze bundle size and composition:

```bash
npm run analyze
```

This generates an interactive visualization of:
- Bundle size breakdown
- Component sizes
- Dependency sizes
- Code splitting effectiveness

## Bundle Size

After building, check the `dist/` folder for bundle sizes:

```bash
npm run build
ls -lh dist/
```

Expected bundle sizes (gzipped):
- `index.js`: ~10-15KB (Lit + components)
- Individual components: ~2-5KB each

## Usage in Projects

```typescript
import 'lit-components';

// Or import specific components
import { LitSelect, LitTable } from 'lit-components';
```

```html
<lit-select .options=${options} @change=${handleChange}></lit-select>

<lit-table .columns=${columns} .data=${data} selectable></lit-table>
```
