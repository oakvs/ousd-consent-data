import { describe, expect, it } from 'vitest'

import { USER_AGENT } from '../legistar/client'

describe('Legistar User-Agent', () => {
  // Since December 2026 Legistar's edge answers 403 to any request whose
  // User-Agent holds a URL with a scheme ("https://…"). Name the site without one.
  it('names the tracker and its site without a URL scheme', () => {
    expect(USER_AGENT).toMatch(/^oakvs-consent-tracker\/\d/)
    expect(USER_AGENT).toContain('/consent-tracker/about')
    expect(USER_AGENT).not.toContain('://')
  })
})
