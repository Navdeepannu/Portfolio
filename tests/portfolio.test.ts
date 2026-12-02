import { describe, expect, test } from 'bun:test'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { explorations, profile, projects, searchGroups } from '../src/content/portfolio'

describe('portfolio content', () => {
  test('uses unique names and approved local previews', () => {
    expect(new Set(projects.map((project) => project.name)).size).toBe(projects.length)
    for (const item of [
      ...projects.flatMap((p) => (p.preview ? [p.preview] : [])),
      ...explorations,
    ]) {
      expect(existsSync(join(process.cwd(), 'public', item.src))).toBe(true)
      expect(item.alt.length).toBeGreaterThan(10)
    }
  })
  test('only exposes real destinations in the command menu', () => {
    const links = searchGroups.flatMap((group) => group.items)
    expect(new Set(links.map((link) => link.id)).size).toBe(links.length)
    expect(links.every((link) => /^(https:\/\/|mailto:|\/resume\/)/.test(link.href))).toBe(true)
    expect(links.find((link) => link.id === 'github')?.href).toBe(profile.github)
  })
  test('links to the independent NavUI domain', () => {
    expect(new URL(projects[0].href!).hostname).toBe('www.navui.dev')
    expect(existsSync(join(process.cwd(), 'public', profile.resume))).toBe(true)
  })
})
