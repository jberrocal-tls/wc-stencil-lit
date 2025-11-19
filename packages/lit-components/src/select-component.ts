import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

export interface SelectOption {
  label: string;
  value: string;
}

@customElement('lit-select')
export class LitSelect extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
      font-family: system-ui, -apple-system, sans-serif;
    }

    .select-container {
      position: relative;
      display: inline-block;
      width: 100%;
    }

    .select-button {
      width: 100%;
      min-width: 200px;
      padding: 10px 40px 10px 12px;
      background: white;
      border: 1px solid #ccc;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      text-align: left;
      transition: all 0.2s;
      position: relative;
    }

    .select-button:hover {
      border-color: #999;
    }

    .select-button:focus {
      outline: none;
      border-color: #4CAF50;
      box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.2);
    }

    .select-button.open {
      border-color: #4CAF50;
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
    }

    .arrow {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      width: 0;
      height: 0;
      border-left: 5px solid transparent;
      border-right: 5px solid transparent;
      border-top: 5px solid #666;
      transition: transform 0.2s;
    }

    .arrow.open {
      transform: translateY(-50%) rotate(180deg);
    }

    .dropdown {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: white;
      border: 1px solid #4CAF50;
      border-top: none;
      border-radius: 0 0 4px 4px;
      max-height: 200px;
      overflow-y: auto;
      z-index: 1000;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .option {
      padding: 10px 12px;
      cursor: pointer;
      transition: background-color 0.15s;
    }

    .option:hover {
      background-color: #f5f5f5;
    }

    .option.selected {
      background-color: #e8f5e9;
      color: #4CAF50;
      font-weight: 500;
    }

    .placeholder {
      color: #999;
    }

    .hidden {
      display: none;
    }
  `;

  @property({ type: Array })
  options?: SelectOption[];

  @property({ type: String })
  value?: string;

  @property({ type: String })
  placeholder?: string;

  @state()
  private isOpen?: boolean;

  private handleToggle() {
    this.isOpen = !(this.isOpen || false);
  }

  private handleSelect(option: SelectOption) {
    this.value = option.value;
    this.isOpen = false;

    this.dispatchEvent(
      new CustomEvent('change', {
        detail: { value: option.value, label: option.label },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleClickOutside = (event: MouseEvent) => {
    if (!event.composedPath().includes(this)) {
      this.isOpen = false;
    }
  };

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('click', this.handleClickOutside);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('click', this.handleClickOutside);
  }

  render() {
    const options = this.options || [];
    const value = this.value || '';
    const placeholder = this.placeholder || 'Select an option';
    const isOpen = this.isOpen || false;
    const selectedOption = options.find(opt => opt.value === value);
    const displayText = selectedOption?.label || placeholder;

    return html`
      <div class="select-container">
        <button
          class="select-button ${isOpen ? 'open' : ''}"
          @click=${this.handleToggle}
          type="button"
        >
          <span class="${!selectedOption ? 'placeholder' : ''}">
            ${displayText}
          </span>
          <span class="arrow ${isOpen ? 'open' : ''}"></span>
        </button>

        ${isOpen
          ? html`
              <div class="dropdown">
                ${options.map(
                  option => html`
                    <div
                      class="option ${option.value === value ? 'selected' : ''}"
                      @click=${() => this.handleSelect(option)}
                    >
                      ${option.label}
                    </div>
                  `
                )}
              </div>
            `
          : ''}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'lit-select': LitSelect;
  }
}
