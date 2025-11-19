# Web Components Integration in React

This React app integrates both Lit and Stencil web components to compare their performance and bundle size.

## Features

### Two Views:
1. **Lit View** - Uses Lit web components (`lit-select`, `lit-table`)
2. **Stencil View** - Uses Stencil web components (`stencil-select`, `stencil-table`)

### Functionality:
- Display 1000 users in a sortable table
- Filter users by:
  - City (using select dropdown)
  - Position (using select dropdown)
- Row selection
- Real-time filtering
- Performance comparison between Lit and Stencil

## Setup Instructions

### 1. Install Dependencies

From the monorepo root:
```bash
npm install
```

### 2. Build Web Components

You must build the web components before running the React app:

```bash
# Build Lit components
npm run build:lit

# Build Stencil components
npm run build:stencil

# Or build all at once
npm run build
```

### 3. Run the React App

```bash
npm run dev:react
```

The app will be available at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Tabs.tsx              # Tab navigation component
│   ├── Tabs.css
│   ├── UserList.tsx          # Original user list (not used in main app)
│   └── UserList.css
├── views/
│   ├── LitView.tsx           # View using Lit components
│   ├── LitView.css
│   ├── StencilView.tsx       # View using Stencil components
│   └── StencilView.css
├── services/
│   └── userService.ts        # Mock API service
├── hooks/
│   └── useUsers.ts           # React hooks for data fetching
├── data/
│   └── users.json            # 1000 generated users
├── types/
│   └── web-components.d.ts   # TypeScript definitions for web components
└── App.tsx                   # Main app with routing
```

## How It Works

### Web Components Integration

The app dynamically imports web components:

```typescript
// Load Lit components
import('lit-components')
  .then(() => {
    console.log('Lit components loaded');
    return import('stencil-components/loader');
  })
  .then(({ defineCustomElements }) => {
    defineCustomElements();
    console.log('Stencil components loaded');
  });
```

### Using Web Components in React

#### Lit Components:
```tsx
<lit-select
  ref={selectRef}
  placeholder="Select city"
/>

<lit-table
  ref={tableRef}
  selectable={true}
  emptyMessage="No users found"
/>
```

#### Stencil Components:
```tsx
<stencil-select
  ref={selectRef}
  placeholder="Select city"
/>

<stencil-table
  ref={tableRef}
  selectable={true}
  emptyMessage="No users found"
/>
```

### Event Handling

Web component events are handled using native event listeners:

```typescript
useEffect(() => {
  const select = selectRef.current;

  const handleChange = (e: Event) => {
    const customEvent = e as CustomEvent<{ value: string }>;
    console.log(customEvent.detail.value);
  };

  if (select) {
    select.addEventListener('change', handleChange);
  }

  return () => {
    if (select) {
      select.removeEventListener('change', handleChange);
    }
  };
}, []);
```

### Setting Properties

Properties are set using refs:

```typescript
useEffect(() => {
  if (selectRef.current) {
    (selectRef.current as any).options = cities;
  }
  if (tableRef.current) {
    (tableRef.current as any).data = users;
    (tableRef.current as any).columns = columns;
  }
}, [cities, users]);
```

## Performance Testing

### Compare Bundle Sizes

After building both libraries, check their sizes:

```bash
# Lit bundle size
ls -lh packages/lit-components/dist/

# Stencil bundle size
ls -lh packages/stencil-components/dist/
```

### Run Lighthouse

Test each library separately:

```bash
# Test Lit components
npm run lighthouse --workspace=lit-components

# Test Stencil components
npm run lighthouse --workspace=stencil-components
```

### Chrome DevTools

1. Open DevTools (F12)
2. Go to Performance tab
3. Record while interacting with the table
4. Compare:
   - Initial render time
   - Sorting performance
   - Filter performance
   - Memory usage

## Data Flow

```
userService.getUsers()
    ↓
React State (users, filteredUsers)
    ↓
Filter Logic (applyFilters)
    ↓
Web Component Props (via ref)
    ↓
Web Component Render
    ↓
User Interaction
    ↓
CustomEvent
    ↓
React Event Handler
    ↓
State Update
    ↓
Re-render
```

## Troubleshooting

### Components Not Loading

**Error**: "Loading Web Components..."

**Solution**: Make sure to build the components first:
```bash
npm run build:lit && npm run build:stencil
```

### TypeScript Errors

**Error**: Property 'options' does not exist on type 'HTMLElement'

**Solution**: The web components use `any` type casting for properties. This is expected when working with web components in TypeScript.

### Events Not Firing

Make sure event listeners are added after the component is mounted:
```typescript
useEffect(() => {
  const element = ref.current;
  if (element) {
    element.addEventListener('eventName', handler);
  }
  return () => {
    if (element) {
      element.removeEventListener('eventName', handler);
    }
  };
}, []);
```

### Filters Not Working

Check that:
1. Options are set on the select components
2. Event listeners are properly attached
3. State updates are triggering re-renders

## Next Steps

- Add pagination to the table
- Add search functionality
- Add more complex filters (age range, etc.)
- Implement virtual scrolling for better performance
- Add unit tests for the views
- Compare render times between Lit and Stencil
