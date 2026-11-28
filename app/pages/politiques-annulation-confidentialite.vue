<script setup lang="ts">
usePageSeo({
  title: 'Politiques d’annulation et de confidentialité | Kiné-Sérénité, Charlevoix',
  description: 'Politique d’annulation adaptée au massage de répit et politique de confidentialité (Loi 25) de Kiné-Sérénité, Virginie Dang, massothérapeute dans Charlevoix.',
  path: '/politiques-annulation-confidentialite/',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    'name': 'Politiques d’annulation et de confidentialité',
    'url': `${SITE_URL}/politiques-annulation-confidentialite/`,
    'inLanguage': 'fr-CA',
    'dateModified': '2026-11-25',
    'publisher': { '@type': 'HealthAndBeautyBusiness', 'name': SITE_NAME, 'url': `${SITE_URL}/` }
  }
})

const NBSP = '\u00A0'

// Set on the first table-of-contents click, not on load: smooth scrolling for the whole visit would also animate the router's scroll into and out of this page.
const SMOOTH_SCROLL = 'motion-safe:scroll-smooth'
const smoothScroll = () => document.documentElement.classList.add(SMOOTH_SCROLL)
onBeforeUnmount(() => document.documentElement.classList.remove(SMOOTH_SCROLL))

const RULES = [
  { delay: `Plus de 24${NBSP}h avant`, amount: 'Sans frais', text: `Appelez-moi ou textez-moi${NBSP}: je vous propose une autre date.` },
  { delay: `Moins de 24${NBSP}h avant`, amount: `50${NBSP}%`, text: 'La moitié du prix du massage est demandée avant de reprendre un rendez-vous.' },
  { delay: 'Absence sans avertissement', amount: `100${NBSP}%`, text: 'Le prix complet du massage est demandé avant de reprendre un rendez-vous.' }
]

const COLLECTED = [
  { label: 'Formulaire de demande de massage', text: 'Pour qui est le massage (vous ou un proche), votre nom, votre courriel ou votre téléphone, le lieu du soin, la municipalité et, si vous le souhaitez, quelques mots sur la situation.' },
  { label: 'Téléphone, texto, courriel et Messenger', text: `Ce que vous choisissez de me dire pour organiser le soin. Par écrit, évitez les détails de santé très sensibles${NBSP}: nous en parlerons au téléphone.` },
  { label: 'Dossier client', text: `Nom, téléphone, courriel, date de naissance, occupation, raison de la consultation et état de santé${NBSP}: chirurgies, blessures ou fractures des 6${NBSP}derniers mois, médicaments, allergies, problèmes circulatoires, digestifs, articulaires, cutanés ou respiratoires, grossesse, douleurs et tensions. J’y ajoute le lieu du soin, les coordonnées du proche ou du représentant à joindre, et de courtes notes sur chaque massage.` },
  { label: 'Reçus d’assurance', text: 'Nom, date, durée et prix du soin.' },
  { label: 'Confirmations et rappels de rendez-vous', text: 'J’inscris votre rendez-vous dans Gorendezvous, qui vous envoie la confirmation et les rappels du rendez-vous, puis un court sondage de satisfaction. Gorendezvous conserve seulement vos coordonnées, selon sa propre politique de confidentialité. Vos renseignements de santé n’y sont pas.' }
]

const PURPOSES = [
  'Répondre à votre demande et organiser le rendez-vous.',
  'Vous envoyer la confirmation et les rappels du rendez-vous, et un court sondage de satisfaction.',
  'Adapter le massage à votre état de santé, en toute sécurité.',
  'Vous remettre des reçus d’assurance.',
  'Respecter mes obligations professionnelles et fiscales.'
]

const RELATIVES = [
  'Faites la demande avec l’accord de la personne, ou parce que vous êtes autorisé à la représenter (par exemple comme mandataire ou tuteur).',
  'Donnez-moi seulement ce qui est utile pour un premier contact. Le reste, nous en parlerons au téléphone.',
  'Au premier contact, je vérifie avec la personne elle-même qu’elle souhaite recevoir le massage, chaque fois qu’elle peut s’exprimer. Sinon, je m’adresse à son représentant.',
  'Je ne transmets pas les renseignements de santé de la personne à ses proches sans son accord ou celui de son représentant.',
  'Avec le personnel du CHSLD ou de l’hôpital, j’échange seulement ce qui est utile au soin (heure de visite, précautions à prendre).',
  'Vos propres coordonnées de proche aidant sont protégées de la même façon.'
]

const RETENTION = [
  { what: 'Dossier client et reçus', duration: `7${NBSP}ans après le dernier massage` },
  { what: 'Demande sans suite (formulaire, courriel, message)', duration: `6${NBSP}mois` }
]
</script>

<template>
  <div class="relative leading-[normal] print:bg-white">
    <DecorCircles />

    <section class="relative mx-auto flex max-w-[760px] flex-col items-center gap-4 px-5 pt-6 pb-2 text-center sm:px-8 sm:pt-10">
      <span class="eyebrow">Annulation · Confidentialité</span>
      <h1 class="font-serif text-[28px] leading-[1.2] font-medium text-titre sm:text-[34px]">
        Politiques
      </h1>
      <p class="m-0 max-w-[680px] text-lg leading-[1.5] text-balance text-texte sm:text-xl">
        Des règles claires, pour vous et pour vos proches.
      </p>
      <nav
        aria-label="Sur cette page"
        class="print:hidden"
        @click="smoothScroll"
      >
        <ul
          role="list"
          class="m-0 flex list-none flex-wrap justify-center gap-3 p-0"
        >
          <li>
            <a
              href="#annulation"
              class="inline-flex min-h-11 items-center rounded-full border border-rose bg-white px-5 text-[15px] font-medium text-titre no-underline hover:bg-rose-pale"
            >Politique d’annulation</a>
          </li>
          <li>
            <a
              href="#confidentialite"
              class="inline-flex min-h-11 items-center rounded-full border border-rose bg-white px-5 text-[15px] font-medium text-titre no-underline hover:bg-rose-pale"
            >Politique de confidentialité</a>
          </li>
        </ul>
      </nav>
      <p class="m-0 text-sm leading-[normal] text-texte-2">
        Dernière mise à jour&nbsp;: 25&nbsp;novembre 2026
      </p>
    </section>

    <section
      id="annulation"
      class="relative mx-auto max-w-[1064px] scroll-mt-4 px-5 pt-12 pb-2 max-sm:[&_.card]:p-5 sm:px-8"
      aria-labelledby="titre-annulation"
    >
      <h2
        id="titre-annulation"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        Politique d’annulation
      </h2>
      <p class="mb-6 max-w-[640px] leading-[1.65] text-texte-2">
        Ces règles m’aident à organiser mes déplacements et à garder du temps pour les personnes qui attendent un soin.
      </p>
      <ul
        role="list"
        class="m-0 grid list-none grid-cols-1 gap-4 p-0 lg:grid-cols-3"
      >
        <li
          v-for="rule in RULES"
          :key="rule.delay"
          class="card"
        >
          <h3 class="m-0 text-[13px] leading-[1.4] font-semibold tracking-[0.08em] text-rose-fonce uppercase">
            {{ rule.delay }}
          </h3>
          <span class="font-serif text-[32px] leading-[1.1] font-medium text-titre sm:text-4xl">{{ rule.amount }}</span>
          <p class="m-0 text-[15px] leading-[1.6] text-texte-2">
            {{ rule.text }}
          </p>
          {{ ' ' }}
        </li>
      </ul>
      <div class="card mt-4">
        <h3 class="m-0 font-serif text-[22px] leading-tight font-medium text-titre">
          Pour annuler ou déplacer un rendez-vous
        </h3>
        <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
          Appelez-moi ou textez-moi au <a
            href="tel:4187901294"
            class="whitespace-nowrap text-action-hover underline"
          >418-790-1294</a>. Si je ne réponds pas, laissez-moi un message vocal&nbsp;: l’heure de votre message compte comme l’heure de l’annulation.
        </p>
        <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
          La personne massée, le proche qui a pris le rendez-vous ou le personnel de l’établissement peuvent me prévenir.
        </p>
      </div>
    </section>

    <section
      id="confidentialite"
      class="relative mx-auto max-w-[1064px] scroll-mt-4 px-5 pt-12 pb-2 max-sm:[&_.card]:p-5 sm:px-8"
      aria-labelledby="titre-confidentialite"
    >
      <h2
        id="titre-confidentialite"
        class="mb-2 font-serif text-2xl leading-[1.2] font-medium text-titre sm:text-[28px]"
      >
        Politique de confidentialité
      </h2>
      <p class="mb-2.5 max-w-[640px] leading-[1.65] text-texte-2">
        Vos renseignements, surtout ceux sur votre santé, sont précieux.
      </p>
      <p class="mb-6 max-w-[640px] leading-[1.65] text-texte-2">
        Je recueille seulement les renseignements dont j’ai besoin pour vous offrir un soin sécuritaire, et je les protège comme le demande la loi québécoise sur la protection des renseignements personnels (Loi&nbsp;25).
      </p>

      <div class="card border-peche bg-peche">
        <h3 class="m-0 font-serif text-[22px] leading-tight font-medium text-titre">
          Responsable de la protection des renseignements personnels
        </h3>
        <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-peche">
          Virginie Dang, propriétaire de Kiné-Sérénité (NEQ&nbsp;2277374767). C’est à moi que vous vous adressez pour toute question, demande ou plainte.
        </p>
        <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-peche">
          Courriel&nbsp;: <a
            href="mailto:virginiedang.massotherapeute@gmail.com"
            class="text-texte-peche underline wrap-anywhere"
          >virginiedang.massotherapeute@gmail.com</a> · Téléphone&nbsp;: <a
            href="tel:4187901294"
            class="whitespace-nowrap text-texte-peche underline"
          >418-790-1294</a>
        </p>
      </div>

      <h3 class="mt-8 mb-4 font-serif text-[22px] font-medium text-titre">
        Les renseignements que je recueille
      </h3>
      <ul
        role="list"
        class="m-0 list-none overflow-hidden rounded-[20px] border border-rose bg-white p-0"
      >
        <li
          v-for="item in COLLECTED"
          :key="item.label"
          class="grid grid-cols-1 items-baseline gap-1.5 border-t border-rose px-5 py-4 first:border-t-0 sm:gap-5 sm:px-6 sm:py-[18px] sm:grid-cols-[170px_1fr] md:grid-cols-[220px_1fr]"
        >
          <span class="font-serif text-lg leading-[1.35] text-titre">{{ item.label }}</span>
          {{ ' ' }}
          <span class="text-[15px] leading-[1.6] text-texte-2">{{ item.text }}</span>
          {{ ' ' }}
        </li>
      </ul>

      <ul
        role="list"
        class="m-0 mt-4 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2"
      >
        <li class="card">
          <h3 class="m-0 font-serif text-[22px] leading-tight font-medium text-titre">
            Pourquoi je les recueille
          </h3>
          <ul class="m-0 max-w-[780px] list-[circle] pl-5 text-[15px] leading-[1.6] text-texte-2 *:mb-1.5">
            <li
              v-for="purpose in PURPOSES"
              :key="purpose"
            >
              {{ purpose }}{{ ' ' }}
            </li>
          </ul>
          <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
            Je ne les utilise à aucune autre fin. Je ne les vends pas et je ne les transmets à personne pour de la publicité, des statistiques ou des listes d’envoi.
          </p>
        </li>
        <li class="card">
          <h3 class="m-0 font-serif text-[22px] leading-tight font-medium text-titre">
            Votre consentement
          </h3>
          <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
            Je vous demande votre accord avant de recueillir vos renseignements, et votre accord explicite pour ceux qui concernent votre santé.
          </p>
          <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
            Vous pouvez retirer votre consentement en tout temps, en me l’écrivant. Sans certains renseignements de santé, je ne pourrai peut-être pas vous masser en toute sécurité&nbsp;: nous en parlerons ensemble.
          </p>
        </li>
      </ul>

      <div class="card mt-4 bg-rose-pale">
        <h3 class="m-0 font-serif text-[22px] leading-tight font-medium text-titre">
          Quand un proche fait la demande
        </h3>
        <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
          Souvent, c’est un enfant, un conjoint ou un ami qui m’écrit pour une personne malade. C’est tout à fait bienvenu.
        </p>
        <ul class="m-0 max-w-[780px] list-disc pl-5 text-[15px] leading-[1.6] text-texte-2 *:mb-1.5">
          <li
            v-for="item in RELATIVES"
            :key="item"
          >
            {{ item }}{{ ' ' }}
          </li>
        </ul>
      </div>

      <ul
        role="list"
        class="m-0 mt-4 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2"
      >
        <li class="card">
          <h3 class="m-0 font-serif text-[22px] leading-tight font-medium text-titre">
            Qui y a accès et où ils sont conservés
          </h3>
          <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
            Je suis la seule personne qui a accès à vos renseignements. Le questionnaire de santé et les notes sont conservés dans mon compte Google professionnel, protégé par une double authentification. Mon ordinateur et ma tablette sont protégés par un mot de passe que je suis seule à connaître, et je les verrouille dès que je m’éloigne.
          </p>
          <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
            Les demandes du formulaire me sont envoyées par courriel&nbsp;: le site ne les conserve pas. Les services que j’utilise (Google, Messenger de Meta, l’hébergeur du site et Gorendezvous) peuvent conserver des données à l’extérieur du Québec.
          </p>
          <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
            Je ne communique vos renseignements à personne sans votre accord, sauf si la loi l’exige ou le permet, par exemple en cas de danger grave pour la vie ou la sécurité d’une personne.
          </p>
        </li>
        <li class="card">
          <h3 class="m-0 font-serif text-[22px] leading-tight font-medium text-titre">
            Combien de temps je les garde
          </h3>
          <ul
            role="list"
            class="m-0 flex list-none flex-col gap-2 p-0"
          >
            <li
              v-for="item in RETENTION"
              :key="item.what"
              class="flex flex-col items-start gap-2 border-t border-rose py-3 first:border-t-0 first:pt-1"
            >
              <span class="text-[15px] leading-normal text-texte">{{ item.what }}</span>
              {{ ' ' }}
              <span class="pill px-3 py-1 font-semibold">{{ item.duration }}</span>
              {{ ' ' }}
            </li>
          </ul>
          <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
            Ensuite, je supprime définitivement vos renseignements, y compris dans le nuage informatique.
          </p>
        </li>
      </ul>

      <div class="card mt-4">
        <h3 class="m-0 font-serif text-[22px] leading-tight font-medium text-titre">
          Vos droits
        </h3>
        <ul class="m-0 max-w-[780px] list-disc pl-5 text-[15px] leading-[1.6] text-texte-2 *:mb-1.5">
          <li>Consulter vos renseignements et en recevoir une copie, y compris dans un format informatique courant.</li>
          <li>Faire corriger un renseignement inexact, incomplet ou périmé.</li>
          <li>Retirer votre consentement ou demander la suppression de vos renseignements, sauf ceux que la loi m’oblige à conserver.</li>
          <li>
            Porter plainte à la <a
              href="https://www.cai.gouv.qc.ca/"
              class="text-action-hover underline"
            >Commission d’accès à l’information du Québec</a> si ma réponse ne vous satisfait pas.
          </li>
        </ul>
        <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
          Pour exercer vos droits, écrivez-moi à <a
            href="mailto:virginiedang.massotherapeute@gmail.com"
            class="text-action-hover underline wrap-anywhere"
          >virginiedang.massotherapeute@gmail.com</a>. Je vérifie votre identité, puis je vous réponds dans un délai de 30&nbsp;jours.
        </p>
      </div>

      <ul
        role="list"
        class="m-0 mt-4 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2"
      >
        <li class="card">
          <h3 class="m-0 font-serif text-[22px] leading-tight font-medium text-titre">
            Site web et témoins
          </h3>
          <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
            Ce site n’utilise aucun témoin (cookie) de suivi ni outil de mesure d’audience. Les liens vers Facebook ou Gorendezvous mènent à des sites qui ont leurs propres politiques.
          </p>
        </li>
        <li class="card">
          <h3 class="m-0 font-serif text-[22px] leading-tight font-medium text-titre">
            En cas d’incident
          </h3>
          <p class="m-0 max-w-[720px] text-[15px] leading-[1.6] text-texte-2">
            Si un incident touchait vos renseignements (perte, vol, accès non autorisé) et risquait de vous causer un préjudice sérieux, je vous en aviserais, ainsi que la Commission d’accès à l’information. Je tiens un registre de ces incidents.
          </p>
        </li>
      </ul>
    </section>

    <ContactBox phrase="Écrivez-moi ou appelez-moi. Par téléphone, laissez-moi un message vocal." />
  </div>
</template>
