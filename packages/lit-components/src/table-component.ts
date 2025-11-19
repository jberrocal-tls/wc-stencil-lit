import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
}

export interface TableRow {
  [key: string]: any;
}

export type SortDirection = 'asc' | 'desc' | null;

@customElement('lit-table')
export class LitTable extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: system-ui, -apple-system, sans-serif;
      width: 100%;
    }

    .table-container {
      width: 100%;
      overflow-x: auto;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      background: white;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 600px;
    }

    thead {
      background: #f7fafc;
      border-bottom: 2px solid #e2e8f0;
    }

    th {
      padding: 12px 16px;
      text-align: left;
      font-weight: 600;
      color: #2d3748;
      font-size: 14px;
      white-space: nowrap;
      position: relative;
    }

    th.sortable {
      cursor: pointer;
      user-select: none;
      padding-right: 32px;
    }

    th.sortable:hover {
      background: #edf2f7;
    }

    .sort-indicator {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .sort-arrow {
      width: 0;
      height: 0;
      border-left: 4px solid transparent;
      border-right: 4px solid transparent;
    }

    .sort-arrow.up {
      border-bottom: 5px solid #cbd5e0;
    }

    .sort-arrow.up.active {
      border-bottom-color: #4CAF50;
    }

    .sort-arrow.down {
      border-top: 5px solid #cbd5e0;
    }

    .sort-arrow.down.active {
      border-top-color: #4CAF50;
    }

    tbody tr {
      border-bottom: 1px solid #e2e8f0;
      transition: background-color 0.15s;
    }

    tbody tr:hover {
      background-color: #f7fafc;
    }

    tbody tr:last-child {
      border-bottom: none;
    }

    td {
      padding: 12px 16px;
      color: #4a5568;
      font-size: 14px;
    }

    .empty-state {
      padding: 48px 24px;
      text-align: center;
      color: #a0aec0;
      font-size: 14px;
    }

    .loading {
      padding: 48px 24px;
      text-align: center;
      color: #4a5568;
      font-size: 14px;
    }

    tbody tr.selected {
      background-color: #e8f5e9;
    }

    tbody tr.selectable {
      cursor: pointer;
    }
  `;

  @property({ type: Array })
  columns?: TableColumn[];

  @property({ type: Array })
  data?: TableRow[];

  @property({ type: Boolean })
  loading?: boolean;

  @property({ type: Boolean })
  selectable?: boolean;

  @property({ type: String })
  emptyMessage?: string;

  @state()
  private sortColumn: string | null = null;

  @state()
  private sortDirection: SortDirection = null;

  @state()
  private selectedRows = new Set<number>();

  private handleSort(column: TableColumn) {
    if (!column.sortable) return;

    if (this.sortColumn === column.key) {
      if (this.sortDirection === 'asc') {
        this.sortDirection = 'desc';
      } else if (this.sortDirection === 'desc') {
        this.sortDirection = null;
        this.sortColumn = null;
      } else {
        this.sortDirection = 'asc';
      }
    } else {
      this.sortColumn = column.key;
      this.sortDirection = 'asc';
    }

    this.dispatchEvent(
      new CustomEvent('sort', {
        detail: {
          column: this.sortColumn,
          direction: this.sortDirection,
        },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleRowClick(row: TableRow, index: number) {
    if (!this.selectable) return;

    if (this.selectedRows.has(index)) {
      this.selectedRows.delete(index);
    } else {
      this.selectedRows.add(index);
    }

    this.requestUpdate();

    this.dispatchEvent(
      new CustomEvent('row-select', {
        detail: {
          row,
          index,
          selected: this.selectedRows.has(index),
          selectedRows: Array.from(this.selectedRows),
        },
        bubbles: true,
        composed: true,
      })
    );
  }

  private getSortedData(): TableRow[] {
    const data = this.data || [];

    if (!this.sortColumn || !this.sortDirection) {
      return data;
    }

    return [...data].sort((a, b) => {
      const aVal = a[this.sortColumn!];
      const bVal = b[this.sortColumn!];

      if (aVal === bVal) return 0;

      let comparison = 0;
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        comparison = aVal - bVal;
      } else {
        comparison = String(aVal).localeCompare(String(bVal));
      }

      return this.sortDirection === 'asc' ? comparison : -comparison;
    });
  }

  private renderSortIndicator(column: TableColumn) {
    if (!column.sortable) return '';

    const isActive = this.sortColumn === column.key;

    return html`
      <span class="sort-indicator">
        <span class="sort-arrow up ${isActive && this.sortDirection === 'asc' ? 'active' : ''}"></span>
        <span class="sort-arrow down ${isActive && this.sortDirection === 'desc' ? 'active' : ''}"></span>
      </span>
    `;
  }

  render() {
    const columns = this.columns || [];
    const loading = this.loading || false;
    const emptyMessage = this.emptyMessage || 'No data available';
    const selectable = this.selectable || false;

    if (loading) {
      return html`
        <div class="table-container">
          <div class="loading">Loading...</div>
        </div>
      `;
    }

    const sortedData = this.getSortedData();

    return html`
      <div class="table-container">
        <table>
          <thead>
            <tr>
              ${columns.map(
                column => html`
                  <th
                    class="${column.sortable ? 'sortable' : ''}"
                    style="${column.width ? `width: ${column.width}` : ''}"
                    @click=${() => this.handleSort(column)}
                  >
                    ${column.label}
                    ${this.renderSortIndicator(column)}
                  </th>
                `
              )}
            </tr>
          </thead>
          <tbody>
            ${sortedData.length === 0
              ? html`
                  <tr>
                    <td colspan="${columns.length}">
                      <div class="empty-state">${emptyMessage}</div>
                    </td>
                  </tr>
                `
              : sortedData.map(
                  (row, index) => html`
                    <tr
                      class="${selectable ? 'selectable' : ''} ${this.selectedRows.has(index) ? 'selected' : ''}"
                      @click=${() => this.handleRowClick(row, index)}
                    >
                      ${columns.map(
                        column => html`
                          <td>${row[column.key] ?? '-'}</td>
                        `
                      )}
                    </tr>
                  `
                )}
          </tbody>
        </table>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lit-table': LitTable;
  }
}
