# Backend du formulaire de demande

`Code.gs` est une application web Google Apps Script. Elle reçoit la demande du formulaire, vérifie le captcha Cloudflare Turnstile, valide les champs et envoie un courriel à Virginie. Elle ne garde rien : aucune donnée n'est stockée ni journalisée.

Durée prévue : environ 15 minutes. Il faut un compte Google (celui qui recevra les demandes) et un compte Cloudflare gratuit.

## 1. Créer le widget Turnstile

1. Sur <https://dash.cloudflare.com>, ouvrir « Turnstile », puis « Add widget ».
2. Nom : `kine-serenite`. Hostname : `kine-serenite.ca`. Mode : Managed.
3. Noter la clé de site (« Site Key ») et la clé secrète (« Secret Key »).

## 2. Créer le script

1. Aller sur <https://script.google.com>, connecté avec le compte Google de Virginie, puis « Nouveau projet ».
2. Renommer le projet : `Formulaire kine-serenite`.
3. Supprimer le contenu de `Code.gs` et y coller celui de `form-backend/Code.gs`. Enregistrer.
4. Menu « Paramètres du projet » (engrenage), section « Propriétés du script », « Ajouter une propriété du script » trois fois :

   | Propriété | Valeur |
   | --- | --- |
   | `RECIPIENT` | l'adresse qui reçoit les demandes |
   | `TURNSTILE_SECRET` | la clé secrète Turnstile |
   | `ALLOWED_HOSTNAMES` | `kine-serenite.ca` |

## 3. Déployer

1. « Déployer », « Nouveau déploiement », roue dentée, « Application Web ».
2. « Exécuter en tant que » : Moi. « Qui a accès » : Tout le monde.
3. « Déployer », puis « Autoriser l'accès ». Google affiche « Google n'a pas validé cette application » : cliquer « Paramètres avancés », puis « Accéder à Formulaire kine-serenite (non sécurisé) », puis « Autoriser ». Le script ne fait qu'envoyer des courriels depuis ce compte, c'est pourquoi Google demande ce droit.
4. Copier l'URL de l'application web (elle se termine par `/exec`).

## 4. Brancher le site

Dans `shared/utils/site.ts` :

- `APPS_SCRIPT_URL` : l'URL `/exec` copiée à l'étape 3.
- `TURNSTILE_SITE_KEY` : la clé de site de l'étape 1.

Lancer `pnpm lint && pnpm typecheck && pnpm generate && pnpm test`, puis faire les tests de l'étape 5 avant de publier.

## 5. Tester

Les trois propriétés du script sont obligatoires. Si l'une manque : `TURNSTILE_SECRET` donne `captcha` pour toute demande avec jeton, `ALLOWED_HOSTNAMES` donne `server` pour toute demande avec jeton, et `RECIPIENT` donne `server` pour les demandes valides.

Pour les tests du tableau, mettre temporairement dans `TURNSTILE_SECRET` la clé de test `1x0000000000000000000000000000000AA` (le captcha réussit toujours) et dans `TURNSTILE_SITE_KEY` la clé de site de test `1x00000000000000000000AA`. Avec une clé de test, Cloudflare répond toujours `example.com` comme hostname (voir <https://developers.cloudflare.com/turnstile/troubleshooting/testing/>) : ajouter donc `example.com` à `ALLOWED_HOSTNAMES` pour les quatre premières lignes, puis le retirer pour la dernière. Le secret `2x0000000000000000000000000000000AA` fait toujours échouer le captcha.

Les tests se font depuis le site servi en local (`pnpm generate && pnpm preview`, puis <http://localhost:3001/demande-de-massage/>), en regardant l'onglet « Réseau » du navigateur pour la réponse JSON.

| Cas | Attendu |
| --- | --- |
| Demande complète, secret `1x…AA`, `example.com` autorisé | Réponse `{"ok":true}`, un courriel reçu |
| Champ obligatoire manquant (envoyé en contournant le formulaire) | `{"ok":false,"error":"validation"}`, aucun courriel |
| Champ « site_web » rempli (piège à robots) | `{"ok":true}`, aucun courriel |
| Secret `2x…AA` | `{"ok":false,"error":"captcha"}`, aucun courriel |
| Secret `1x…AA` et `example.com` absent de `ALLOWED_HOSTNAMES` | `{"ok":false,"error":"captcha"}`, aucun courriel |

Avant de publier, retirer `example.com` et remettre le vrai secret et la vraie clé de site. La vraie clé ne fonctionne que sur `kine-serenite.ca` : le test d'envoi réel se fait donc après la mise en ligne, sur <https://kine-serenite.ca/demande-de-massage/>. Envoyer une demande et vérifier dans la boîte de réception (pas dans les indésirables) que :

- le sujet est « Nouvelle demande de massage adapté » ;
- « Répondre » s'adresse au courriel saisi dans le formulaire (Reply-To) ; sans courriel, il n'y a pas de Reply-To ;
- le corps contient une ligne par champ : Pour, Nom, Courriel, Téléphone, Lieu du soin, Municipalité, Message.

Les tests automatiques de `Code.gs` se lancent avec `pnpm vitest run test/form-backend.test.ts`.

## Publier une nouvelle version

Après une modification de `Code.gs` : coller le nouveau code, enregistrer, puis « Déployer », « Gérer les déploiements », crayon, « Version » : « Nouvelle version », « Déployer ». L'URL `/exec` reste la même. Un nouveau déploiement (« Nouveau déploiement ») créerait une autre URL à reporter dans `site.ts`.

Changer une propriété du script (destinataire, clé secrète, hostnames) ne demande pas de redéploiement.

## Limites

- Les courriels partent du compte Google de Virginie. Google plafonne l'envoi à environ 100 courriels par jour pour un compte gratuit, bien au-dessus des besoins.
- Si le script plante ou si l'envoi échoue, le formulaire affiche son message d'erreur et la personne peut réessayer ou téléphoner.
