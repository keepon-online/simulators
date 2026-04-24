import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import Sidebar from '../components/Layout/Sidebar'
import source from '../components/Layout/Sidebar.tsx?raw'

describe('Sidebar 教学分组展示', () => {
  it('应展示标准教学分组标题与关键标签', () => {
    const html = renderToStaticMarkup(<Sidebar />)

    expect(html).toContain('配电保护')
    expect(html).toContain('开关照明')
    expect(html).toContain('插座回路')
    expect(html).toContain('教学负载')
    expect(html).toContain('常见家电')
    expect(html).toContain('电阻')
    expect(html).toContain('二孔插座')
    expect(html).toContain('三孔插座')
    expect(html).toContain('五孔插座')

    expect(html).toContain('C16')
    expect(html).toContain('30mA')

    expect(html).toContain('w-64')
    expect(html).toContain('min-h-24')
    expect(html).toContain('text-[13px]')

    expect(html.indexOf('二孔插座')).toBeLessThan(html.indexOf('三孔插座'))
    expect(html.indexOf('三孔插座')).toBeLessThan(html.indexOf('五孔插座'))
  })

  it('包含与画布风格一致的侧边栏图标渲染入口', () => {
    expect(source).toContain('renderPowerIcon(')
    expect(source).toContain('renderBreakerIcon(')
    expect(source).toContain('renderResistorIcon(')
    expect(source).toContain('renderApplianceIcon(')
  })
})
