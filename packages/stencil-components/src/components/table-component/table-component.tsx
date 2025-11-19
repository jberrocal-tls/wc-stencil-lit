import { Component, Host, h, Prop, State, Event, EventEmitter } from '@stencil/core';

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

export interface SortEventDetail {
  column: string | null;
  direction: SortDirection;
}

export interface RowSelectEventDetail {
  row: TableRow;
  index: number;
  selected: boolean;
  selectedRows: number[];
}

@Component({
  tag: 'stencil-table',
  styleUrl: 'table-component.css',
  shadow: true,
})
export class TableComponent {
  @Prop() columns: TableColumn[] = [];
  @Prop() data: TableRow[] = [];
  @Prop() loading: boolean = false;
  @Prop() selectable: boolean = false;
  @Prop() emptyMessage: string = 'No data available';

  @State() private sortColumn: string | null = null;
  @State() private sortDirection: SortDirection = null;
  @State() private selectedRows: Set<number> = new Set();

  @Event() sort: EventEmitter<SortEventDetail>;
  @Event() rowSelect: EventEmitter<RowSelectEventDetail>;

  private handleSort = (column: TableColumn) => {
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

    this.sort.emit({
      column: this.sortColumn,
      direction: this.sortDirection,
    });
  };

  private handleRowClick = (row: TableRow, index: number) => {
    if (!this.selectable) return;

    const newSelectedRows = new Set(this.selectedRows);

    if (newSelectedRows.has(index)) {
      newSelectedRows.delete(index);
    } else {
      newSelectedRows.add(index);
    }

    this.selectedRows = newSelectedRows;

    this.rowSelect.emit({
      row,
      index,
      selected: this.selectedRows.has(index),
      selectedRows: Array.from(this.selectedRows),
    });
  };

  private getSortedData(): TableRow[] {
    if (!this.sortColumn || !this.sortDirection) {
      return this.data;
    }

    return [...this.data].sort((a, b) => {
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
    if (!column.sortable) return null;

    const isActive = this.sortColumn === column.key;

    return (
      <span class="sort-indicator">
        <span class={`sort-arrow up ${isActive && this.sortDirection === 'asc' ? 'active' : ''}`}></span>
        <span class={`sort-arrow down ${isActive && this.sortDirection === 'desc' ? 'active' : ''}`}></span>
      </span>
    );
  }

  render() {
    if (this.loading) {
      return (
        <Host>
          <div class="table-container">
            <div class="loading">Loading...</div>
          </div>
        </Host>
      );
    }

    const sortedData = this.getSortedData();

    return (
      <Host>
        <div class="table-container">
          <table>
            <thead>
              <tr>
                {this.columns.map(column => (
                  <th
                    class={column.sortable ? 'sortable' : ''}
                    style={column.width ? { width: column.width } : {}}
                    onClick={() => this.handleSort(column)}
                  >
                    {column.label}
                    {this.renderSortIndicator(column)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedData.length === 0 ? (
                <tr>
                  <td colSpan={this.columns.length}>
                    <div class="empty-state">{this.emptyMessage}</div>
                  </td>
                </tr>
              ) : (
                sortedData.map((row, index) => (
                  <tr
                    class={`${this.selectable ? 'selectable' : ''} ${this.selectedRows.has(index) ? 'selected' : ''}`}
                    onClick={() => this.handleRowClick(row, index)}
                  >
                    {this.columns.map(column => (
                      <td>{row[column.key] ?? '-'}</td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Host>
    );
  }
}
