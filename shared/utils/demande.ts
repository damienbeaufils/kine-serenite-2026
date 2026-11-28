// form-backend/Code.gs repeats these rules by hand (change both together) and also checks the pour and lieu values and caps field lengths.

export interface Demande {
  pour: string
  nom: string
  courriel: string
  telephone: string
  lieu: string
  municipalite: string
  message: string
  consentement: boolean
  site_web: string
}

export type DemandeErrors = Partial<Record<'pour' | 'nom' | 'joindre' | 'courriel' | 'telephone' | 'lieu' | 'municipalite' | 'message' | 'consentement', string>>

export const MESSAGE_MAX = 1000

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Keys are added in the order of the fields on the page, so the first key is the first field to fix.
export function validateDemande(fields: Demande): DemandeErrors {
  const errors: DemandeErrors = {}
  const courriel = fields.courriel.trim()
  const telephone = fields.telephone.trim()
  const digits = telephone.replace(/\D/g, '')

  if (!fields.pour) errors.pour = 'Indiquez si le massage est pour vous ou pour un proche.'
  if (!fields.nom.trim()) errors.nom = 'Indiquez votre nom.'
  if (!courriel && !telephone) {
    errors.joindre = 'Indiquez un courriel ou un numéro de téléphone.'
  } else {
    if (courriel && !EMAIL_PATTERN.test(courriel)) errors.courriel = 'Vérifiez l’adresse courriel (exemple : nom@exemple.com).'
    if (telephone && !(digits.length === 10 || (digits.length === 11 && digits.startsWith('1')))) {
      errors.telephone = 'Vérifiez le numéro de téléphone (10 chiffres).'
    }
  }
  if (!fields.lieu) errors.lieu = 'Choisissez le lieu du soin.'
  if (!fields.municipalite.trim()) errors.municipalite = 'Indiquez la municipalité.'
  // The textarea's maxlength prevents this in the page.
  if (fields.message.trim().length > MESSAGE_MAX) errors.message = '1 000 caractères maximum.'
  if (!fields.consentement) errors.consentement = 'Cochez cette case pour que je puisse répondre à votre demande.'
  return errors
}
