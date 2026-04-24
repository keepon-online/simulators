import { describe, expect, it } from 'vitest'
import configSource from '../../vitest.config.ts?raw'

describe('Vitest config', () => {
  it('should exclude nested worktrees from test discovery', () => {
    expect(configSource).toContain("'.worktrees/**'")
  })
})
