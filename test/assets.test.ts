import * as cheerio from 'cheerio'
import { readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'
import { allOutputFiles, OUTPUT_DIR } from './helpers/output'

const files = allOutputFiles()
const textOf = (extensions: string[]) => files
  .filter(file => extensions.some(extension => file.endsWith(extension)))
  .map(file => readFileSync(file, 'utf8'))
  .join('\n')

const fontFaces = (css: string) => [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)].map(match => match[1]!)

function coversCodePoint(unicodeRange: string, codePoint: number): boolean {
  return unicodeRange.split(',').some((part) => {
    const [start, end] = part.trim().replace(/^U\+/i, '').split('-').map(hex => Number.parseInt(hex, 16))
    return codePoint >= start! && codePoint <= (end ?? start!)
  })
}

describe('fonts', () => {
  const css = textOf(['.css', '.html'])

  it('self-hosts Lora and Sofia', () => {
    const faces = fontFaces(css)
    expect(faces.some(face => /font-family:\s*["']?Lora["']?\s*;/.test(face))).toBe(true)
    expect(faces.some(face => /font-family:\s*["']?Sofia["']?\s*;/.test(face))).toBe(true)
    expect(files.some(file => relative(OUTPUT_DIR, file).startsWith('_fonts/') && file.endsWith('.woff2'))).toBe(true)
  })

  it('self-hosts Literata and Inter', () => {
    const faces = fontFaces(css)
    expect(faces.some(face => /font-family:\s*["']?Literata["']?\s*;/.test(face) && /url\(\.\.\/_fonts\//.test(face))).toBe(true)
    expect(faces.some(face => /font-family:\s*["']?Inter["']?\s*;/.test(face) && /url\(\.\.\/_fonts\//.test(face))).toBe(true)
  })

  it('covers latin-ext glyphs such as ĉ with Lora', () => {
    const lora = fontFaces(css).filter(face => /font-family:\s*["']?Lora["']?\s*;/.test(face) && /font-style:\s*normal/.test(face))
    expect(lora.some((face) => {
      const range = /unicode-range:\s*([^;]+)/.exec(face)
      return range ? coversCodePoint(range[1]!, 0x109) : false
    })).toBe(true)
  })
})

describe('third-party assets', () => {
  it('loads nothing from Google Fonts or jsDelivr', () => {
    expect(textOf(['.html', '.css', '.js'])).not.toMatch(/fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net/)
  })

  it('loads Cloudflare Turnstile on the request page only', () => {
    // A page reaches a script through its HTML or the chunks it loads up front; dynamically imported page chunks only run on their own route.
    const loadedText = (page: string) => {
      const $ = cheerio.load(readFileSync(page, 'utf8'))
      const scripts = [
        ...$('script[src^="/"]').map((_, el) => $(el).attr('src')).get(),
        ...$('link[rel="modulepreload"][href^="/"]').map((_, el) => $(el).attr('href')).get()
      ]
      return [$.html(), ...scripts.map(src => readFileSync(join(OUTPUT_DIR, src), 'utf8'))]
    }
    const pages = files.filter(file => file.endsWith('.html'))
    expect(loadedText(join(OUTPUT_DIR, 'index.html')).length).toBeGreaterThan(1)
    const loading = pages.filter(page => loadedText(page).some(text => text.includes('challenges.cloudflare.com')))
    expect(loading.map(page => relative(OUTPUT_DIR, page))).toEqual(['demande-de-massage/index.html'])
  })
})
