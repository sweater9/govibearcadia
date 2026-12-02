import { useSyncExternalStore } from 'react'
import { ar } from './ar'
import { en, type Key, type Messages } from './en'
import { hi } from './hi'

export type Lang = 'en' | 'ar' | 'hi'
/** `name` is written in the language itself, so people can find theirs. */
export const LANGS: readonly { id: Lang; name: string; dir: 'ltr' | 'rtl' }[] = [
  { id: 'en', name: 'English', dir: 'ltr' },
  { id: 'ar', name: 'العربية', dir: 'rtl' },
  { id: 'hi', name: 'हिन्दी', dir: 'ltr' },
]
const TABLES: Record<Lang, Messages> = { en, ar, hi }
const KEY = 'govibearcadia.lang'
export const isLang = (v: unknown): v is Lang => LANGS.some((l) => l.id === v)

/** Fills {name} placeholders. A placeholder with no value is left visible rather than hidden. */
export function format(text: string, vars: Record<string, string | number> = {}): string {
  return text.replace(/\{(\w+)\}/g, (whole, name: string) => (name in vars ? String(vars[name]) : whole))
}

export function translate(lang: Lang, key: Key, vars?: Record<string, string | number>): string {
  return format(TABLES[lang][key] ?? en[key], vars)
}

/** A count-dependent phrase: picks `<key>.one`, `.two`, `.few`, `.many` or `.other` by the language's own plural rules. */
export function translatePlural(lang: Lang, key: string, n: number, vars: Record<string, string | number> = {}): string {
  const table = TABLES[lang] as Record<string, string>
  const category = new Intl.PluralRules(lang).select(n)
  const text = table[`${key}.${category}`] ?? table[`${key}.other`] ?? (en as Record<string, string>)[`${key}.other`]
  return format(text, { n, ...vars })
}

/** The saved language, else the browser's, else English. */
export function detectLang(saved: string | null, browser: readonly string[]): Lang {
  if (isLang(saved)) return saved
  for (const tag of browser) {
    const base = tag.toLowerCase().split('-')[0]
    if (isLang(base)) return base
  }
  return 'en'
}

let current: Lang = 'en'
const listeners = new Set<() => void>()

export function applyLang(lang: Lang): void {
  current = lang
  document.documentElement.lang = lang
  document.documentElement.dir = LANGS.find((l) => l.id === lang)!.dir
  listeners.forEach((l) => l())
}

export function initLang(): void {
  let saved: string | null = null
  try {
    saved = localStorage.getItem(KEY)
  } catch {
    /* blocked storage: fall back to the browser's language */
  }
  applyLang(detectLang(saved, navigator.languages ?? [navigator.language]))
}

export function setLang(lang: Lang): void {
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    /* the choice just won't persist */
  }
  applyLang(lang)
}

export const getLang = (): Lang => current

/** The current language and its translate functions; components re-render when the language changes. */
export function useT() {
  const lang = useSyncExternalStore((cb) => (listeners.add(cb), () => void listeners.delete(cb)), getLang)
  return {
    lang,
    t: (key: Key, vars?: Record<string, string | number>) => translate(lang, key, vars),
    tn: (key: string, n: number, vars?: Record<string, string | number>) => translatePlural(lang, key, n, vars),
  }
}
