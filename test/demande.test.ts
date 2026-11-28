import { describe, expect, it } from 'vitest'
import { type Demande, validateDemande } from '../shared/utils/demande'

const valid: Demande = {
  pour: 'proche',
  nom: 'Marie Tremblay',
  courriel: 'marie@exemple.com',
  telephone: '',
  lieu: 'À domicile',
  municipalite: 'Clermont',
  message: '',
  consentement: true,
  site_web: ''
}

const errorsFor = (changes: Partial<Demande>) => validateDemande({ ...valid, ...changes })

describe('validateDemande', () => {
  it('accepts a complete request', () => {
    expect(errorsFor({})).toEqual({})
  })

  it('lists every error of an empty form, in the order of the fields', () => {
    const errors = validateDemande({ pour: '', nom: '', courriel: '', telephone: '', lieu: '', municipalite: '', message: '', consentement: false, site_web: '' })
    expect(errors).toEqual({
      pour: 'Indiquez si le massage est pour vous ou pour un proche.',
      nom: 'Indiquez votre nom.',
      joindre: 'Indiquez un courriel ou un numéro de téléphone.',
      lieu: 'Choisissez le lieu du soin.',
      municipalite: 'Indiquez la municipalité.',
      consentement: 'Cochez cette case pour que je puisse répondre à votre demande.'
    })
    expect(Object.keys(errors)).toEqual(['pour', 'nom', 'joindre', 'lieu', 'municipalite', 'consentement'])
  })

  it('requires who the massage is for', () => {
    expect(errorsFor({ pour: '' })).toHaveProperty('pour')
    expect(errorsFor({ pour: 'moi' })).toEqual({})
  })

  it('limits the message to 1000 characters', () => {
    expect(errorsFor({ message: 'x'.repeat(1000) })).toEqual({})
    expect(errorsFor({ message: 'x'.repeat(1001) })).toEqual({ message: '1 000 caractères maximum.' })
  })

  it('requires a name that is not only spaces', () => {
    expect(errorsFor({ nom: '   ' })).toHaveProperty('nom')
  })

  it('requires an email or a phone number', () => {
    expect(errorsFor({ courriel: ' ', telephone: ' ' })).toEqual({ joindre: 'Indiquez un courriel ou un numéro de téléphone.' })
    expect(errorsFor({ courriel: '', telephone: '418-790-1294' })).toEqual({})
  })

  it('checks the email format when an email is given', () => {
    for (const courriel of ['marie', 'marie@exemple', 'marie @exemple.com', '@exemple.com']) {
      expect(errorsFor({ courriel }), courriel).toEqual({ courriel: 'Vérifiez l’adresse courriel (exemple : nom@exemple.com).' })
    }
    expect(errorsFor({ courriel: '  marie@exemple.com  ' })).toEqual({})
  })

  it('accepts a phone number of 10 digits, or 11 starting with 1', () => {
    for (const telephone of ['4187901294', '418-790-1294', '(418) 790-1294', '1 418 790-1294', '+1-418-790-1294']) {
      expect(errorsFor({ courriel: '', telephone }), telephone).toEqual({})
    }
  })

  it('rejects any other phone number', () => {
    for (const telephone of ['790-1294', '41879012945', '2-418-790-1294', '418-790-12945', 'abc']) {
      expect(errorsFor({ courriel: '', telephone }), telephone).toEqual({ telephone: 'Vérifiez le numéro de téléphone (10 chiffres).' })
    }
  })

  it('checks the email and the phone number separately when both are given', () => {
    expect(errorsFor({ courriel: 'marie', telephone: '790-1294' })).toEqual({
      courriel: 'Vérifiez l’adresse courriel (exemple : nom@exemple.com).',
      telephone: 'Vérifiez le numéro de téléphone (10 chiffres).'
    })
  })

  it('requires the place of the massage', () => {
    expect(errorsFor({ lieu: '' })).toHaveProperty('lieu')
  })

  it('requires a municipality that is not only spaces', () => {
    expect(errorsFor({ municipalite: ' ' })).toHaveProperty('municipalite')
  })

  it('requires the consent', () => {
    expect(errorsFor({ consentement: false })).toHaveProperty('consentement')
  })

  it('leaves the optional message and the honeypot to the caller', () => {
    expect(errorsFor({ message: '', site_web: 'https://spam.example' })).toEqual({})
  })
})
