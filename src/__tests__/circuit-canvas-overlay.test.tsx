import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import source from '../components/Editor/CircuitCanvas.tsx?raw'
import { CircuitCanvas } from '@/components/Editor/CircuitCanvas'
import { CIRCUIT_EXAMPLES } from '@/data/examples'

describe('CircuitCanvas wiring steps overlay', () => {
  it('contains the overlay state and step lookup logic in source', () => {
    expect(source).toContain('const [showStepsOverlay, setShowStepsOverlay] = useState(false)')
    expect(source).toContain('const currentSteps = /^ex[1-8]$/.test(diagram.id)')
    expect(source).toContain("CIRCUIT_EXAMPLES.find((example) => example.diagram.id === diagram.id)?.steps ?? []")
  })

  it('shows the overlay for an example diagram', () => {
    const example = CIRCUIT_EXAMPLES[0]

    render(
      <CircuitCanvas
        diagram={example.diagram}
        onDiagramChange={vi.fn()}
      />,
    )

    expect(screen.getByText('接线步骤')).toBeTruthy()
    example.steps.forEach((step) => {
      expect(screen.getByText(step.description)).toBeTruthy()
    })
  })

  it('closes the overlay and reopens it for a different example', () => {
    const firstExample = CIRCUIT_EXAMPLES[0]
    const secondExample = CIRCUIT_EXAMPLES[1]
    const firstStep = firstExample.steps[0]?.description
    const secondStep = secondExample.steps[0]?.description

    expect(firstStep).toBeTruthy()
    expect(secondStep).toBeTruthy()

    const { rerender } = render(
      <CircuitCanvas
        diagram={firstExample.diagram}
        onDiagramChange={vi.fn()}
      />,
    )

    fireEvent.click(screen.getByRole('button'))
    expect(screen.queryByText(firstStep!)).toBeNull()

    rerender(
      <CircuitCanvas
        diagram={secondExample.diagram}
        onDiagramChange={vi.fn()}
      />,
    )

    expect(screen.getByText(secondStep!)).toBeTruthy()
  })
})
