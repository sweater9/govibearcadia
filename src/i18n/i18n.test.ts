import { afterEach, describe, expect, it } from 'vitest'
import { ar } from './ar'
import { en } from './en'
import { hi } from './hi'
import { applyLang, detectLang, format, setLang, translate, translatePlural } from './index'

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()

afterEach(() => {
  localStorage.clear()
  applyLang('en')
})

describe('translations', () => {
  it('every language has every key, no empty strings, and the same placeholders as English', () => {
    for (const [name, table] of [['ar', ar], ['hi', hi]] as const) {
      for (const key of Object.keys(en)) expect(table, name).toHaveProperty([key])
      for (const extra of Object.keys(table).filter((k) => !(k in en))) expect(extra, `${name}: only plural forms may be extra`).toMatch(/\.(zero|one|two|few|many|other)$/)
      for (const key of Object.keys(en) as (keyof typeof en)[]) {
        expect(table[key].trim(), `${name}:${key}`).not.toBe('')
        if (key.endsWith('.one')) continue // singular forms may drop the number ("hour", not "1 hour")
        expect(placeholders(table[key]), `${name}:${key} placeholders`).toEqual(placeholders(en[key]))
      }
    }
  })
  it('Arabic has all the plural forms its rules can ask for', () => {
    for (const n of [1, 2, 3, 11, 100]) expect(translatePlural('ar', 'time.hours', n)).not.toContain('time.hours')
    expect(translatePlural('ar', 'time.hours', 1)).toBe('ساعة')
    expect(translatePlural('ar', 'time.hours', 2)).toBe('ساعتين')
    expect(translatePlural('ar', 'time.hours', 5)).toBe('5 ساعات')
    expect(translatePlural('ar', 'time.hours', 12)).toBe('12 ساعة')
  })
})

describe('translate', () => {
  it('fills placeholders and leaves unknown ones visible', () => {
    expect(format('{n} games, {x}', { n: 56 })).toBe('56 games, {x}')
    expect(translate('en', 'home.lead', { n: 56 })).toContain('56 free games')
  })
  it('keeps the exact English wording the rest of the app and its tests rely on', () => {
    expect(translatePlural('en', 'time.hours', 1)).toBe('1 hour')
    expect(translatePlural('en', 'time.hours', 12)).toBe('12 hours')
    expect(translatePlural('en', 'cont.plays', 1)).toBe('1 play')
    expect(translate('en', 'daily.start')).toBe("Play today's challenge")
  })
})

describe('language choice', () => {
  it('uses the saved choice, then the browser, then English', () => {
    expect(detectLang('hi', ['ar-AE'])).toBe('hi')
    expect(detectLang(null, ['fr-FR', 'ar-AE'])).toBe('ar')
    expect(detectLang('xx', ['fr-FR'])).toBe('en')
  })
  it('sets the page language and direction, and remembers the choice', () => {
    setLang('ar')
    expect(document.documentElement.lang).toBe('ar')
    expect(document.documentElement.dir).toBe('rtl')
    expect(localStorage.getItem('govibearcadia.lang')).toBe('ar')
    setLang('hi')
    expect(document.documentElement.dir).toBe('ltr')
  })
})
