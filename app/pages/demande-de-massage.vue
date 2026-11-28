<script setup lang="ts">
usePageSeo({
  title: 'Demander un massage de répit | Kiné-Sérénité, Charlevoix',
  description: 'Demandez un massage de répit à domicile, en CHSLD ou à l’hôpital, pour vous ou pour un proche, dans Charlevoix. Réponse en général dans les 24 heures.',
  path: '/demande-de-massage/',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    'name': 'Demander un massage de répit',
    'url': `${SITE_URL}/demande-de-massage/`,
    'inLanguage': 'fr-CA',
    'about': { '@type': 'HealthAndBeautyBusiness', 'name': SITE_NAME, 'url': `${SITE_URL}/`, 'telephone': '+1-418-790-1294' }
  }
})

const NBSP = '\u00A0'

const POUR = [
  { value: 'moi', label: 'Moi' },
  { value: 'proche', label: 'Un proche' }
]

const LIEUX = ['À domicile', 'En CHSLD', 'À l’hôpital', 'Sur table, à Clermont', 'Autre']

const STEPS = [
  'Vous m’écrivez ou vous m’appelez.',
  `Je vous réponds, en général dans les 24${NBSP}heures, pour parler de la situation.`,
  'Nous choisissons ensemble le jour, le lieu et la durée du massage.'
]

// Error keys that don't match the id of the field to focus.
const FOCUS_TARGET: Partial<Record<keyof DemandeErrors, string>> = { pour: 'pour-moi', joindre: 'courriel' }

const classes = {
  field: 'flex min-w-0 flex-col gap-1.5',
  label: 'text-[15px] leading-[1.4] font-semibold',
  subLabel: 'text-[15px] leading-[1.4] font-medium',
  help: 'm-0 text-sm leading-normal text-texte-2',
  control: 'min-h-12 w-full rounded-xl border border-bordure-champ bg-white px-3.5 py-3 text-texte aria-invalid:border-2 aria-invalid:border-action-hover',
  error: 'text-sm leading-[1.45] font-semibold text-action-hover empty:hidden',
  alert: 'm-0 rounded-xl border-2 border-action-hover bg-rose-pale px-4 py-3 text-[15px] leading-normal font-semibold text-action-hover'
}

const fields = reactive<Demande>({ pour: '', nom: '', courriel: '', telephone: '', lieu: '', municipalite: '', message: '', consentement: false, site_web: '' })
const errors = ref<DemandeErrors>({})
const hasErrors = computed(() => Object.keys(errors.value).length > 0)
const failedSubmits = ref(0)
const sending = ref(false)
const sendFailed = ref(false)
const sent = ref(false)
const widgetContainer = useTemplateRef<HTMLElement>('widget')
const confirmation = useTemplateRef<HTMLElement>('confirmation-message')

interface Turnstile {
  render: (container: HTMLElement, options: Record<string, string>) => string
  getResponse: (widgetId: string) => string | undefined
  reset: (widgetId: string) => void
  remove: (widgetId: string) => void
}

const turnstile = () => (window as Window & { turnstile?: Turnstile }).turnstile
let widgetId: string | undefined

// Called on script load and on mount: the call that finds both the API and the container renders the widget.
function renderWidget() {
  const api = turnstile()
  if (!api || !widgetContainer.value || widgetId !== undefined) return
  widgetId = api.render(widgetContainer.value, {
    sitekey: import.meta.dev ? '1x00000000000000000000AA' : TURNSTILE_SITE_KEY,
    language: 'fr',
    theme: 'light',
    // The container is w-full, so this is the room in the card; the normal widget needs 300px.
    size: widgetContainer.value.clientWidth < 300 ? 'compact' : 'normal'
  })
}

// api.js warns when it runs twice, so a return visit reuses the API it already loaded.
if (import.meta.server || !turnstile()) {
  useHead({
    script: [{ key: 'turnstile', src: 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit', async: true, defer: true, onload: renderWidget }]
  })
}

onMounted(renderWidget)

onBeforeUnmount(() => {
  if (widgetId !== undefined) turnstile()?.remove(widgetId)
})

async function submit() {
  // The button is aria-disabled while sending (a native `disabled` would lose keyboard focus), so submit has to guard itself.
  if (sending.value) return
  sendFailed.value = false
  errors.value = validateDemande(fields)
  const first = Object.keys(errors.value)[0] as keyof DemandeErrors | undefined
  if (first) {
    // A new key re-inserts the summary, so screen readers announce it again on every failed submit.
    failedSubmits.value++
    await nextTick()
    document.getElementById(FOCUS_TARGET[first] ?? first)?.focus()
    return
  }
  if (!fields.site_web) {
    sending.value = true
    const ok = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      // A CORS-safelisted content type: the browser skips the preflight, which Apps Script can't answer.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...fields, turnstile: (widgetId !== undefined && turnstile()?.getResponse(widgetId)) || '' }),
      // Generous so a slow Apps Script cold start doesn't count as a failure.
      signal: AbortSignal.timeout(20000)
    })
      .then(response => response.json())
      .then(result => result?.ok === true)
      .catch(() => false)
    sending.value = false
    if (!ok) {
      sendFailed.value = true
      if (widgetId !== undefined) turnstile()?.reset(widgetId)
      return
    }
  }
  sent.value = true
  await nextTick()
  confirmation.value?.focus()
}
</script>

<template>
  <div class="relative leading-[normal]">
    <DecorCircles />
    <section class="relative mx-auto flex max-w-[760px] flex-col items-center gap-4 px-5 pt-6 pb-2 text-center sm:px-8 sm:pt-10">
      <span class="eyebrow">Pour vous ou pour un proche</span>
      <h1 class="font-serif text-[28px] leading-[1.2] font-medium text-titre sm:text-[34px]">
        Demander un massage
      </h1>
      <p class="mb-0 max-w-[640px] text-lg leading-normal text-balance sm:text-xl">
        Remplissez ce court formulaire. Je vous réponds pour parler de la situation et choisir ensemble le jour du massage.
      </p>
      <p class="mb-0 rounded-[20px] border border-rose bg-white px-[22px] py-3 text-[15px] leading-[1.55]">
        Vous préférez appeler&nbsp;? <a
          href="tel:4187901294"
          class="font-semibold whitespace-nowrap text-action-hover underline"
        >418-790-1294</a>{{ ' ' }}<br><span class="text-texte-2">Si je ne réponds pas, laissez-moi un message vocal.</span>
      </p>
    </section>

    <section
      class="relative mx-auto max-w-[1064px] px-5 pt-8 pb-12 sm:px-8"
      aria-labelledby="titre-demande"
    >
      <div class="grid grid-cols-1 items-start gap-6 md:grid-cols-[1fr_300px]">
        <div class="card min-w-0 gap-0 p-5 sm:p-7">
          <div v-show="!sent">
            <h2
              id="titre-demande"
              class="mb-1 font-serif text-2xl leading-[1.2] font-medium text-titre"
            >
              Votre demande
            </h2>
            <p class="mb-5 text-sm leading-normal text-texte-2">
              Tous les champs sont obligatoires, sauf celui marqué «&nbsp;facultatif&nbsp;».
            </p>
            <p
              v-if="hasErrors"
              :key="failedSubmits"
              role="alert"
              class="mb-5"
              :class="classes.alert"
            >
              Votre demande n’est pas encore envoyée. Vérifiez les champs indiqués.
            </p>

            <form
              novalidate
              @submit.prevent="submit"
            >
              <fieldset
                class="group mb-5"
                :class="classes.field"
                :aria-invalid="!!errors.pour"
              >
                <legend
                  class="mb-1.5"
                  :class="classes.label"
                >
                  Ce massage est pour
                </legend>
                <div class="flex flex-wrap gap-3">
                  <label
                    v-for="choice in POUR"
                    :key="choice.value"
                    :for="`pour-${choice.value}`"
                    class="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border border-bordure-champ bg-white px-5 text-base font-medium group-aria-invalid:border-2 group-aria-invalid:border-action-hover has-checked:border-action has-checked:bg-rose-pale"
                  >
                    <input
                      :id="`pour-${choice.value}`"
                      v-model="fields.pour"
                      type="radio"
                      name="pour"
                      :value="choice.value"
                      aria-describedby="err-pour"
                      :aria-invalid="!!errors.pour"
                      class="m-0 size-5 accent-action"
                    >
                    {{ choice.label }}
                  </label>
                </div>
                <span
                  id="err-pour"
                  :class="classes.error"
                >{{ errors.pour }}</span>
              </fieldset>

              <div
                class="mb-5"
                :class="classes.field"
              >
                <label
                  for="nom"
                  :class="classes.label"
                >Votre nom complet</label>
                <p
                  id="aide-nom"
                  :class="classes.help"
                >
                  Si vous écrivez pour un proche, indiquez votre nom à vous.
                </p>
                <input
                  id="nom"
                  v-model="fields.nom"
                  type="text"
                  name="nom"
                  autocomplete="name"
                  aria-describedby="aide-nom err-nom"
                  :aria-invalid="!!errors.nom"
                  :class="classes.control"
                >
                <span
                  id="err-nom"
                  :class="classes.error"
                >{{ errors.nom }}</span>
              </div>

              <fieldset
                class="mb-5"
                :class="classes.field"
                aria-describedby="aide-joindre"
              >
                <legend
                  class="mb-1.5"
                  :class="classes.label"
                >
                  Comment vous joindre
                </legend>
                <p
                  id="aide-joindre"
                  class="mb-1.5"
                  :class="classes.help"
                >
                  Indiquez au moins un des deux.
                </p>
                <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
                  <div :class="classes.field">
                    <label
                      for="courriel"
                      :class="classes.subLabel"
                    >Courriel</label>
                    <input
                      id="courriel"
                      v-model="fields.courriel"
                      type="email"
                      name="courriel"
                      autocomplete="email"
                      aria-describedby="err-courriel err-joindre"
                      :aria-invalid="!!(errors.courriel || errors.joindre)"
                      :class="classes.control"
                    >
                    <span
                      id="err-courriel"
                      :class="classes.error"
                    >{{ errors.courriel }}</span>
                  </div>
                  <div :class="classes.field">
                    <label
                      for="telephone"
                      :class="classes.subLabel"
                    >Téléphone</label>
                    <input
                      id="telephone"
                      v-model="fields.telephone"
                      type="tel"
                      name="telephone"
                      autocomplete="tel"
                      aria-describedby="err-telephone err-joindre"
                      :aria-invalid="!!(errors.telephone || errors.joindre)"
                      :class="classes.control"
                    >
                    <span
                      id="err-telephone"
                      :class="classes.error"
                    >{{ errors.telephone }}</span>
                  </div>
                </div>
                <span
                  id="err-joindre"
                  :class="classes.error"
                >{{ errors.joindre }}</span>
              </fieldset>

              <div class="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
                <div :class="classes.field">
                  <label
                    for="lieu"
                    :class="classes.label"
                  >Lieu du soin</label>
                  <div class="relative">
                    <select
                      id="lieu"
                      v-model="fields.lieu"
                      name="lieu"
                      aria-describedby="aide-lieu err-lieu"
                      :aria-invalid="!!errors.lieu"
                      class="appearance-none pr-10"
                      :class="classes.control"
                    >
                      <option value="">
                        Choisir
                      </option>
                      <option
                        v-for="lieu in LIEUX"
                        :key="lieu"
                        :value="lieu"
                      >
                        {{ lieu }}{{ ' ' }}
                      </option>
                    </select>
                    <svg
                      aria-hidden="true"
                      class="pointer-events-none absolute top-1/2 right-[11px] -translate-y-1/2"
                      width="12"
                      height="6"
                      viewBox="0 0 12 6"
                    ><path
                      d="M0 0h12L6 6z"
                      fill="currentColor"
                    /></svg>
                  </div>
                  <p
                    id="aide-lieu"
                    :class="classes.help"
                  >
                    Sur table à <span class="whitespace-nowrap">La Malbaie</span>&nbsp;: appelez la clinique France Roy au <a
                      href="tel:4186653980"
                      class="whitespace-nowrap text-action-hover underline"
                    >418-665-3980</a>.
                  </p>
                  <span
                    id="err-lieu"
                    :class="classes.error"
                  >{{ errors.lieu }}</span>
                </div>
                <div :class="classes.field">
                  <label
                    for="municipalite"
                    :class="classes.label"
                  >Municipalité</label>
                  <input
                    id="municipalite"
                    v-model="fields.municipalite"
                    type="text"
                    name="municipalite"
                    autocomplete="address-level2"
                    aria-describedby="aide-municipalite err-municipalite"
                    :aria-invalid="!!errors.municipalite"
                    :class="classes.control"
                  >
                  <p
                    id="aide-municipalite"
                    :class="classes.help"
                  >
                    Entre <span class="whitespace-nowrap">Baie-Saint-Paul</span> et <span class="whitespace-nowrap">Saint-Siméon</span>.
                  </p>
                  <span
                    id="err-municipalite"
                    :class="classes.error"
                  >{{ errors.municipalite }}</span>
                </div>
              </div>

              <div
                class="mb-5"
                :class="classes.field"
              >
                <label
                  for="message"
                  :class="classes.label"
                >Quelques mots sur la situation <span class="font-normal text-texte-2">(facultatif)</span></label>
                <p
                  id="aide-message"
                  :class="classes.help"
                >
                  Si vous le souhaitez, décrivez brièvement la situation. Évitez les détails de santé très sensibles&nbsp;: nous en parlerons au téléphone. 1&nbsp;000&nbsp;caractères maximum.
                </p>
                <textarea
                  id="message"
                  v-model="fields.message"
                  name="message"
                  maxlength="1000"
                  aria-describedby="aide-message"
                  class="h-28 resize-y leading-normal"
                  :class="classes.control"
                />
              </div>

              <div
                class="absolute -left-[10000px] size-px overflow-hidden"
                aria-hidden="true"
              >
                <label for="site-web">Ne pas remplir ce champ</label>
                <input
                  id="site-web"
                  v-model="fields.site_web"
                  type="text"
                  name="site_web"
                  tabindex="-1"
                  autocomplete="off"
                >
              </div>

              <div
                class="mb-5"
                :class="classes.field"
              >
                <label
                  for="consentement"
                  class="flex cursor-pointer items-start gap-3 text-[15px] leading-normal"
                >
                  <input
                    id="consentement"
                    v-model="fields.consentement"
                    type="checkbox"
                    name="consentement"
                    aria-describedby="err-consentement"
                    :aria-invalid="!!errors.consentement"
                    class="mt-px size-[22px] flex-none accent-action"
                  >
                  <span>J’accepte que mes renseignements soient utilisés pour répondre à ma demande. <NuxtLink
                    to="/politiques-annulation-confidentialite/#confidentialite"
                    class="text-action-hover underline"
                  >Lire la politique de confidentialité</NuxtLink></span>
                </label>
                <span
                  id="err-consentement"
                  :class="classes.error"
                >{{ errors.consentement }}</span>
              </div>

              <div class="mt-1 flex flex-col gap-2.5 sm:items-start">
                <!-- Line height 0 removes the baseline gap under the widget's inline iframe. -->
                <div
                  id="turnstile-widget"
                  ref="widget"
                  class="min-h-[65px] w-full leading-[0]"
                />
                <p
                  v-if="sendFailed"
                  role="alert"
                  :class="classes.alert"
                >
                  Votre demande n’a pas pu être envoyée. Réessayez dans quelques instants ou appelez-moi au <a
                    href="tel:4187901294"
                    class="whitespace-nowrap text-action-hover underline"
                  >418-790-1294</a>.
                </p>
                <button
                  type="submit"
                  class="btn-primary cursor-pointer aria-disabled:cursor-wait aria-disabled:opacity-80"
                  :aria-disabled="sending"
                  :aria-busy="sending"
                >
                  Envoyer ma demande
                </button>
              </div>
            </form>
          </div>

          <div
            v-if="sent"
            ref="confirmation-message"
            role="status"
            tabindex="-1"
            class="flex flex-col gap-3 focus:outline-none [&>p]:m-0 [&>p]:leading-[1.65]"
          >
            <h2 class="mb-1 font-serif text-2xl leading-[1.2] font-medium text-titre">
              Merci
            </h2>
            <p>Votre demande est bien reçue. Je vous réponds dès que possible, en général dans les 24&nbsp;heures (un peu plus la fin de semaine).</p>
            <p>
              Si vous n’avez pas de nouvelles d’ici 2&nbsp;jours, appelez-moi au <a
                href="tel:4187901294"
                class="whitespace-nowrap text-action-hover underline"
              >418-790-1294</a>.
            </p>
            <p>
              <NuxtLink
                to="/"
                class="text-action-hover underline"
              >Retour à l’accueil</NuxtLink>
            </p>
          </div>
        </div>

        <aside
          class="card gap-3 border-peche bg-peche text-texte-peche [&_a]:text-texte-peche [&_a]:underline [&_h3]:m-0 [&_h3]:text-[12px] [&_h3]:font-semibold [&_h3]:tracking-[0.08em] [&_h3]:uppercase [&_p]:m-0 [&_p]:text-sm [&_p]:leading-normal [&>div]:flex [&>div]:flex-col [&>div]:gap-1 [&>div]:border-t [&>div]:border-texte-peche/20 [&>div]:pt-3"
          aria-labelledby="titre-etapes"
        >
          <h2
            id="titre-etapes"
            class="font-serif text-xl leading-tight font-medium text-titre"
          >
            Comment ça se passe
          </h2>
          <ol
            role="list"
            class="m-0 flex list-none flex-col gap-2.5 p-0"
          >
            <li
              v-for="(step, i) in STEPS"
              :key="step"
              class="flex items-start gap-3 text-[15px] leading-normal"
            >
              <span
                class="flex size-7 flex-none items-center justify-center rounded-full bg-white font-serif text-[15px] text-titre"
                aria-hidden="true"
              >{{ i + 1 }}</span>
              <span>{{ step }}</span>
              {{ ' ' }}
            </li>
          </ol>
          <div>
            <h3>Vous écrivez pour un proche&nbsp;?</h3>
            <p>
              C’est bienvenu. Faites la demande avec son accord. <NuxtLink to="/politiques-annulation-confidentialite/#confidentialite">En savoir plus</NuxtLink>
            </p>
          </div>
          <div>
            <h3>Massage sur table</h3>
            <p>
              Bureau de Clermont&nbsp;: <a
                href="tel:4187901294"
                class="whitespace-nowrap"
              >418-790-1294</a> ou ce formulaire.{{ ' ' }}<br>Clinique France Roy, <span class="whitespace-nowrap">La Malbaie</span>&nbsp;: <a
                href="tel:4186653980"
                class="whitespace-nowrap"
              >418-665-3980</a>.
            </p>
          </div>
          <div>
            <p>
              <NuxtLink to="/tarifs-et-lieux/">Voir les tarifs et les lieux</NuxtLink>
            </p>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>
