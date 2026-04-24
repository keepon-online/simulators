import type { ComponentType } from '@/types'

export const COMPONENT_LABEL_FONT_SIZE = 9
export const COMPONENT_LABEL_COLOR = '#4b5563'

export function renderApplianceIcon(type: ComponentType, x: number, y: number) {
  switch (type) {
    case 'refrigerator':
      return (
        <g>
          <line x1={x + 18} y1={y + 23} x2={x + 42} y2={y + 23} stroke="#cbd5e1" strokeWidth={1} />
          <line x1={x + 39} y1={y + 13} x2={x + 39} y2={y + 18} stroke="#64748b" strokeWidth={1.2} strokeLinecap="round" />
          <line x1={x + 39} y1={y + 28} x2={x + 39} y2={y + 34} stroke="#64748b" strokeWidth={1.2} strokeLinecap="round" />
        </g>
      )
    case 'air_conditioner':
      return (
        <g>
          <line x1={x + 17} y1={y + 18} x2={x + 43} y2={y + 18} stroke="#cbd5e1" strokeWidth={1} />
          <line x1={x + 15} y1={y + 22} x2={x + 45} y2={y + 22} stroke="#94a3b8" strokeWidth={1.1} strokeLinecap="round" />
          <path d={`M${x + 21} ${y + 27} Q${x + 24} ${y + 31} ${x + 27} ${y + 27}`} fill="none" stroke="#bfdbfe" strokeWidth={1.4} />
          <path d={`M${x + 31} ${y + 27} Q${x + 34} ${y + 31} ${x + 37} ${y + 27}`} fill="none" stroke="#bfdbfe" strokeWidth={1.4} />
        </g>
      )
    case 'tv':
      return (
        <g>
          <rect x={x + 15} y={y + 11} width={30} height={18} rx={2} fill="#111827" />
          <rect x={x + 17.5} y={y + 13.5} width={25} height={13} rx={1} fill="#1e3a8a" opacity={0.85} />
          <line x1={x + 30} y1={y + 29} x2={x + 30} y2={y + 33} stroke="#94a3b8" strokeWidth={1.4} />
          <line x1={x + 25} y1={y + 34} x2={x + 35} y2={y + 34} stroke="#94a3b8" strokeWidth={1.4} strokeLinecap="round" />
        </g>
      )
    case 'washer':
      return (
        <g>
          <circle cx={x + 30} cy={y + 25} r={8} fill="#dbeafe" stroke="#94a3b8" strokeWidth={1} />
          <circle cx={x + 30} cy={y + 25} r={4} fill="#93c5fd" opacity={0.8} />
          <circle cx={x + 22} cy={y + 14} r={1.2} fill="#64748b" />
          <circle cx={x + 26} cy={y + 14} r={1.2} fill="#64748b" />
        </g>
      )
    case 'water_heater':
      return (
        <g>
          <path d={`M${x + 30} ${y + 16} C${x + 26} ${y + 21}, ${x + 34} ${y + 25}, ${x + 30} ${y + 30}`} fill="none" stroke="#f97316" strokeWidth={1.8} />
          <circle cx={x + 30} cy={y + 34} r={1.4} fill="#94a3b8" />
        </g>
      )
    default:
      return null
  }
}

export function renderFiveHoleOutletPanel(x: number, y: number, name: string, isSelected: boolean) {
  const outletPanelGlow = isSelected ? '#93c5fd' : 'none'
  const outletCorePlate = '#f8fafc'
  const outletFacePlate = '#ffffff'
  const outletUpperGround = '#9ca3af'
  const outletLowerSlots = '#6b7280'

  return (
    <g>
      {isSelected ? (
        <rect
          x={x - 4}
          y={y - 4}
          width={58}
          height={48}
          rx={12}
          fill="none"
          stroke={outletPanelGlow}
          strokeWidth={3}
          opacity={0.55}
        />
      ) : null}
      <rect
        x={x}
        y={y}
        width={50}
        height={40}
        rx={10}
        fill={outletFacePlate}
        stroke={isSelected ? '#60a5fa' : '#d1d5db'}
        strokeWidth={isSelected ? 1.8 : 1.2}
      />
      <rect
        x={x + 4}
        y={y + 4}
        width={42}
        height={32}
        rx={8}
        fill={outletCorePlate}
        stroke="#e5e7eb"
        strokeWidth={1}
      />

      <path
        d={`M${x + 25} ${y + 11} L${x + 21} ${y + 16} H${x + 29} Z`}
        fill={outletUpperGround}
        opacity={0.95}
      />
      <rect x={x + 17.5} y={y + 14.5} width={4} height={6} rx={2} fill={outletUpperGround} />
      <rect x={x + 28.5} y={y + 14.5} width={4} height={6} rx={2} fill={outletUpperGround} />

      <rect x={x + 14} y={y + 22} width={3.6} height={9.5} rx={1.8} fill={outletLowerSlots} />
      <rect x={x + 32.4} y={y + 22} width={3.6} height={9.5} rx={1.8} fill={outletLowerSlots} />
      <rect x={x + 12.5} y={y + 20.8} width={6.6} height={12} rx={3.3} fill="none" stroke="#e5e7eb" strokeWidth={0.8} />
      <rect x={x + 30.9} y={y + 20.8} width={6.6} height={12} rx={3.3} fill="none" stroke="#e5e7eb" strokeWidth={0.8} />

      <text x={x + 25} y={y + 55} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
    </g>
  )
}

export function renderTwoPinOutletPanel(x: number, y: number, name: string, isSelected: boolean) {
  const outletPanelGlow = isSelected ? '#bfdbfe' : 'none'
  const outletFacePlate = '#ffffff'
  const outletCorePlate = '#f8fafc'
  const outletHole = '#6b7280'

  return (
    <g>
      {isSelected ? (
        <rect
          x={x - 3}
          y={y - 3}
          width={56}
          height={36}
          rx={11}
          fill="none"
          stroke={outletPanelGlow}
          strokeWidth={2.5}
          opacity={0.5}
        />
      ) : null}
      <rect
        x={x}
        y={y}
        width={50}
        height={30}
        rx={9}
        fill={outletFacePlate}
        stroke={isSelected ? '#93c5fd' : '#d1d5db'}
        strokeWidth={isSelected ? 1.6 : 1.1}
      />
      <rect
        x={x + 4}
        y={y + 4}
        width={42}
        height={22}
        rx={7}
        fill={outletCorePlate}
        stroke="#e5e7eb"
        strokeWidth={0.9}
      />
      <rect x={x + 15} y={y + 10.5} width={3.4} height={8} rx={1.7} fill={outletHole} />
      <rect x={x + 31.6} y={y + 10.5} width={3.4} height={8} rx={1.7} fill={outletHole} />
      <rect x={x + 13.8} y={y + 9.4} width={5.8} height={10.2} rx={2.9} fill="none" stroke="#e5e7eb" strokeWidth={0.7} />
      <rect x={x + 30.4} y={y + 9.4} width={5.8} height={10.2} rx={2.9} fill="none" stroke="#e5e7eb" strokeWidth={0.7} />
      <text x={x + 25} y={y + 45} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
    </g>
  )
}

export function renderThreePinOutletPanel(x: number, y: number, name: string, isSelected: boolean) {
  const outletPanelGlow = isSelected ? '#93c5fd' : 'none'
  const outletCorePlate = '#f8fafc'
  const outletFacePlate = '#ffffff'
  const outletGroundSlot = '#9ca3af'
  const outletVerticalSlot = '#6b7280'

  return (
    <g>
      {isSelected ? (
        <rect
          x={x - 4}
          y={y - 4}
          width={58}
          height={48}
          rx={12}
          fill="none"
          stroke={outletPanelGlow}
          strokeWidth={3}
          opacity={0.55}
        />
      ) : null}
      <rect
        x={x}
        y={y}
        width={50}
        height={40}
        rx={10}
        fill={outletFacePlate}
        stroke={isSelected ? '#60a5fa' : '#d1d5db'}
        strokeWidth={isSelected ? 1.8 : 1.2}
      />
      <rect
        x={x + 4}
        y={y + 4}
        width={42}
        height={32}
        rx={8}
        fill={outletCorePlate}
        stroke="#e5e7eb"
        strokeWidth={1}
      />

      <path
        d={`M${x + 25} ${y + 10} L${x + 20.5} ${y + 15.8} H${x + 29.5} Z`}
        fill={outletGroundSlot}
        opacity={0.95}
      />
      <rect x={x + 16.9} y={y + 16} width={4.4} height={6.6} rx={2.2} fill={outletGroundSlot} />
      <rect x={x + 28.7} y={y + 16} width={4.4} height={6.6} rx={2.2} fill={outletGroundSlot} />

      <rect x={x + 16} y={y + 24.2} width={3.6} height={8.6} rx={1.8} fill={outletVerticalSlot} />
      <rect x={x + 30.4} y={y + 24.2} width={3.6} height={8.6} rx={1.8} fill={outletVerticalSlot} />
      <rect x={x + 14.6} y={y + 23} width={6.4} height={11} rx={3.2} fill="none" stroke="#e5e7eb" strokeWidth={0.8} />
      <rect x={x + 29} y={y + 23} width={6.4} height={11} rx={3.2} fill="none" stroke="#e5e7eb" strokeWidth={0.8} />

      <text x={x + 25} y={y + 55} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
    </g>
  )
}

export function renderWallSwitchPanel(x: number, y: number, name: string, isOn: boolean, isSelected: boolean) {
  const switchPanelGlow = isSelected ? '#93c5fd' : 'none'
  const switchFacePlate = '#ffffff'
  const switchInnerPlate = '#f8fafc'
  const rockerFill = isOn ? '#fefefe' : '#f1f5f9'
  const rockerShadow = isOn ? '#cbd5e1' : '#94a3b8'
  const rockerHighlight = isOn ? '#ffffff' : '#e2e8f0'
  const rockerOffset = isOn ? 0 : 1.5

  return (
    <g>
      {isSelected ? (
        <rect
          x={x - 4}
          y={y - 4}
          width={58}
          height={42}
          rx={12}
          fill="none"
          stroke={switchPanelGlow}
          strokeWidth={3}
          opacity={0.55}
        />
      ) : null}
      <rect
        x={x}
        y={y}
        width={50}
        height={34}
        rx={10}
        fill={switchFacePlate}
        stroke={isSelected ? '#60a5fa' : '#d1d5db'}
        strokeWidth={isSelected ? 1.8 : 1.2}
      />
      <rect
        x={x + 4}
        y={y + 4}
        width={42}
        height={26}
        rx={8}
        fill={switchInnerPlate}
        stroke="#e5e7eb"
        strokeWidth={1}
      />
      <rect
        x={x + 10}
        y={y + 7 + rockerOffset}
        width={30}
        height={20}
        rx={6}
        fill={rockerFill}
        stroke="#cbd5e1"
        strokeWidth={0.9}
      />
      <path
        d={`M${x + 12} ${y + 10 + rockerOffset} H${x + 38}`}
        stroke={rockerHighlight}
        strokeWidth={1.6}
        strokeLinecap="round"
        opacity={0.9}
      />
      <path
        d={`M${x + 13} ${y + 24 + rockerOffset} H${x + 37}`}
        stroke={rockerShadow}
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.65}
      />
      <rect
        x={x + 22}
        y={y + (isOn ? 9.2 : 18.5)}
        width={6}
        height={2.2}
        rx={1.1}
        fill={isOn ? '#e5e7eb' : '#cbd5e1'}
        opacity={0.95}
      />
      <text x={x + 25} y={y + 49} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
    </g>
  )
}

export function renderDualSwitchPanel(x: number, y: number, name: string, isOn1: boolean, isOn2: boolean, isSelected: boolean) {
  const dualSwitchPanelGlow = isSelected ? '#93c5fd' : 'none'
  const switchFacePlate = '#ffffff'
  const switchInnerPlate = '#f8fafc'

  const renderDualRocker = (rockerX: number, isOn: boolean) => {
    const rockerFill = isOn ? '#fefefe' : '#f1f5f9'
    const rockerShadow = isOn ? '#cbd5e1' : '#94a3b8'
    const rockerHighlight = isOn ? '#ffffff' : '#e2e8f0'
    const rockerOffset = isOn ? 0 : 1.3

    return (
      <g>
        <rect
          x={rockerX}
          y={y + 7 + rockerOffset}
          width={18}
          height={22}
          rx={5.5}
          fill={rockerFill}
          stroke="#cbd5e1"
          strokeWidth={0.9}
        />
        <path
          d={`M${rockerX + 2} ${y + 10 + rockerOffset} H${rockerX + 16}`}
          stroke={rockerHighlight}
          strokeWidth={1.4}
          strokeLinecap="round"
          opacity={0.9}
        />
        <path
          d={`M${rockerX + 2} ${y + 26 + rockerOffset} H${rockerX + 16}`}
          stroke={rockerShadow}
          strokeWidth={1.8}
          strokeLinecap="round"
          opacity={0.65}
        />
        <rect
          x={rockerX + 6}
          y={y + (isOn ? 9.2 : 19)}
          width={6}
          height={2}
          rx={1}
          fill={isOn ? '#e5e7eb' : '#cbd5e1'}
          opacity={0.95}
        />
      </g>
    )
  }

  return (
    <g>
      {isSelected ? (
        <rect
          x={x - 4}
          y={y - 4}
          width={68}
          height={44}
          rx={12}
          fill="none"
          stroke={dualSwitchPanelGlow}
          strokeWidth={3}
          opacity={0.55}
        />
      ) : null}
      <rect
        x={x}
        y={y}
        width={60}
        height={36}
        rx={10}
        fill={switchFacePlate}
        stroke={isSelected ? '#60a5fa' : '#d1d5db'}
        strokeWidth={isSelected ? 1.8 : 1.2}
      />
      <rect
        x={x + 4}
        y={y + 4}
        width={52}
        height={28}
        rx={8}
        fill={switchInnerPlate}
        stroke="#e5e7eb"
        strokeWidth={1}
      />
      {renderDualRocker(x + 10, isOn1)}
      {renderDualRocker(x + 32, isOn2)}
      <line x1={x + 30} y1={y + 9} x2={x + 30} y2={y + 27} stroke="#e5e7eb" strokeWidth={1} />
      <text x={x + 30} y={y + 51} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
    </g>
  )
}

export function renderBreakerPanel(x: number, y: number, name: string, isTripped: boolean, isSelected: boolean) {
  const breakerPanelGlow = isSelected ? '#93c5fd' : 'none'
  const breakerBody = '#f8fafc'
  const breakerCap = '#e5e7eb'
  const breakerHandle = isTripped ? '#fb923c' : '#94a3b8'
  const breakerWindow = isTripped ? '#fee2e2' : '#dbeafe'
  const handleOffset = isTripped ? 7 : 0

  return (
    <g>
      {isSelected ? (
        <rect
          x={x - 4}
          y={y - 4}
          width={58}
          height={50}
          rx={12}
          fill="none"
          stroke={breakerPanelGlow}
          strokeWidth={3}
          opacity={0.55}
        />
      ) : null}
      <rect
        x={x}
        y={y}
        width={50}
        height={42}
        rx={8}
        fill={breakerBody}
        stroke={isSelected ? '#60a5fa' : '#cbd5e1'}
        strokeWidth={isSelected ? 1.8 : 1.2}
      />
      <rect x={x + 4} y={y + 4} width={42} height={7} rx={3.5} fill={breakerCap} />
      <rect x={x + 4} y={y + 31} width={42} height={7} rx={3.5} fill={breakerCap} />
      <rect
        x={x + 12}
        y={y + 12}
        width={26}
        height={18}
        rx={5}
        fill="#ffffff"
        stroke="#d1d5db"
        strokeWidth={0.9}
      />
      <rect
        x={x + 19}
        y={y + 14 + handleOffset}
        width={12}
        height={10}
        rx={3}
        fill={breakerHandle}
        stroke={isTripped ? '#ea580c' : '#64748b'}
        strokeWidth={0.9}
      />
      <rect
        x={x + 17}
        y={y + 26}
        width={16}
        height={3}
        rx={1.5}
        fill={breakerWindow}
        opacity={0.95}
      />
      <text x={x + 25} y={y + 57} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
    </g>
  )
}

export function renderFusePanel(x: number, y: number, name: string, isBlown: boolean, isSelected: boolean) {
  const fusePanelGlow = isSelected ? '#93c5fd' : 'none'
  const fuseBody = '#ffffff'
  const fuseCorePlate = '#f8fafc'
  const fuseEndCap = '#94a3b8'
  const fuseWire = isBlown ? '#ef4444' : '#f59e0b'

  return (
    <g>
      {isSelected ? (
        <rect
          x={x - 4}
          y={y - 4}
          width={60}
          height={34}
          rx={12}
          fill="none"
          stroke={fusePanelGlow}
          strokeWidth={3}
          opacity={0.55}
        />
      ) : null}
      <rect
        x={x}
        y={y}
        width={52}
        height={26}
        rx={9}
        fill={fuseBody}
        stroke={isSelected ? '#60a5fa' : '#d1d5db'}
        strokeWidth={isSelected ? 1.8 : 1.2}
      />
      <rect
        x={x + 4}
        y={y + 4}
        width={44}
        height={18}
        rx={7}
        fill={fuseCorePlate}
        stroke="#e5e7eb"
        strokeWidth={0.9}
      />
      <rect x={x + 10} y={y + 9} width={5} height={8} rx={2.5} fill={fuseEndCap} />
      <rect x={x + 37} y={y + 9} width={5} height={8} rx={2.5} fill={fuseEndCap} />
      <rect x={x + 16} y={y + 8.5} width={20} height={9} rx={4.5} fill="#ffffff" stroke="#cbd5e1" strokeWidth={0.8} />
      {isBlown ? (
        <>
          <path d={`M${x + 19} ${y + 13} H${x + 24}`} stroke={fuseWire} strokeWidth={1.8} strokeLinecap="round" />
          <path d={`M${x + 28} ${y + 13} H${x + 33}`} stroke={fuseWire} strokeWidth={1.8} strokeLinecap="round" />
          <path d={`M${x + 24} ${y + 12} L${x + 28} ${y + 14}`} stroke={fuseWire} strokeWidth={1.8} strokeLinecap="round" />
        </>
      ) : (
        <path d={`M${x + 19} ${y + 13} H${x + 33}`} stroke={fuseWire} strokeWidth={1.8} strokeLinecap="round" />
      )}
      <text x={x + 26} y={y + 40} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
    </g>
  )
}

export function renderCeilingLightPanel(x: number, y: number, name: string, isLit: boolean, isSelected: boolean) {
  const lightPanelGlow = isSelected ? '#93c5fd' : 'none'
  const lightHalo = isLit ? '#fde68a' : 'none'
  const lightShell = isLit ? '#fffef5' : '#f8fafc'
  const lightCore = isLit ? '#fef3c7' : '#e5e7eb'

  return (
    <g>
      {isLit ? (
        <circle
          cx={x + 25}
          cy={y + 20}
          r={22}
          fill={lightHalo}
          opacity={0.35}
        />
      ) : null}
      {isSelected ? (
        <circle
          cx={x + 25}
          cy={y + 20}
          r={24}
          fill="none"
          stroke={lightPanelGlow}
          strokeWidth={3}
          opacity={0.55}
        />
      ) : null}
      <circle
        cx={x + 25}
        cy={y + 20}
        r={17}
        fill={lightShell}
        stroke={isSelected ? '#60a5fa' : '#cbd5e1'}
        strokeWidth={isSelected ? 1.8 : 1.2}
      />
      <circle
        cx={x + 25}
        cy={y + 20}
        r={11}
        fill={lightCore}
        stroke={isLit ? '#fcd34d' : '#d1d5db'}
        strokeWidth={0.9}
        opacity={0.95}
      />
      <circle
        cx={x + 25}
        cy={y + 20}
        r={5}
        fill={isLit ? '#fff7d6' : '#f8fafc'}
        opacity={0.9}
      />
      <path
        d={`M${x + 15} ${y + 11} Q${x + 25} ${y + 6} ${x + 35} ${y + 11}`}
        fill="none"
        stroke={isLit ? '#ffffff' : '#e5e7eb'}
        strokeWidth={1.4}
        strokeLinecap="round"
        opacity={0.9}
      />
      <text x={x + 25} y={y + 50} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
    </g>
  )
}

export function renderPowerPanel(x: number, y: number, name: string, isSelected: boolean) {
  const powerPanelGlow = isSelected ? '#93c5fd' : 'none'
  const powerShell = '#f8fafc'
  const powerInputWindow = '#ffffff'
  const powerFeedAccent = '#ef4444'

  return (
    <g>
      {isSelected ? (
        <rect
          x={x - 4}
          y={y - 4}
          width={68}
          height={50}
          rx={12}
          fill="none"
          stroke={powerPanelGlow}
          strokeWidth={3}
          opacity={0.55}
        />
      ) : null}
      <rect
        x={x}
        y={y}
        width={60}
        height={42}
        rx={10}
        fill={powerShell}
        stroke={isSelected ? '#60a5fa' : '#cbd5e1'}
        strokeWidth={isSelected ? 1.8 : 1.2}
      />
      <rect x={x + 6} y={y + 5} width={48} height={6} rx={3} fill={powerFeedAccent} />
      <rect
        x={x + 11}
        y={y + 14}
        width={38}
        height={16}
        rx={5}
        fill={powerInputWindow}
        stroke="#d1d5db"
        strokeWidth={0.9}
      />
      <rect x={x + 16} y={y + 18} width={8} height={8} rx={2.5} fill="#fca5a5" opacity={0.9} />
      <rect x={x + 36} y={y + 18} width={8} height={8} rx={2.5} fill="#bfdbfe" opacity={0.9} />
      <path d={`M${x + 25} ${y + 22} H${x + 35}`} stroke="#94a3b8" strokeWidth={1.6} strokeLinecap="round" />
      <text x={x + 30} y={y + 57} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
    </g>
  )
}

export function renderAppliancePanel(type: ComponentType, x: number, y: number, name: string, isSelected: boolean) {
  const appliancePanelGlow = isSelected ? '#93c5fd' : 'none'
  const applianceBodyShell = '#ffffff'

  if (type === 'tv') {
    return (
      <g>
        {isSelected ? (
          <rect
            x={x - 4}
            y={y - 4}
            width={68}
            height={56}
            rx={12}
            fill="none"
            stroke={appliancePanelGlow}
            strokeWidth={3}
            opacity={0.55}
          />
        ) : null}
        <rect
          x={x + 10}
          y={y + 8}
          width={40}
          height={26}
          rx={4}
          fill={applianceBodyShell}
          stroke={isSelected ? '#60a5fa' : '#94a3b8'}
          strokeWidth={isSelected ? 1.8 : 1.1}
        />
        {renderApplianceIcon(type, x, y)}
        <text x={x + 30} y={y + 50} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
      </g>
    )
  }

  if (type === 'air_conditioner') {
    return (
      <g>
        {isSelected ? (
          <rect
            x={x - 4}
            y={y + 2}
            width={68}
            height={38}
            rx={12}
            fill="none"
            stroke={appliancePanelGlow}
            strokeWidth={3}
            opacity={0.55}
          />
        ) : null}
        <rect
          x={x + 10}
          y={y + 9}
          width={40}
          height={15}
          rx={5}
          fill={applianceBodyShell}
          stroke={isSelected ? '#60a5fa' : '#cbd5e1'}
          strokeWidth={isSelected ? 1.8 : 1.1}
        />
        {renderApplianceIcon(type, x, y)}
        <text x={x + 30} y={y + 40} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
      </g>
    )
  }

  if (type === 'water_heater') {
    return (
      <g>
        {isSelected ? (
          <rect
            x={x + 14}
            y={y + 2}
            width={32}
            height={44}
            rx={14}
            fill="none"
            stroke={appliancePanelGlow}
            strokeWidth={3}
            opacity={0.55}
          />
        ) : null}
        <rect
          x={x + 18}
          y={y + 6}
          width={24}
          height={34}
          rx={10}
          fill={applianceBodyShell}
          stroke={isSelected ? '#60a5fa' : '#cbd5e1'}
          strokeWidth={isSelected ? 1.8 : 1.1}
        />
        {renderApplianceIcon(type, x, y)}
        <text x={x + 30} y={y + 55} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
      </g>
    )
  }

  return (
    <g>
      {isSelected ? (
        <rect
          x={x - 4}
          y={y - 4}
          width={68}
          height={56}
          rx={12}
          fill="none"
          stroke={appliancePanelGlow}
          strokeWidth={3}
          opacity={0.55}
        />
      ) : null}
      <rect
        x={x + 14}
        y={y + 6}
        width={32}
        height={36}
        rx={type === 'refrigerator' ? 3 : 4}
        fill={applianceBodyShell}
        stroke={isSelected ? '#60a5fa' : '#cbd5e1'}
        strokeWidth={isSelected ? 1.8 : 1.1}
      />
      {renderApplianceIcon(type, x, y)}
      <text x={x + 30} y={y + 57} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
    </g>
  )
}

export function renderResistorPanel(x: number, y: number, name: string, isSelected: boolean) {
  const resistorPanelGlow = isSelected ? '#93c5fd' : 'none'
  const resistorBody = '#fffaf0'
  const resistorCore = '#f3e8d2'

  return (
    <g>
      {isSelected ? (
        <rect
          x={x - 4}
          y={y - 4}
          width={58}
          height={38}
          rx={12}
          fill="none"
          stroke={resistorPanelGlow}
          strokeWidth={3}
          opacity={0.55}
        />
      ) : null}
      <rect
        x={x}
        y={y}
        width={50}
        height={30}
        rx={8}
        fill={resistorBody}
        stroke={isSelected ? '#60a5fa' : '#d6c7a8'}
        strokeWidth={isSelected ? 1.8 : 1.1}
      />
      <rect
        x={x + 7}
        y={y + 7}
        width={36}
        height={16}
        rx={5}
        fill={resistorCore}
        stroke="#d4b483"
        strokeWidth={0.9}
      />
      <rect x={x + 14} y={y + 8.2} width={2.2} height={13.6} rx={1.1} fill="#a16207" opacity={0.85} />
      <rect x={x + 20.5} y={y + 8.2} width={2.2} height={13.6} rx={1.1} fill="#b45309" opacity={0.85} />
      <rect x={x + 27} y={y + 8.2} width={2.2} height={13.6} rx={1.1} fill="#16a34a" opacity={0.8} />
      <rect x={x + 33.5} y={y + 8.2} width={2.2} height={13.6} rx={1.1} fill="#7c3aed" opacity={0.8} />
      <text x={x + 25} y={y + 42} textAnchor="middle" fill={COMPONENT_LABEL_COLOR} fontSize={COMPONENT_LABEL_FONT_SIZE}>{name}</text>
    </g>
  )
}
