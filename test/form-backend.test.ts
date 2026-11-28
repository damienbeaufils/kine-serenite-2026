import { readFileSync } from 'node:fs'
import { createContext, runInContext } from 'node:vm'
import { beforeEach, describe, expect, it } from 'vitest'

const CODE = readFileSync(new URL('../form-backend/Code.gs', import.meta.url), 'utf8')

const valid = {
  pour: 'proche',
  nom: 'Marie Tremblay',
  courriel: 'marie@exemple.com',
  telephone: '',
  lieu: 'À domicile',
  municipalite: 'Clermont',
  message: 'Bonjour',
  consentement: true,
  site_web: '',
  turnstile: 'token'
}

interface Sent { to: string, subject: string, body: string, options: { replyTo?: string } }

let sent: Sent[]
let fetches: { url: string, options: { payload: Record<string, string> } }[]
let logged: unknown[][]
let siteverify: () => unknown
let mailError: Error | null

function post(body: unknown): { ok: boolean, error?: string } {
  const sandbox = {
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (key: string) => ({ RECIPIENT: 'virginie@exemple.com', TURNSTILE_SECRET: 'secret', ALLOWED_HOSTNAMES: 'kine-serenite.ca, kine-serenite-apercu.pages.dev' })[key]
      })
    },
    UrlFetchApp: {
      fetch: (url: string, options: { payload: Record<string, string> }) => {
        fetches.push({ url, options })
        return { getContentText: () => JSON.stringify(siteverify()) }
      }
    },
    MailApp: {
      sendEmail: (to: string, subject: string, body: string, options: Sent['options']) => {
        if (mailError) throw mailError
        sent.push({ to, subject, body, options })
      }
    },
    ContentService: {
      MimeType: { JSON: 'json' },
      createTextOutput: (text: string) => ({ setMimeType: () => text })
    },
    console: { log: (...a: unknown[]) => logged.push(a), error: (...a: unknown[]) => logged.push(a), warn: (...a: unknown[]) => logged.push(a) },
    Logger: { log: (...a: unknown[]) => logged.push(a) }
  }
  const context = createContext(sandbox)
  runInContext(CODE, context)
  const contents = typeof body === 'string' ? body : JSON.stringify(body)
  const out = runInContext('doPost', context)({ postData: { contents } })
  return JSON.parse(out)
}

beforeEach(() => {
  sent = []
  fetches = []
  logged = []
  mailError = null
  siteverify = () => ({ success: true, hostname: 'kine-serenite.ca' })
})

describe('form backend doPost', () => {
  it('sends one email for a valid request', () => {
    expect(post(valid)).toEqual({ ok: true })
    expect(sent).toHaveLength(1)
    expect(sent[0]).toMatchObject({ to: 'virginie@exemple.com', subject: 'Nouvelle demande de massage adapté', options: { replyTo: 'marie@exemple.com' } })
    expect(sent[0]!.body.split('\n')).toEqual([
      'Pour : Un proche',
      'Nom : Marie Tremblay',
      'Courriel : marie@exemple.com',
      'Téléphone : (non fourni)',
      'Lieu du soin : À domicile',
      'Municipalité : Clermont',
      'Message : Bonjour'
    ])
    expect(fetches[0]).toMatchObject({
      url: 'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      options: { payload: { secret: 'secret', response: 'token' } }
    })
  })

  it('accepts a phone number alone and sets no Reply-To', () => {
    expect(post({ ...valid, courriel: '', telephone: '418 790-1294' })).toEqual({ ok: true })
    expect(sent[0]!.options.replyTo).toBeUndefined()
    expect(sent[0]!.body).toContain('Téléphone : 418 790-1294')
  })

  it('accepts the preview hostname', () => {
    siteverify = () => ({ success: true, hostname: 'kine-serenite-apercu.pages.dev' })
    expect(post(valid)).toEqual({ ok: true })
  })

  it.each([
    ['pour', { pour: '' }],
    ['nom', { nom: '  ' }],
    ['courriel and téléphone', { courriel: '', telephone: '' }],
    ['courriel format', { courriel: 'marie@exemple' }],
    ['téléphone format', { telephone: '123' }],
    ['lieu', { lieu: '' }],
    ['municipalité', { municipalite: '' }],
    ['consentement', { consentement: false }],
    ['message too long', { message: 'x'.repeat(1001) }],
    ['field of the wrong type', { nom: 42 }]
  ])('answers validation and sends nothing when %s is invalid', (_name, changes) => {
    expect(post({ ...valid, ...changes })).toEqual({ ok: false, error: 'validation' })
    expect(sent).toHaveLength(0)
  })

  it('answers ok without sending or calling Turnstile when the honeypot is filled', () => {
    expect(post({ ...valid, site_web: 'http://spam' })).toEqual({ ok: true })
    expect(sent).toHaveLength(0)
    expect(fetches).toHaveLength(0)
  })

  it.each([
    ['a failed siteverify', () => ({ 'success': false, 'error-codes': ['invalid-input-response'] })],
    ['a wrong hostname', () => ({ success: true, hostname: 'evil.example' })]
  ])('answers captcha on %s', (_name, response) => {
    siteverify = response
    expect(post(valid)).toEqual({ ok: false, error: 'captcha' })
    expect(sent).toHaveLength(0)
  })

  it('answers captcha without calling Turnstile when the token is missing', () => {
    expect(post({ ...valid, turnstile: '' })).toEqual({ ok: false, error: 'captcha' })
    expect(fetches).toHaveLength(0)
  })

  it.each(['{not json', 'null', '[]'])('answers validation on a malformed body (%s)', (body) => {
    expect(post(body)).toEqual({ ok: false, error: 'validation' })
    expect(sent).toHaveLength(0)
  })

  it('answers server when sending fails', () => {
    mailError = new Error('quota')
    expect(post(valid)).toEqual({ ok: false, error: 'server' })
  })

  it('never logs anything', () => {
    post(valid)
    post({ ...valid, nom: '' })
    mailError = new Error(valid.nom)
    post(valid)
    expect(logged).toEqual([])
  })
})
