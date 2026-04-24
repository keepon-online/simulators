import React from 'react'
import type { ComponentType } from '@/types'

interface ComponentItem {
  type: ComponentType
  name: string
  icon: React.ReactNode
  tag?: string
}

function renderPowerIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="16" height="14" rx="3.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
      <rect x="6" y="6" width="12" height="2.4" rx="1.2" fill="#ef4444" />
      <rect x="8" y="10" width="8" height="4.8" rx="1.8" fill="#ffffff" stroke="#d1d5db" strokeWidth="0.9" />
      <rect x="9.2" y="11.1" width="1.8" height="2.6" rx="0.9" fill="#fca5a5" />
      <rect x="13" y="11.1" width="1.8" height="2.6" rx="0.9" fill="#bfdbfe" />
      <path d="M11.2 12.4h1.6" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M10 18.5h4" stroke="#94a3b8" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function renderSwitchIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="4.5" width="14" height="15" rx="3.5" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.2" />
      <rect x="7" y="6.5" width="10" height="11" rx="2.5" fill="#f8fafc" stroke="#e5e7eb" strokeWidth="0.9" />
      <rect x="8.4" y="7.8" width="7.2" height="8.3" rx="2.2" fill="#fefefe" stroke="#cbd5e1" strokeWidth="0.8" />
      <path d="M9.4 9.4h5.2" stroke="#ffffff" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M9.6 14.2h4.8" stroke="#cbd5e1" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function renderDualSwitchIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4.5" y="5" width="15" height="14" rx="3.5" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.2" />
      <rect x="6.4" y="6.8" width="11.2" height="10.4" rx="2.8" fill="#f8fafc" stroke="#e5e7eb" strokeWidth="0.9" />
      <rect x="7.4" y="7.8" width="4.1" height="8" rx="1.8" fill="#fefefe" stroke="#cbd5e1" strokeWidth="0.75" />
      <rect x="12.5" y="8.4" width="4.1" height="8" rx="1.8" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.75" />
      <line x1="12" y1="8.2" x2="12" y2="15.8" stroke="#e5e7eb" strokeWidth="0.9" />
    </svg>
  )
}

function renderLightIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.2" fill="#fffef5" stroke="#d1d5db" strokeWidth="1.1" />
      <circle cx="12" cy="12" r="5.1" fill="#fef3c7" stroke="#fcd34d" strokeWidth="0.8" />
      <circle cx="12" cy="12" r="2.3" fill="#fff7d6" />
      <path d="M7.6 8.3Q12 6.3 16.4 8.3" fill="none" stroke="#ffffff" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

function renderTwoPinOutletIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="6" width="14" height="12" rx="3.2" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.1" />
      <rect x="6.8" y="7.8" width="10.4" height="8.4" rx="2.6" fill="#f8fafc" stroke="#e5e7eb" strokeWidth="0.8" />
      <rect x="9.1" y="10" width="1.6" height="4" rx="0.8" fill="#6b7280" />
      <rect x="13.3" y="10" width="1.6" height="4" rx="0.8" fill="#6b7280" />
    </svg>
  )
}

function renderThreePinOutletIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="4.5" width="14" height="15" rx="3.4" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.1" />
      <rect x="6.8" y="6.3" width="10.4" height="11.4" rx="2.6" fill="#f8fafc" stroke="#e5e7eb" strokeWidth="0.8" />
      <path d="M12 8l-2 2.7h4L12 8z" fill="#9ca3af" />
      <rect x="9.2" y="11" width="1.6" height="3.7" rx="0.8" fill="#6b7280" />
      <rect x="13.2" y="11" width="1.6" height="3.7" rx="0.8" fill="#6b7280" />
    </svg>
  )
}

function renderFiveHoleOutletIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="4.5" width="14" height="15" rx="3.4" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.1" />
      <rect x="6.8" y="6.3" width="10.4" height="11.4" rx="2.6" fill="#f8fafc" stroke="#e5e7eb" strokeWidth="0.8" />
      <path d="M12 7.6l-1.8 2.2h3.6L12 7.6z" fill="#9ca3af" />
      <rect x="8.4" y="9.5" width="1.5" height="2.6" rx="0.75" fill="#9ca3af" />
      <rect x="14.1" y="9.5" width="1.5" height="2.6" rx="0.75" fill="#9ca3af" />
      <rect x="8.3" y="12.7" width="1.5" height="3.6" rx="0.75" fill="#6b7280" />
      <rect x="14.2" y="12.7" width="1.5" height="3.6" rx="0.75" fill="#6b7280" />
    </svg>
  )
}

function renderBreakerIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="7" y="3.5" width="10" height="17" rx="2.6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.1" />
      <rect x="7.8" y="4.6" width="8.4" height="2.2" rx="1.1" fill="#e5e7eb" />
      <rect x="7.8" y="17.2" width="8.4" height="2.2" rx="1.1" fill="#e5e7eb" />
      <rect x="9.1" y="8.2" width="5.8" height="5.2" rx="1.7" fill="#ffffff" stroke="#d1d5db" strokeWidth="0.8" />
      <rect x="10.3" y="9" width="3.4" height="2.8" rx="1.1" fill="#94a3b8" />
      <rect x="10" y="13.8" width="4" height="1.2" rx="0.6" fill="#dbeafe" />
    </svg>
  )
}

function renderFuseIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4.5" y="7" width="15" height="10" rx="3.2" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.1" />
      <rect x="6.2" y="8.6" width="11.6" height="6.8" rx="2.4" fill="#f8fafc" stroke="#e5e7eb" strokeWidth="0.8" />
      <rect x="7.8" y="10" width="1.8" height="3.2" rx="0.9" fill="#94a3b8" />
      <rect x="14.4" y="10" width="1.8" height="3.2" rx="0.9" fill="#94a3b8" />
      <rect x="10" y="9.8" width="4" height="3.6" rx="1.8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.7" />
      <path d="M10.9 11.6h2.2" stroke="#f59e0b" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M13.2 11.3l0.8 0.6" stroke="#f59e0b" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

function renderResistorIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4.5" y="7" width="15" height="10" rx="3" fill="#fffaf0" stroke="#d6c7a8" strokeWidth="1.1" />
      <rect x="6.5" y="8.8" width="11" height="6.4" rx="2" fill="#f3e8d2" stroke="#d4b483" strokeWidth="0.8" />
      <rect x="8.2" y="9.5" width="1.2" height="5" rx="0.6" fill="#a16207" />
      <rect x="10.6" y="9.5" width="1.2" height="5" rx="0.6" fill="#b45309" />
      <rect x="13" y="9.5" width="1.2" height="5" rx="0.6" fill="#16a34a" />
      <rect x="15.4" y="9.5" width="1.2" height="5" rx="0.6" fill="#7c3aed" />
    </svg>
  )
}

function renderWireIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 8h16" stroke="#6b7280" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 12h16" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 16h16" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function renderApplianceIcon(type: ComponentType) {
  switch (type) {
    case 'refrigerator':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="7" y="3" width="10" height="18" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.1" />
          <line x1="7" y1="12" x2="17" y2="12" stroke="#cbd5e1" strokeWidth="0.9" />
          <line x1="15.2" y1="7" x2="15.2" y2="10" stroke="#64748b" strokeWidth="1" strokeLinecap="round" />
          <line x1="15.2" y1="14" x2="15.2" y2="17.5" stroke="#64748b" strokeWidth="1" strokeLinecap="round" />
        </svg>
      )
    case 'air_conditioner':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="6" width="16" height="6" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.1" />
          <line x1="6.5" y1="9" x2="17.5" y2="9" stroke="#94a3b8" strokeWidth="0.9" />
          <path d="M8 15c1 1.2 2 1.6 3 0" stroke="#bfdbfe" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M13 15c1 1.2 2 1.6 3 0" stroke="#bfdbfe" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      )
    case 'tv':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="5" width="16" height="10" rx="2" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.1" />
          <rect x="5.8" y="6.8" width="12.4" height="6.4" rx="1" fill="#111827" />
          <line x1="12" y1="15" x2="12" y2="18" stroke="#94a3b8" strokeWidth="1" />
          <line x1="9" y1="18.5" x2="15" y2="18.5" stroke="#94a3b8" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      )
    case 'washer':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="5" y="4" width="14" height="16" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.1" />
          <circle cx="12" cy="13" r="4.2" fill="#dbeafe" stroke="#94a3b8" strokeWidth="0.9" />
          <circle cx="12" cy="13" r="2" fill="#93c5fd" />
          <circle cx="8.7" cy="8" r="0.8" fill="#64748b" />
          <circle cx="11.7" cy="8" r="0.8" fill="#64748b" />
        </svg>
      )
    case 'water_heater':
      return (
        <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="8" y="3" width="8" height="16" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.1" />
          <path d="M12 8c-1.2 1.2 1.2 2.2 0 3.8" stroke="#f97316" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="10.2" y1="20.2" x2="13.8" y2="20.2" stroke="#94a3b8" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      )
    default:
      return null
  }
}

const basicComponents: ComponentItem[] = [
  {
    type: 'power',
    name: '电源',
    icon: renderPowerIcon(),
  },
  {
    type: 'switch',
    name: '开关',
    icon: renderSwitchIcon(),
  },
  {
    type: 'dual_switch',
    name: '双联双控',
    icon: renderDualSwitchIcon(),
  },
  {
    type: 'light',
    name: '灯具',
    icon: renderLightIcon(),
  },
  {
    type: 'outlet',
    name: '二孔插座',
    icon: renderTwoPinOutletIcon(),
  },
  {
    type: 'outlet_3pin',
    name: '三孔插座',
    icon: renderThreePinOutletIcon(),
  },
  {
    type: 'outlet_5hole',
    name: '五孔插座',
    icon: renderFiveHoleOutletIcon(),
  },
  {
    type: 'circuit_breaker',
    name: '断路器',
    icon: renderBreakerIcon(),
  },
  {
    type: 'fuse',
    name: '保险丝',
    icon: renderFuseIcon(),
  },
  {
    type: 'wire',
    name: '导线',
    icon: renderWireIcon(),
  },
]

const applianceComponents: ComponentItem[] = [
  {
    type: 'refrigerator',
    name: '冰箱',
    icon: renderApplianceIcon('refrigerator'),
  },
  {
    type: 'air_conditioner',
    name: '空调',
    icon: renderApplianceIcon('air_conditioner'),
  },
  {
    type: 'tv',
    name: '电视',
    icon: renderApplianceIcon('tv'),
  },
  {
    type: 'washer',
    name: '洗衣机',
    icon: renderApplianceIcon('washer'),
  },
  {
    type: 'water_heater',
    name: '热水器',
    icon: renderApplianceIcon('water_heater'),
  },
]

const teachingLoadComponents: ComponentItem[] = [
  {
    type: 'resistor',
    name: '电阻',
    icon: renderResistorIcon(),
  },
]

interface SidebarProps {
  onDragStart?: (type: ComponentType) => void
}

export function Sidebar({ onDragStart }: SidebarProps) {
  const handleDragStart = (e: React.DragEvent, type: ComponentType) => {
    e.dataTransfer.setData('componentType', type)
    e.dataTransfer.effectAllowed = 'copy'
    onDragStart?.(type)
  }

  const sections: Array<{ title: string; items: ComponentItem[]; hoverClass: string; iconClass: string }> = [
    {
      title: '配电保护',
      items: basicComponents
        .filter((item) => ['power', 'circuit_breaker', 'fuse', 'wire'].includes(item.type))
        .map((item) => (item.type === 'circuit_breaker' ? { ...item, tag: 'C16' } : item)),
      hoverClass: 'hover:border-circuit-switch',
      iconClass: 'text-circuit-switch',
    },
    {
      title: '开关照明',
      items: basicComponents.filter((item) => ['switch', 'dual_switch', 'light'].includes(item.type)),
      hoverClass: 'hover:border-circuit-switch',
      iconClass: 'text-circuit-switch',
    },
    {
      title: '插座回路',
      items: basicComponents
        .filter((item) => ['outlet', 'outlet_3pin', 'outlet_5hole'].includes(item.type))
        .map((item) => (item.type === 'outlet_5hole' ? { ...item, tag: '30mA' } : item)),
      hoverClass: 'hover:border-circuit-switch',
      iconClass: 'text-circuit-switch',
    },
    {
      title: '教学负载',
      items: teachingLoadComponents,
      hoverClass: 'hover:border-circuit-switch',
      iconClass: 'text-circuit-switch',
    },
    {
      title: '常见家电',
      items: applianceComponents,
      hoverClass: 'hover:border-circuit-light',
      iconClass: 'text-circuit-light',
    },
  ]

  return (
    <aside className="w-64 bg-gray-50 border-r border-gray-200 flex flex-col h-full">
      <div className="p-3.5 border-b border-gray-200">
        <h2 className="text-sm font-semibold text-gray-800 tracking-wide">元件库</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {sections.map((section, index) => (
          <div key={section.title} className={index === 0 ? 'p-3.5' : 'p-3.5 pt-0'}>
            <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-2.5">{section.title}</h3>
            <div className="grid grid-cols-2 gap-2.5">
              {section.items.map((item) => (
                <div
                  key={item.type}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item.type)}
                  className={`flex min-h-24 flex-col items-center justify-center rounded-lg border border-gray-300 bg-white px-2.5 py-2 cursor-move ${section.hoverClass} hover:shadow-sm transition-all`}
                >
                  <div className={`${section.iconClass} mb-1.5`}>{item.icon}</div>
                  <span className="text-[13px] font-medium text-gray-700 leading-snug text-center">{item.name}</span>
                  {item.tag ? <span className="mt-1 rounded bg-gray-100 px-1.5 py-0.5 text-[11px] font-semibold text-gray-600">{item.tag}</span> : null}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="px-3.5 pb-3.5 pt-1">
          <div className="rounded-lg border border-gray-200 bg-white px-3 py-2.5">
            <p className="text-[11px] font-semibold text-gray-500">接线提示</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px]">
              <span className="rounded bg-red-50 px-1.5 py-0.5 text-red-600">◆L 火线</span>
              <span className="rounded bg-blue-50 px-1.5 py-0.5 text-blue-600">●N 零线</span>
              <span className="rounded bg-green-50 px-1.5 py-0.5 text-green-600">■E 地线</span>
            </div>
            <p className="mt-2 text-[11px] leading-snug text-gray-600">
              误接线时会提示错因与修复动作，请按“同类端子相连”修正后继续。
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
