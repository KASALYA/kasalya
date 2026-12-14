KASALYA est le système de design d'une plateforme de logements meublés en Côte d'Ivoire. L'identité tient en deux familles : un **Jelly Bean** (bleu pétrole) et un **Sky Blue** pour la confiance, un **Vivid Tangerine** chaleureux pour inviter à agir, sur des fonds **Pattens Blue** très pâles qui gardent les pages calmes ; le texte est en **Blue Dianne**, un bleu très profond. Les titres sont en Manrope (une sans-serif géométrique, la police principale), tout le reste en Inter (la police secondaire).

Ce système reprend les 66 composants du système MaGestion (même structure, mêmes dimensions) rhabillés avec la palette et les polices KASALYA, et y ajoute 14 composants propres à la location meublée : navigation mobile, fiche logement, calendrier de disponibilités, prix du séjour et paiement Mobile Money. Les textes d'exemple des aperçus (factures, modules, statuts de documents) viennent de cette application de gestion : ils sont là pour montrer la forme des composants, pas le contenu de KASALYA. Remplacez-les par vos propres libellés.

## Utiliser ce système dans n'importe quel projet

Le système ne dépend d'aucun framework. Il se charge en trois fichiers, dans cet ordre :

1. `project/tokens.css` : toutes les valeurs en variables CSS (`--jelly-500`, `--primary`, `--space-10`, `--radius-15`…), les classes de texte (`.heading-18`, `.body-16`, `.text-14`…) et les `@font-face` des deux polices. Il est généré à partir de `project/tokens.json`.
2. `project/components/bundle.css` : le style des composants (classes `ks-*`), qui ne lit que des variables de `tokens.css`.
3. Au choix, `project/components/bundle.js` (composants React, `window.KASALYA`, React 18 chargé avant) ou le balisage HTML décrit dans chaque `components/<Nom>/README.md` (les classes `ks-*` suffisent, sans JavaScript).

Polices : `fonts/Manrope-Variable.woff2` (200 à 800) et `fonts/Inter-Variable.woff2` (100 à 900), sous licence SIL Open Font (textes de licence dans `fonts/`). Ce sont les sous-ensembles latins : ils couvrent le français (accents, œ, « », ’, €). Sans elles, la pile retombe sur la police système.

Pour un autre outil de style, lisez `tokens.json` : c'est la source unique. Avec Tailwind : `colors: { primary: 'var(--primary)', accent: 'var(--accent)', secondary: 'var(--secondary)', page: 'var(--bg-page)', ink: 'var(--text-default)' }` et `fontFamily: { display: 'var(--font-display)', sans: 'var(--font-sans)' }`. Changer de marque revient à changer les valeurs dans `tokens.json` ; les composants suivent.

## La palette et ses rôles

| Rôle | Couleur | Valeur | Token | À quoi elle sert |
| --- | --- | --- | --- | --- |
| **Primaire** | Jelly Bean | `#007F9D` | `jelly-500` · `primary` | Bouton principal, navigation, élément choisi, logo. |
| **Foncé** | Blue Dianne | `#024251` | `dianne-900` · `text-default` · `primary-hover` | Texte courant et titres, survol du primaire, texte sur Sky Blue et sur Vivid Tangerine, carte mise en avant. |
| **Secondaire** | Sky Blue | `#53CEEA` | `sky-500` · `secondary` | Bouton secondaire, pastilles, illustrations ; survol en `sky-400`. |
| **Accent** | Vivid Tangerine | `#FD937B` | `tangerine-500` · `accent` | L'appel à l'action chaleureux (« Voir les logements »), le badge, le point de notification. À doser : un seul accent fort par écran. |
| **Sélection** | Pattens Blue | `#DDF1F6` | `pattens-100` · `bg-selected` | Élément sélectionné ou actif, halos, cartes d'étape ; `pattens-50` pour le survol. |
| **Accent doux** | Fair Pink | `#FFEFEC` | `tangerine-100` · `accent-soft` | Fond d'une carte ou d'un bandeau mis en avant. |
| **Réussite** | Cruise | `#BFEFDB` | `cruise-200` · `status-paid` | Statut « Payé » et fonds de réussite appuyée. |

La charte ne fournit ni fond de page ni gris : ils sont **dérivés** des couleurs ci-dessus. `mist-100` (`#FAFDFD`, un blanc teinté de Pattens Blue) est le fond de page (`bg-page`) ; `mist-200` à `mist-400` servent aux filets, pistes et barres neutres ; `ink-400`, `ink-600`, `ink-700` (gris bleutés) servent aux bordures de champ et au texte atténué. Autour du noyau : `jelly-600` pour les liens (`text-link`), `jelly-700` pour le texte dans une teinte primaire, `tangerine-400` pour le survol de l'accent, `sky-700` et `tangerine-600` pour les tracés de graphique.

**Couleurs de retour (succès, avertissement, erreur) : dérivées.** `success-700` (vert), `warning-700` (ocre) et `danger-600` / `danger-700` (rouge) ont été choisis pour passer le contraste AA et pour ne pas se confondre avec Vivid Tangerine, qui n'est jamais un signal d'erreur. À valider avec vos maquettes.

### Contrastes à connaître

| Paire | Rapport | Verdict |
| --- | --- | --- |
| Texte `dianne-900` sur `mist-100` (fond de page) | 10,8:1 | AAA |
| Texte blanc sur `dianne-900` (carte mise en avant) | 11,1:1 | AAA |
| Texte blanc sur `jelly-500` (bouton principal) | 4,6:1 | AA |
| Texte `dianne-900` sur `sky-500` | 6,0:1 | AA |
| Texte `dianne-900` sur `tangerine-500` | 5,1:1 | AA |
| Lien `text-link` (`jelly-600`) sur blanc | 5,6:1 | AA |
| Lien `text-link` sur `pattens-100` | 4,8:1 | AA |
| Texte `text-muted` (`ink-600`) sur blanc | 6,0:1 | AA |
| **Texte blanc sur `tangerine-500`** | **2,2:1** | **échec : à ne jamais faire** |
| **Texte `tangerine-500` sur blanc** | **2,2:1** | **échec : décoratif uniquement** |
| **Texte `sky-500` sur blanc** | **1,8:1** | **échec : décoratif uniquement** |

Règles qui en découlent : le texte sur Vivid Tangerine et sur Sky Blue est toujours en Blue Dianne (`on-accent`, `on-secondary`) ; Vivid Tangerine et Sky Blue ne servent jamais de couleur de texte sur fond clair (utilisez `sky-800` pour du texte dans une teinte ciel) ; Jelly Bean tient en texte sur blanc et sur le fond de page, mais sur une teinte pâle (Pattens Blue) on prend `text-link` ou `jelly-700` ; la bordure d'un champ ou d'une case est `border-control` (`ink-400`, 3,7:1) et non le filet décoratif `border-default`.

## Typographie

- **Manrope** (police principale, titres) : `display-60/40/32` (Bold) pour les titres de page, de landing et de section ; `heading-28/22/20/18/16` (SemiBold) pour les titres de carte, de modale et de bloc, et les grands chiffres.
- **Inter** (police secondaire, texte) : `body-28/22/20/18/16` (Medium) pour les phrases d'appui, descriptions et boutons larges ; `text-16-regular` et `text-14-regular` (Regular) pour la lecture ; `text-14` (Medium) pour l'interface (libellé, bouton, cellule) ; `text-12`, `text-12-bold`, `text-11` pour les aides, badges et mentions.
- Règle simple : un **titre** est en Manrope, tout ce qui **s'utilise ou se lit en continu** est en Inter. Pas de Manrope en texte courant, pas d'Inter en titre de page.
- Les interlignes sont écrits en pixels dans les styles ; ceux des titres Manrope sont resserrés (≈ 1,2) par rapport au texte (≈ 1,4).

## Ton et contenu

- Tout est en français ; l'interface s'adresse à l'utilisateur au vouvoiement (« Vos choix », « Accédez à votre espace »).
- Boutons : un verbe à l'infinitif ou à l'impératif court, première lettre en majuscule, sans point : « Réserver », « Voir les logements », « Annuler ».
- Titres : un groupe nominal clair. Le sous-titre explique l'usage en une phrase.
- Pas d'emoji. Les états s'écrivent en mots ; la couleur ne porte jamais seule un état.

## Espacement, rayons, ombres

- Rythme de 5 en 5 pour les écarts : `space-5`, `space-10` (défaut entre éléments liés), `space-15`, `space-20` (padding de carte, champ et modale), `space-30` entre grands groupes. `space-13` n'existe que pour le padding horizontal d'un bouton.
- Rayons : `radius-15` par défaut (boutons, champs, lignes de menu) ; `radius-18` pour les puces et conteneurs d'icône ; `radius-30` pour les grandes cartes, modales et badges ; `radius-full` pour les boutons ronds, compteurs et interrupteurs.
- Ombres rares, teintées de Blue Dianne : `shadow-popup` (modales), `shadow-raised` (cartes en relief), `shadow-overlay` (menus flottants), `shadow-knob` (interrupteur). Une liste ou un tableau n'a pas d'ombre.
- Gabarit d'écran : `AppHeader` de `size-header` (72px), `NavRail` de `size-rail` (116px), `SidebarMenu` de `size-sidebar` (240px), puis une carte blanche `radius-30` sur `bg-page`.

## Icônes

Hugeicons, contour arrondi de 1,5px, dessiné sur 24px : 167 icônes dans `Icon` (`Icon.names`) et dans `assets/Icons/icons.json`, dont `home-03`, `building-04`, `location-10` et `calendar-01`. Les 31 dernières sont propres à KASALYA : favori, messages, équipements (`wifi-01`, `smart-ac`, `cooking-pot`, `pool`, `electric-plugs`…), confiance (`shield-check`, `security-check`) et états de paiement (`alert-circle`, `clock-04`). Elles prennent la couleur du texte (`currentColor`). Jamais d'emoji ; si le jeu manque une icône, ajoutez-en une du même jeu.

## Logo

Le logo officiel KASALYA est fourni en six fichiers SVG, dans `assets/Logos/` : le **logo principal** (arche, nom KASALYA et signature, à la verticale), le **logo secondaire** (emblème carré en arche) et le **favicon** (arche seule), chacun en version **foncée** (Blue Dianne `#024251`, pour fonds clairs) et **claire** (Pattens Blue `#DDF1F6`, pour fonds sombres).

Le composant `Logo` les reprend tels quels (tracés inchangés, couleur via `currentColor`) et choisit la version selon la hauteur : moins de 29 px, favicon ; de 29 à 79 px, logo secondaire ; 80 px et plus, logo principal. On peut forcer le choix avec `variant="full" | "secondary" | "icon"`. `tone="light"` donne la version claire ; sur un fond Blue Dianne ou Jelly Bean, c'est elle qu'il faut. Dans un menu latéral repliable, `collapsible` affiche le favicon dans une pastille quand le menu est replié.

Règles : espace libre autour du logo égal à la largeur de l'arche ; jamais étiré, recoloré ou posé sur un fond qui ne respecte pas son contraste ; pas de recréation en texte (Manrope ne remplace pas le logo).

## Mouvement et états

Transitions de 150 ms sur le fond et la bordure ; l'interrupteur glisse en 200 ms. Survol : un cran de plus sur le fond (`mist-300` sur le fond de page, `primary-hover` sur Jelly Bean, `tangerine-400` sur Vivid Tangerine, `sky-400` sur Sky Blue). Désactivé : opacité 50 %. Focus clavier : anneau `focus-ring` (Blue Dianne, 2px, décalé de 2px) ; sur un champ, la bordure passe en Jelly Bean.

## Composants

80 composants en douze groupes : **Marque** (`Logo`, `Icon`), **Actions** (boutons, onglets, puces), **Données** (badges, tableau, pagination, cartes), **Formulaires** (champs, listes, cases, interrupteur), **Navigation** (menus, rail, en-tête, fil d'Ariane), **Retours** (bandeau, modale), **Authentification** (12 composants : `AuthLayout`, `AuthCard`, `PasswordInput`, `StepProgress`…), **Landing** (16 composants : `LandingHeader`, `Hero`, `PricingCard`, `FaqList`, `LandingFooter`…) **Métriques** (8 composants de tableau de bord : `ChartCard`, `LineChart`, `BarChart`, `DonutChart`…), et les trois groupes propres à KASALYA décrits plus bas. Chaque composant a son README (quoi fournir, quand l'utiliser, à éviter) et son aperçu.

**Variante propre à KASALYA** : le `Button` a deux variantes de plus que dans MaGestion, `accent` (Vivid Tangerine, texte Blue Dianne) et `secondary` (Sky Blue) ; l'ancien bouton neutre à contour s'appelle désormais `outline`. Les tons de graphique et de carte se nomment `primary`, `secondary`, `accent`, `danger`, `success`.

**Propres à KASALYA** (14 composants) :

- **Navigation** : `TabBar`, la barre d'onglets du bas de l'application mobile (cinq onglets, hauteur `size-tabbar`).
- **Logement** : `PropertyCard` (verticale, horizontale, squelette de chargement), `PhotoGallery`, `Amenity` et `AmenityList`, `HouseRules`, `TrustBadge` (« Annonce validée par KASALYA », « Propriétaire vérifié »).
- **Réservation** : `Calendar` de disponibilités avec prix par nuit, `DateRangePicker` (arrivée, départ, nombre de nuits), `GuestsStepper`, `PriceBreakdown` (nuits, ménage, taxe de nuitée, total).
- **Paiement** : `PaymentMethodOption` (Orange Money, MTN MoMo, Moov Money, Wave) et `PaymentStatus` (en attente de confirmation sur le téléphone, reçu, échec, délai dépassé).
- **Retours** : `EmptyState`. Et `StatusBadge` compte neuf statuts de plus : annonce (brouillon, en attente de validation, publiée, suspendue, désactivée) et réservation (en attente de paiement, en cours, terminée, remboursée).

Les montants s'écrivent en francs CFA avec `formatFcfa` (« 35 000 FCFA »), les dates au format `AAAA-MM-JJ`. Aucune photo ni logo d'opérateur n'est fourni : les cartes et la galerie affichent un fond Pattens Blue avec une maison, la pastille de `PaymentMethodOption` un sigle neutre.

**À adapter à KASALYA** : les dix statuts « document » de `StatusBadge` (livrée, facturée, impayé…, à garder pour les reçus), les modules de `ModuleOption` et `NavRail` et les libellés d'exemple viennent d'une application de gestion commerciale. Gardez la forme, changez les mots.

**Hors système** : la barre d'édition de texte, les témoignages et logos clients, la maquette d'e-mail, les drapeaux et les photos.
