import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, waitFor, within } from '@/test'
import { LitView } from '../LitView'
import { userService } from '../../services/userService'

// Import Lit components
import 'lit-components'

describe('LitView - Shadow DOM with React Testing Library', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    // Mock userService methods
    vi.spyOn(userService, 'getUsers').mockResolvedValue({
      data: [
        { id: 1, name: 'John Doe', email: 'john@test.com', position: 'Developer', age: 30, city: 'New York' },
        { id: 2, name: 'Jane Smith', email: 'jane@test.com', position: 'Designer', age: 28, city: 'London' }
      ],
      total: 2,
      page: 1,
      pageSize: 1000,
      totalPages: 1
    })

    vi.spyOn(userService, 'getCities').mockResolvedValue(['New York', 'London'])
    vi.spyOn(userService, 'getPositions').mockResolvedValue(['Developer', 'Designer'])
  })

  it('should validate lit-select shadow DOM structure using React Testing Library', async () => {
    const { container } = render(<LitView />)

    // Use React Testing Library to verify the component structure
    expect(screen.getByText('Lit Components View')).toBeInTheDocument()

    // Use within() to scope queries to specific sections
    const filters = container.querySelector('.filters')!
    expect(within(filters as HTMLElement).getByText('City')).toBeInTheDocument()
    expect(within(filters as HTMLElement).getByText('Position')).toBeInTheDocument()

    // Wait for web components to be rendered and data to load
    await waitFor(() => {
      const litSelect = container.querySelector('lit-select')
      expect(litSelect).not.toBeNull()
    })

    // Find the lit-select custom element
    const litSelects = container.querySelectorAll('lit-select')
    expect(litSelects.length).toBe(2) // City and Position selects

    const citySelect = litSelects[0]
    expect(citySelect).toBeInstanceOf(HTMLElement)

    // Now access shadow DOM for internal validation
    const shadowRoot = citySelect.shadowRoot
    expect(shadowRoot).not.toBeNull()

    // Validate shadow DOM structure
    const selectContainer = shadowRoot!.querySelector('.select-container')
    expect(selectContainer).not.toBeNull()

    const selectButton = shadowRoot!.querySelector('.select-button')
    expect(selectButton).not.toBeNull()
    expect(selectButton!.tagName).toBe('BUTTON')
    expect(selectButton!.getAttribute('type')).toBe('button')

    // Validate arrow span exists inside button
    const arrow = shadowRoot!.querySelector('.arrow')
    expect(arrow).not.toBeNull()
    expect(arrow!.tagName).toBe('SPAN')
    expect(arrow!.classList.contains('arrow')).toBe(true)

    // Validate button contains text span
    const textSpan = selectButton!.querySelector('span:not(.arrow)')
    expect(textSpan).not.toBeNull()

    // After data loads, component should display first option "All Cities"
    expect(textSpan!.textContent?.trim()).toBe('All Cities')

    // Dropdown should not be visible initially (lit-select starts closed)
    const dropdown = shadowRoot!.querySelector('.dropdown')
    expect(dropdown).toBeNull()

    // Verify the table component also exists using React Testing Library
    const litTable = container.querySelector('lit-table')
    expect(litTable).not.toBeNull()
    expect(litTable!.getAttribute('selectable')).toBe('true')

    console.log('✓ Combined React Testing Library + Shadow DOM validation complete!')
  })
})
