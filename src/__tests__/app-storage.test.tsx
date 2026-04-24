import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react'
import * as faultDetector from '../engine/faultDetector'
import App from '../App'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('App storage loading', () => {
  it('should render non-blocking error toast when stored JSON is invalid', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue('{ invalid json }')
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})

    render(<App />)

    fireEvent.click(screen.getByText('加载'))

    expect(alertSpy).not.toHaveBeenCalled()
    expect(screen.getByText(/加载失败：/)).toBeTruthy()
    expect(screen.getByText(/建议：/)).toBeTruthy()
  })

  it('should render upgrade suggestion toast for future storage version', () => {
    const payload = {
      schema: 'home-circuit-simulator',
      version: 999,
      savedAt: new Date().toISOString(),
      diagram: {
        id: 'future',
        name: 'Future',
        components: [],
        wires: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    }

    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue(JSON.stringify(payload))
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})

    render(<App />)
    fireEvent.click(screen.getByText('加载'))

    expect(alertSpy).not.toHaveBeenCalled()
    expect(screen.getByText(/加载失败：/)).toBeTruthy()
    expect(screen.getByText(/升级应用/)).toBeTruthy()
  })

  it('should play exit animation before unmount when dismiss button is clicked', () => {
    vi.useFakeTimers()
    try {
      vi.spyOn(Storage.prototype, 'getItem').mockReturnValue('{ invalid json }')
      vi.spyOn(window, 'alert').mockImplementation(() => {})

      render(<App />)
      fireEvent.click(screen.getByText('加载'))

      expect(screen.getByText(/加载失败：/)).toBeTruthy()

      fireEvent.click(screen.getByRole('button', { name: '关闭提示' }))

      act(() => {
        vi.advanceTimersByTime(179)
      })
      expect(screen.queryByText(/加载失败：/)).toBeTruthy()

      act(() => {
        vi.advanceTimersByTime(1)
      })
      expect(screen.queryByText(/加载失败：/)).toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })

  it('should pause auto-dismiss while hovering toast', () => {
    vi.useFakeTimers()
    try {
      vi.spyOn(Storage.prototype, 'getItem').mockReturnValue('{ invalid json }')
      vi.spyOn(window, 'alert').mockImplementation(() => {})

      render(<App />)
      fireEvent.click(screen.getByText('加载'))

      const toast = screen.getByRole('status')
      expect(toast).toBeTruthy()

      fireEvent.mouseEnter(toast)
      act(() => {
        vi.advanceTimersByTime(6000)
      })
      expect(screen.queryByText(/加载失败：/)).toBeTruthy()

      fireEvent.mouseLeave(toast)
      act(() => {
        vi.advanceTimersByTime(3999)
      })
      expect(screen.queryByText(/加载失败：/)).toBeTruthy()

      act(() => {
        vi.advanceTimersByTime(1)
      })
      expect(screen.queryByText(/加载失败：/)).toBeTruthy()

      act(() => {
        vi.advanceTimersByTime(180)
      })
      expect(screen.queryByText(/加载失败：/)).toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })
})

describe('App fault guidance', () => {
  it('should render structured troubleshooting steps for the primary fault', () => {
    vi.spyOn(faultDetector, 'detectFaults').mockReturnValue([
      {
        type: 'short_circuit',
        severity: 'critical',
        message: '总电路检测到短路',
        suggestion: '立即断电，检查电源到保护器件之间是否存在短接。',
      },
    ])

    render(<App />)

    expect(screen.getByRole('button', { name: '收起排查步骤' })).toBeTruthy()
    expect(screen.getByText('现象定位')).toBeTruthy()
    expect(screen.getByText('检查顺序')).toBeTruthy()
    expect(screen.getByText('修复动作')).toBeTruthy()
    expect(screen.getByText(/立即断电/)).toBeTruthy()
  })

  it('should render secondary fault summaries when multiple faults exist', () => {
    vi.spyOn(faultDetector, 'detectFaults').mockReturnValue([
      {
        type: 'overload',
        severity: 'error',
        message: '总电路过载',
        suggestion: '先断开大功率负载，再复核断路器额定电流。',
      },
      {
        type: 'open_circuit',
        severity: 'warning',
        message: '客厅灯未连接',
        suggestion: '检查灯具 L/N 端子是否都已接入回路。',
      },
      {
        type: 'neutral_open',
        severity: 'warning',
        message: '电视插座零线未接通',
        suggestion: '检查插座 N 端子是否已接回电源零线端。',
      },
    ])

    render(<App />)

    expect(screen.getByText('其他待处理故障')).toBeTruthy()
    expect(screen.getByText(/检查灯具 L\/N 端子是否都已接入回路/)).toBeTruthy()
    expect(screen.getByText(/检查插座 N 端子是否已接回电源零线端/)).toBeTruthy()
  })

  it('should hide the fault guidance card when faults are cleared', () => {
    let currentFaults = [
      {
        type: 'short_circuit',
        severity: 'critical',
        message: '总电路检测到短路',
        suggestion: '立即断电，检查电源到保护器件之间是否存在短接。',
      },
    ] as ReturnType<typeof faultDetector.detectFaults>

    vi.spyOn(faultDetector, 'detectFaults').mockImplementation(() => currentFaults)

    const { rerender } = render(<App />)

    expect(screen.getByRole('button', { name: '收起排查步骤' })).toBeTruthy()

    currentFaults = []
    rerender(<App />)

    expect(screen.queryByRole('button', { name: '收起排查步骤' })).toBeNull()
    expect(screen.queryByText('其他待处理故障')).toBeNull()
  })

  it('should reopen troubleshooting steps when the primary fault changes', async () => {
    let currentFaults = [
      {
        type: 'short_circuit',
        severity: 'critical',
        message: '总电路检测到短路',
        suggestion: '立即断电，检查电源到保护器件之间是否存在短接。',
      },
    ] as ReturnType<typeof faultDetector.detectFaults>

    vi.spyOn(faultDetector, 'detectFaults').mockImplementation(() => currentFaults)

    const { rerender } = render(<App />)

    fireEvent.click(screen.getByRole('button', { name: '收起排查步骤' }))
    expect(screen.getByRole('button', { name: '展开排查步骤' })).toBeTruthy()

    currentFaults = [
      {
        type: 'overload',
        severity: 'error',
        message: '总电路过载',
        suggestion: '先断开大功率负载，再复核断路器额定电流。',
      },
    ]
    rerender(<App />)

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '收起排查步骤' })).toBeTruthy()
    })
    expect(screen.getByText(/先断开大功率负载/)).toBeTruthy()
  })
})
