import { Component, Host, h, Prop, State, Event, EventEmitter, Listen } from '@stencil/core';

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectChangeEventDetail {
  value: string;
  label: string;
}

@Component({
  tag: 'stencil-select',
  styleUrl: 'select-component.css',
  shadow: true,
})
export class SelectComponent {
  private buttonRef?: HTMLButtonElement;

  @Prop() options: SelectOption[] = [];
  @Prop({ mutable: true }) value: string = '';
  @Prop() placeholder: string = 'Select an option';

  @State() isOpen: boolean = false;

  @Event() selectChange: EventEmitter<SelectChangeEventDetail>;

  @Listen('click', { target: 'window' })
  handleClickOutside(event: MouseEvent) {
    if (this.isOpen && !event.composedPath().includes(this.buttonRef!)) {
      this.isOpen = false;
    }
  }

  private handleToggle = () => {
    this.isOpen = !this.isOpen;
  };

  private handleSelect = (option: SelectOption) => {
    this.value = option.value;
    this.isOpen = false;

    this.selectChange.emit({
      value: option.value,
      label: option.label,
    });
  };

  render() {
    const selectedOption = this.options.find(opt => opt.value === this.value);
    const displayText = selectedOption?.label || this.placeholder;

    return (
      <Host>
        <div class="select-container">
          <button
            ref={el => (this.buttonRef = el)}
            class={`select-button ${this.isOpen ? 'open' : ''}`}
            onClick={this.handleToggle}
            type="button"
          >
            <span class={!selectedOption ? 'placeholder' : ''}>
              {displayText}
            </span>
            <span class={`arrow ${this.isOpen ? 'open' : ''}`}></span>
          </button>

          {this.isOpen && (
            <div class="dropdown">
              {this.options.map(option => (
                <div
                  class={`option ${option.value === this.value ? 'selected' : ''}`}
                  onClick={() => this.handleSelect(option)}
                >
                  {option.label}
                </div>
              ))}
            </div>
          )}
        </div>
      </Host>
    );
  }
}
