/// <reference types="react" />

declare namespace JSX {
  interface IntrinsicElements {
    // Lit Components
    'lit-select': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        options?: Array<{ label: string; value: string }>;
        value?: string;
        placeholder?: string;
        onchange?: (event: CustomEvent<{ value: string; label: string }>) => void;
      },
      HTMLElement
    >;

    'lit-table': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        columns?: Array<{
          key: string;
          label: string;
          sortable?: boolean;
          width?: string;
        }>;
        data?: Array<Record<string, any>>;
        loading?: boolean;
        selectable?: boolean;
        emptyMessage?: string;
        onsort?: (event: CustomEvent<{ column: string | null; direction: 'asc' | 'desc' | null }>) => void;
        'onrow-select'?: (event: CustomEvent<{
          row: Record<string, any>;
          index: number;
          selected: boolean;
          selectedRows: number[];
        }>) => void;
      },
      HTMLElement
    >;

    // Stencil Components
    'stencil-select': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        options?: Array<{ label: string; value: string }>;
        value?: string;
        placeholder?: string;
        onSelectChange?: (event: CustomEvent<{ value: string; label: string }>) => void;
      },
      HTMLElement
    >;

    'stencil-table': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        columns?: Array<{
          key: string;
          label: string;
          sortable?: boolean;
          width?: string;
        }>;
        data?: Array<Record<string, any>>;
        loading?: boolean;
        selectable?: boolean;
        emptyMessage?: string;
        onSortEvent?: (event: CustomEvent<{ column: string | null; direction: 'asc' | 'desc' | null }>) => void;
        onRowSelectEvent?: (event: CustomEvent<{
          row: Record<string, any>;
          index: number;
          selected: boolean;
          selectedRows: number[];
        }>) => void;
      },
      HTMLElement
    >;
  }
}
