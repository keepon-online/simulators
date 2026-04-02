import { render, screen, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { CircuitCanvas } from '@/components/Editor/CircuitCanvas'
import { CIRCUIT_EXAMPLES } from '@/data/examples'

describe('CircuitCanvas wiring steps overlay', () => {
  it('shows the steps overlay for an example diagram', () => {
    const example = CIRCUIT_EXAMPLES[0]

    render(
      <CircuitCanvas
        diagram={example.diagram}
        onDiagramChange={vi.fn()}
      />,
    )

    expect(screen.getByText(example.name)).toBeTruthy()
    example.steps.forEach(step => {
      expect(screen.getByText(step.description)).toBeTruthy()
    })
  })

  it('closes the overlay and reopens it for a different example', () => {
    const firstExample = CIRCUIT_EXAMPLES[0]
    const secondExample = CIRCUIT_EXAMPLES[1]

    const { rerender } = render(
      <CircuitCanvas
        diagram={firstExample.diagram}
        onDiagramChange={vi.fn()}
      />,
    )

    fireEvent.click(screen.getByLabelText('Close wiring steps'))
    expect(screen.queryByText(firstExample.steps[0].description)).toBeNull()

    rerender(
      <CircuitCanvas
        diagram={secondExample.diagram}
        onDiagramChange={vi.fn()}
      />,
    )

    expect(screen.getByText(secondExample.name)).toBeTruthy()
    expect(screen.getByText(secondExample.steps[0].description)).toBeTruthy()
  })
})
