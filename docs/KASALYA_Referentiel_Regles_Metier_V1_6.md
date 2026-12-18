---
title: KASALYA — Référentiel consolidé des règles métier (MVP Lancement Essentiel)
version: "1.6"
date: 2026-12-15
source: KASALYA_Referentiel_Regles_Metier_MVP_V1_6.pdf (33 pages)
confidentialite: CONFIDENTIEL — document de projet
---

# KASALYA — Référentiel consolidé des règles métier

**Plateforme de recherche et de réservation de logements meublés — MVP Lancement Essentiel**
**Version 1.6 — 15 décembre 2026 — Base de réalisation consolidée**
Document de référence pour la direction, la coordination technique, le design UI/UX, le développement et la recette QA.

> CONFIDENTIEL — DOCUMENT DE PROJET. Transcription fidèle du PDF : numérotation des articles, blocs et annexes conservés. En cas de doute, le PDF fait foi.

## FICHE DOCUMENTAIRE

| Élément | Valeur |
|---|---|
| Projet | KASALYA — Plateforme de réservation de logements meublés |
| Périmètre | MVP Lancement Essentiel |
| Version | 1.6 — Référentiel consolidé de réalisation |
| Date | 15 décembre 2026 |
| Statut | Base de réalisation ; validation de principe KASALYA, arbitrages du responsable de réalisation et confirmations externes identifiées |
| Destinataires | Direction KASALYA, coordination technique, designer UI/UX, développeurs, QA |

> **POSITIONNEMENT IMPORTANT**
>
> Ce référentiel définit les règles de fonctionnement retenues pour KASALYA. Il ne prétend pas reproduire une norme universelle : chaque plateforme définit ses propres conditions dans le respect du droit applicable. Les pratiques documentées d’Airbnb et de Booking.com servent de références de conception, et non de règles à reproduire automatiquement. La direction KASALYA a validé les grandes orientations de la V1.5 ; la V1.6 intègre les recommandations de la cliente et les arbitrages opérationnels du responsable de réalisation. Les conditions commerciales non définitivement arrêtées et les confirmations externes restent identifiées avant publication.

### Objet du document

Définir, de manière cohérente et exploitable, les règles qui gouvernent l'ensemble du parcours : inscription des propriétaires, création et validation des annonces, disponibilité, recherche, réservation, paiement, séjour, modification, annulation, remboursement, commission, reversement, abonnement, administration et protection des données. Le document sert de base commune à la conception UX/UI, aux API et contrôles backend, au modèle de données et aux scénarios de recette.

Mise à jour V1.5 : refonte de la politique d’annulation avec calcul progressif nuit par nuit, fenêtres de correction selon le délai entre confirmation et arrivée, traitement des annulations partielles, des départs anticipés et des non-présentations, mécanisme de réajustement lorsqu’une nuit est relouée via KASALYA, et harmonisation des impacts sur remboursements, commissions, recette QA et écrans UX/UI. Mise à jour V1.6 : acceptations concurrentes sans immobilisation avant paiement, expiration en fin de jour d’arrivée, verrou au déclenchement du paiement, modifications avant paiement, fenêtre gratuite temporelle, barème commun aux séjours de toute durée, départ anticipé et no-show harmonisés, déclaration d’arrivée simple, commission sur retenues, vlog unique et fermeture possible des comptes inactifs. Les blocs, annexes et scénarios QA de la V1.5 sont conservés et adaptés lorsque nécessaire.

La V1.6 constitue la base commune de conception, de développement et de recette, et non une certification de conformité juridique ou financière. Les orientations commerciales retenues et les arbitrages opérationnels sont distingués des paramètres à confirmer, des conditions PSP, des obligations légales et du contrôle de compatibilité avec le périmètre et le budget initial. Aucun paramètre encore indiqué comme « à valider » ne doit être codé en dur ni publié comme définitif. Toute extension hors périmètre doit être formalisée avant engagement ; les décisions ultérieures seront tracées dans les versions suivantes.

### Ce que signifie « solide »

- Une règle est compréhensible par le client, le propriétaire, l'administrateur et l'équipe technique.
- Chaque décision financière est affichée avant le paiement et conservée avec la réservation.
- Le backend et la base de données imposent les règles critiques ; l'application mobile ne fait qu'afficher le résultat.
- Les cas d'échec, de concurrence, de retard de paiement, de litige et d'annulation sont traités explicitement.
- Les fonctions hors périmètre du contrat MVP ne sont pas présentées comme déjà incluses.

### Références de pratique et limites

Airbnb propose plusieurs politiques d'annulation pour les séjours courts et longs, avec des délais et retenues différents. Booking.com permet aux établissements de définir des conditions par logement ou plan tarifaire, avec des pénalités calculées en montant, pourcentage ou nombre de nuitées et une règle distincte de non-présentation. Ces modèles démontrent qu'il n'existe pas un barème universel de 72 heures : KASALYA doit publier sa propre politique, compréhensible et acceptée avant paiement. Les règles locales impératives prévalent sur toute politique interne.

### Légende

| Mention | Interprétation |
|---|---|
| Règle recommandée | Règle de réalisation retenue ou proposition signalée explicitement comme restant à confirmer. |
| Paramètre à valider | Valeur proposée qui doit être approuvée par KASALYA avant lancement. |
| Confirmation externe | Point à confirmer par CinetPay, un conseil juridique, la fiscalité ou une autorité compétente. |
| Hors MVP / évolution | Fonction non incluse dans le périmètre actuel ou à chiffrer séparément. |

## Sommaire fonctionnel

- Bloc 01 — Conditions générales et accès à la plateforme
- Bloc 02 — Adhésion, vérification et obligations des propriétaires
- Bloc 03 — Création, contrôle et publication des annonces
- Bloc 04 — Disponibilité et gestion du calendrier
- Bloc 05 — Recherche, réservation, modification et prolongation
- Bloc 06 — Tarification et transparence des prix
- Bloc 07 — Paiement, confirmation et sécurité des transactions
- Bloc 08 — Annulation par le client, départ anticipé et non-présentation
- Bloc 09 — Annulation par le propriétaire et fiabilité du compte
- Bloc 10 — Remboursements, réclamations et litiges
- Bloc 11 — Commission, comptabilité de réservation et règlement des propriétaires
- Bloc 12 — Abonnements Classique et Premium
- Bloc 13 — Conditions du séjour et responsabilités des parties
- Bloc 14 — Notifications, administration et traçabilité
- Bloc 15 — Données personnelles, sécurité et conservation
- Annexes — Flux opérationnels, barème d'annulation, statuts, critères QA et décisions avant lancement

## BLOC 01 | CONDITIONS GÉNÉRALES ET ACCÈS À LA PLATEFORME

### 1.1. Nature du service

KASALYA met en relation des clients qui recherchent un logement meublé pour des séjours de courte ou de plus longue durée avec des propriétaires ou gestionnaires habilités à proposer ces logements. Le rôle contractuel exact de KASALYA — intermédiaire, mandataire, prestataire d'encaissement ou autre — doit être décrit dans les CGU, les contrats propriétaires et les accords avec le prestataire de paiement. L'interface ne doit pas laisser croire que KASALYA est propriétaire de chaque logement.

### 1.2. Création et accès au compte client

La réservation nécessite un compte client actif. Les informations minimales proposées sont : nom, prénom, numéro de téléphone vérifiable, adresse e-mail, pays de résidence si nécessaire et informations de réservation. La plateforme ne collecte que les données nécessaires à la réservation, au paiement, à la sécurité et au support.

### 1.3. Âge et capacité juridique

Le titulaire qui effectue la réservation doit être majeur (18 ans minimum) et disposer de la capacité juridique nécessaire. Les personnes mineures peuvent séjourner uniquement dans les conditions prévues par la loi et les règles du logement, sous la responsabilité d'un adulte réservant. Les contrôles d'identité renforcés ne sont déclenchés que lorsque le risque, le fournisseur ou une obligation légale le justifie.

### 1.4. Conditions de réservation

Le client doit sélectionner des dates valides, respecter la capacité maximale du logement, déclarer le nombre exact de voyageurs et accepter les conditions du logement ainsi que la politique d'annulation applicable. Il peut réaliser plusieurs réservations simultanées pour des logements distincts. Une même période ne peut pas être confirmée deux fois pour un même logement.

### 1.5. Paramètres de lancement

Devise d'affichage et de paiement : FCFA BCEAO (XOF). Fuseau de référence pour les horaires du logement : heure locale du lieu du séjour ; pour les logements en Côte d'Ivoire, Africa/Abidjan. Fenêtre de réservation proposée : jusqu'à six mois à l'avance. Durée minimale : une nuit. Aucun plafond commercial global de durée de séjour n’est imposé au MVP ; le choix du client reste limité par les disponibilités, la fenêtre d’ouverture du calendrier et les contraintes juridiques et de paiement. Les séjours de 28 nuits ou plus suivent le moteur commun (voir 5.9 et 8.8). La fenêtre d’ouverture à six mois est distincte de la durée du séjour.

> **RÈGLE DE COHÉRENCE**
>
> Le prix total, les conditions d'annulation, les horaires, la capacité et les frais obligatoires doivent être affichés avant que le client confirme et paie. Cette exigence rejoint le principe d'information précontractuelle prévu par la loi ivoirienne relative à la consommation.

## BLOC 02 | ADHÉSION, VÉRIFICATION ET OBLIGATIONS DES PROPRIÉTAIRES

### 2.1. Profil propriétaire

Un propriétaire peut être une personne physique ou morale, ou un mandataire disposant d'une autorisation vérifiable. Le compte doit identifier la personne ou l'entité responsable, ses coordonnées, son représentant, et les informations nécessaires au règlement futur des sommes dues.

### Pièces et informations proposées :

- Pièce d'identité valide du propriétaire ou du représentant légal ; pour une société, documents d'immatriculation et identité du représentant habilité.
- Justificatif de propriété, document de gestion ou mandat explicite permettant de proposer le logement.
- Adresse et coordonnées de contact ; coordonnées bancaires ou Mobile Money au nom du bénéficiaire ou dûment justifiées.
- Déclarations sur l'exactitude de l'annonce, le respect des règles locales, la sécurité et la disponibilité du logement.

### 2.2. Obligations permanentes

Le propriétaire maintient les informations, les prix, les équipements, les photos, la capacité, les règles d'accueil et le calendrier à jour. Il honore les réservations confirmées, remet un logement propre et conforme, communique les instructions d'arrivée et signale sans délai tout incident, indisponibilité, danger ou changement substantiel.

### 2.3. Contrôle et suspension

KASALYA peut demander des justificatifs complémentaires, suspendre une annonce ou limiter un compte en cas de fraude, de risque pour les personnes, de document falsifié, de non-conformité grave ou de manquements répétés. Une mesure urgente de protection peut être prise immédiatement ; hors urgence, le propriétaire est informé du motif et peut présenter ses observations. Les réservations déjà confirmées sont examinées individuellement et ne sont pas annulées automatiquement par la simple suspension du compte.

### 2.4. Traçabilité

La date de vérification, les pièces contrôlées, le résultat, l'agent responsable et les éventuelles demandes de correction sont enregistrés. Les justificatifs sensibles sont accessibles uniquement aux personnes habilitées et conservés pendant une durée définie selon leur finalité et les obligations applicables.

## BLOC 03 | CRÉATION, CONTRÔLE ET PUBLICATION DES ANNONCES

### 3.1. Types de logements

Le périmètre proposé comprend studios, appartements, villas, maisons et résidences meublées. La possibilité de commercialiser des chambres individuelles ou des unités multiples au sein d'une même résidence doit être arbitrée : techniquement, chaque unité pouvant être réservée séparément doit être modélisée comme une unité réservable distincte.

### 3.2. Informations obligatoires

Une annonce doit inclure au minimum : titre, description factuelle, localisation, type de logement, capacité maximale, nombre de chambres et couchages, équipements, tarif, frais éventuels, règles du logement, horaires d'arrivée et de départ, conditions d'annulation, photos récentes et informations de contact opérationnelles.

Les équipements sensibles ou déterminants doivent être explicitement décrits, qu'ils soient présents ou absents : eau courante, électricité, sanitaires, climatisation, Wi-Fi, cuisine, parking, sécurité, accès et couchages. Les caractéristiques non vérifiées ne doivent pas être présentées comme garanties.

### 3.3. Photos et qualité du contenu

Proposition de lancement : au moins cinq photos récentes, nettes et représentatives. Les photos doivent correspondre au logement effectivement proposé, ne pas masquer un défaut matériel et ne pas contenir d'images trompeuses. Un shooting professionnel n'est pas inclus au MVP, sauf prestation commerciale distincte.

### 3.4. Validation administrative

Toute annonce est soumise à contrôle avant sa première publication. L'administration peut : approuver, rejeter avec motif, ou demander une correction. Les changements sensibles (identité du propriétaire, adresse, capacité, photos principales, sécurité, conditions ou prix manifestement incohérents) peuvent déclencher une nouvelle vérification.

| Statut annonce | Signification |
|---|---|
| Brouillon | Non soumise ou incomplète ; invisible dans la recherche. |
| En vérification | Soumise à KASALYA ; non réservable. |
| Publiée | Visible et réservable selon le calendrier et les autres contrôles. |
| Correction requise | Retour au propriétaire avec liste des éléments à corriger. |
| Suspendue | Nouvelles réservations bloquées ; réservations confirmées traitées séparément. |
| Retirée | Annonce retirée à la demande du propriétaire ou par décision motivée. |

## BLOC 04 | DISPONIBILITÉ ET GESTION DU CALENDRIER

> **PRINCIPE RETENU POUR KASALYA**
>
> Après validation et publication, les dates situées dans la fenêtre de réservation autorisée sont considérées comme disponibles par défaut. Le propriétaire n'a pas à ouvrir chaque journée une par une ; il doit en revanche fermer les dates où le logement est occupé, en maintenance ou autrement indisponible.

### 4.1. Disponibilité par nuit, pas par statut global

Le statut général de l'annonce (publiée ou suspendue) est distinct du calendrier. Une réservation du 15 au 20 bloque uniquement les nuits du 15, 16, 17, 18 et 19. Le 20 est le jour de départ et n'est pas une nuit réservée. Les autres périodes ouvertes restent réservables.

### 4.2. Ouverture par défaut et fermetures manuelles

À la publication, les dates comprises dans la fenêtre autorisée sont ouvertes par défaut, sauf périodes préalablement fermées. Le propriétaire doit bloquer les dates indisponibles, y compris en cas de location en dehors de KASALYA, d'occupation personnelle, de travaux ou de maintenance. Une période bloquée manuellement ne peut pas être réservée par le client.

### 4.3. Réservations successives

Deux réservations peuvent être confirmées sur une même annonce si leurs nuits ne se chevauchent pas et si le délai de remise en état est respecté. Par défaut, arrivée à 14 h et départ à 12 h ; ces horaires peuvent être personnalisés avant publication. Si le nettoyage nécessite davantage de temps, un intervalle de préparation doit être paramétré et bloqué automatiquement.

### 4.4. Vérification de disponibilité

La disponibilité est calculée côté backend à partir de la période demandée, de la capacité, des fermetures manuelles, des réservations confirmées, des blocages temporaires, de la maintenance et du délai de préparation. Si une partie de la période demandée est indisponible, la réservation complète est refusée et le client doit choisir d'autres dates ; aucune réservation partielle ne peut être imposée. Les demandes en attente ou acceptées non payées ne bloquent pas les nuits ; seul un verrou de paiement actif, un rapprochement PSP, une réservation confirmée ou une fermeture effective empêche une réservation concurrente. La disponibilité est revérifiée lors de l’acceptation puis du déclenchement du paiement (bloc 05).

### 4.5. Synchronisation externe

Au MVP, le propriétaire est responsable de déclarer les réservations obtenues hors KASALYA en fermant les dates correspondantes. Une synchronisation iCal ou avec des channel managers constitue une évolution à étudier ; elle ne doit pas être supposée disponible au lancement.

### 4.6. Suspension de l'annonce

La suspension empêche les nouvelles réservations, mais ne modifie pas les réservations déjà confirmées. Si une réservation doit être annulée parce que le logement est devenu dangereux ou légalement indisponible, elle suit le processus d'annulation par le propriétaire ou par l'administration.

## BLOC 05 | RECHERCHE, RÉSERVATION, MODIFICATION ET PROLONGATION

### 5.1. Mode de réservation

Chaque annonce publiée doit utiliser l'un des deux modes de réservation, choisi par le propriétaire dans les paramètres de l'annonce : (A) réservation instantanée ou (B) réservation sur demande. Le mode est défini annonce par annonce, pas globalement pour tout le compte propriétaire. Le moteur de disponibilité, de blocage, de paiement et de confirmation reste commun aux deux modes. Par prudence, le mode « Sur demande » est proposé par défaut à la première publication ; le propriétaire peut activer le mode instantané après avoir confirmé que son calendrier est tenu à jour. Le changement de mode s'applique aux nouvelles demandes et ne modifie jamais les réservations ou demandes déjà engagées.

### 5.2. Mode A — réservation instantanée

Le client choisit le logement, les dates et le nombre de voyageurs. Le backend vérifie l'annonce, la capacité, les règles du logement, le calendrier, les éventuels délais de préparation et le prix. Lorsque le client déclenche le paiement, si les dates sont libres, le backend crée atomiquement un blocage exclusif de 15 minutes avant d’ouvrir le paiement CinetPay. La réservation est confirmée uniquement après vérification serveur d'un paiement réussi. Le propriétaire est notifié après confirmation. Si le paiement échoue de manière certaine, le blocage est libéré ; si le statut est incertain, appliquer la procédure de rapprochement du bloc 07.

### 5.3. Mode B — réservation sur demande

Le client sélectionne les dates et envoie une demande sans être débité. Le propriétaire dispose de 12 heures à compter de l’envoi pour accepter ou refuser, sans dépasser la fin du jour d’arrivée prévu (heure locale du logement). Pendant cette période, la demande n’entraîne aucun blocage exclusif des nuits : le logement reste réservable et d’autres demandes peuvent être reçues. L’interface informe clairement le client qu’il ne s’agit pas d’une réservation confirmée et qu’aucun paiement n’a été effectué. Le client peut retirer sa demande avant paiement engagé, même après acceptation, sans frais ni pénalité ; le propriétaire peut refuser une demande en attente avec un motif interne.

À l’acceptation, le backend vérifie de nouveau la disponibilité et les conditions. Si les dates restent réservables (ou seulement temporairement verrouillées, auquel cas l’accès au paiement est suspendu), la demande peut être acceptée sans créer de verrou exclusif. L’acceptation est conditionnelle : les dates ne sont garanties qu’après confirmation du paiement.

Le système communique au client le prix accepté, figé jusqu’à l’expiration de cette demande, et l’accès au paiement. Il peut déclencher le paiement jusqu’à la fin du jour d’arrivée prévu, à 23 h 59 min 59 s dans le fuseau du logement, sous réserve de disponibilité et des conditions d’accueil.

À minuit, une demande non payée et sans session de paiement active ni rapprochement PSP expire ; c’est la demande qui expire, pas l’annonce. En cas de refus ou d’absence de réponse au terme des 12 heures (ou à la fin du jour d’arrivée si elle survient plus tôt), la demande est clôturée et les parties sont informées.

Dès que le client déclenche effectivement le paiement, le backend recontrôle les nuits et crée atomiquement le verrou exclusif de 15 minutes avant d’ouvrir CinetPay. Une session engagée avant l’échéance reste traitée selon le bloc 07, même si elle franchit minuit. La réservation devient ferme uniquement après succès vérifié côté serveur.

### 5.4. Demandes concurrentes et acceptations simultanées

Plusieurs clients peuvent soumettre et obtenir l’acceptation conditionnelle de demandes portant sur les mêmes nuits. Ni l’envoi ni l’acceptation n’immobilisent le calendrier. Au déclenchement du paiement, le backend

recontrôle et verrouille les nuits dans une transaction atomique ; un seul client peut obtenir le verrou pour une période incompatible. Les autres demandes acceptées restent en attente de disponibilité, sans ouverture d’une transaction concurrente ni débit. Si le verrou est libéré après échec définitif ou expiration sans débit possible, les demandes encore valides redeviennent payables. En cas de succès confirmé, les demandes incompatibles, acceptées ou en attente, sont clôturées avec le motif « Dates devenues indisponibles », sans frais ni pénalité et sans les compter comme des annulations imputables au propriétaire. Les parties sont notifiées. Le propriétaire ne doit jamais pouvoir confirmer deux réservations qui se chevauchent ; les acceptations conditionnelles ne constituent pas des confirmations.

### 5.5. Étapes communes et confirmation

Parcours commun : (1) Le client recherche et sélectionne un logement, ses dates et le nombre de voyageurs. (2) Le backend contrôle l'annonce, la capacité, les règles, les dates, les éventuelles fermetures et le prix. (3) Selon le mode de l'annonce, le client peut déclencher le paiement (mode instantané) ou soumet une demande sans paiement, puis attend son acceptation conditionnelle (mode sur demande). (4) Avant toute ouverture du paiement, le backend recontrôle les dates et obtient un blocage exclusif de 15 minutes. (5) Le paiement est initié avec une référence unique CinetPay. (6) Le backend vérifie le statut réel, le montant, la devise et la référence. (7) En cas de succès vérifié, le blocage devient une réservation confirmée. (8) Le client et le propriétaire sont notifiés. Les demandes incompatibles sont clôturées après confirmation ; le rapprochement PSP suit le bloc 07.

### 5.6. Réservations simultanées

Deux clients peuvent consulter les mêmes dates, mais un seul peut obtenir le blocage exclusif. Le verrouillage doit être atomique et protégé par la base de données. Si un autre client tente de réserver les mêmes nuits pendant le blocage, il reçoit un message indiquant que les dates sont temporairement indisponibles et est invité à relancer la recherche. Pour une demande déjà acceptée, l’interface indique que le paiement est temporairement indisponible ; elle permet de réessayer seulement si le verrou est libéré et si la demande demeure valide. La première demande qui obtient le verrou bénéficie de la priorité de paiement, et non le premier débit parmi plusieurs transactions concurrentes.

### 5.7. Modification d'une réservation

Avant paiement engagé, une demande peut être modifiée (dates, nombre de voyageurs, durée). Le backend vérifie à nouveau la disponibilité, la capacité, les règles, le prix et les délais ; toute modification substantielle invalide l’acceptation précédente en mode sur demande et requiert une nouvelle acceptation. Une demande modifiée suit le délai de réponse de 12 heures, borné par la fin du nouveau jour d’arrivée. Une modification ne peut jamais créer un chevauchement confirmé. Pendant une session de paiement ou un rapprochement PSP, aucune modification directe n’est autorisée. Après confirmation du paiement, les dates, le nombre de voyageurs facturé et le prix initial ne sont pas modifiés directement : changement de séjour = annulation puis nouvelle réservation ; réduction = annulation partielle (bloc 08), sans re-tarification des nuits conservées ; prolongation = ajout distinct selon 5.8. Le prix accepté et la réservation initiale restent inchangés jusqu’à l’issue de la procédure applicable. Les changements de voyageurs sans conséquence financière restent soumis aux conditions de capacité et au traitement administratif si nécessaire.

### 5.8. Prolongation

Le client peut demander une prolongation avant l'heure de départ prévue. Le backend vérifie les nuits supplémentaires, les réservations futures et le temps de préparation. Si elles sont libres, le propriétaire confirme la demande ; le client paie le supplément. La prolongation n'est enregistrée qu'après confirmation du paiement. Une réservation future déjà confirmée a priorité et ne peut pas être déplacée pour satisfaire une prolongation. La prolongation est un ajout distinct aux nuits déjà confirmées, pas une modification rétroactive. Le paiement complémentaire est rattaché à la réservation initiale, avec son propre verrou et sa propre référence. La fenêtre gratuite de la réservation initiale n’est pas relancée ; pour les nuits ajoutées, le barème initial accepté s’applique, sans nouvelle fenêtre gratuite (précision opérationnelle retenue pour éviter un contournement).

### 5.9. Durée et séjour long

Minimum : une nuit. Aucun plafond commercial global de durée n’est imposé au MVP. Les séjours de 28 nuits ou plus sont réservables par le même moteur de disponibilité, paiement intégral, confirmation, prolongation et annulation nuit par nuit, sous réserve de disponibilité, fenêtre d’ouverture du calendrier, plafonds PSP et conformité juridique. Aucun échéancier de paiement, préavis ou module long séjour spécifique n’est développé au MVP. Une politique dédiée (annulation, préavis, paiement échelonné, dépôt, responsabilités et règles locatives) pourra être étudiée en V2 ; toute exigence impérative applicable prévaut avant commercialisation (8.8).

## BLOC 06 | TARIFICATION ET TRANSPARENCE DES PRIX

### 6.1. Base tarifaire

Le prix de base est exprimé en FCFA par nuit. Le propriétaire peut modifier ses tarifs pour les nouvelles réservations. Les changements de prix ne modifient jamais le montant d'une réservation déjà confirmée. La tarification saisonnière, week-end ou événementielle peut être activée si le calendrier tarifaire est inclus dans le MVP ; sinon, un tarif unique par annonce est appliqué au lancement.

### 6.2. Détail obligatoire avant paiement

Le récapitulatif doit afficher clairement : prix par nuit, nombre de nuits, montant hébergement, frais de ménage, suppléments voyageurs, frais obligatoires, taxes applicables, réduction éventuelle, montant total à payer en ligne et caution éventuelle à payer séparément. Aucun frais obligatoire ne peut être révélé seulement après paiement.

### 6.3. Caution et frais annexes

Une caution peut être prévue pour certains logements. Dans le MVP, si elle est collectée directement par le propriétaire hors plateforme, cela doit être écrit sans ambiguïté avant paiement : montant, mode de collecte, délai et conditions de restitution, justificatifs possibles en cas de retenue. KASALYA ne doit pas afficher cette somme comme encaissée par elle. La caution ne peut pas servir à couvrir automatiquement une commission ou des frais PSP.

### 6.4. Prix figé et preuve

Le prix accepté au moment de la réservation est enregistré comme un instantané : nombre de nuits, tarif par nuit, frais, taxes, réduction, montant total, commission applicable et version de politique d'annulation. Le reçu et le détail de réservation doivent permettre de reconstituer le calcul. En mode sur demande, le prix accepté est figé jusqu’à l’expiration de la demande ; une modification avant paiement déclenche un nouveau calcul et une nouvelle acceptation. Le client valide le récapitulatif définitif avant le déclenchement du paiement. À la confirmation, la version de politique et les prix par nuit sont conservés ; la commission est figée selon 11.3.

### 6.5. Promotions et prix anormaux

Les promotions doivent avoir une période, une portée et des conditions lisibles. Une modification manifestement anormale peut être signalée pour contrôle administratif. L'administration ne modifie pas silencieusement le prix d'une réservation payée.

## BLOC 07 | PAIEMENT, CONFIRMATION ET SÉCURITÉ DES TRANSACTIONS

### 7.1. Mode de paiement

Modèle proposé : paiement intégral à la réservation via le compte marchand KASALYA chez CinetPay, uniquement pour les moyens de paiement effectivement activés et autorisés. Les moyens envisagés sont Wave, Orange Money, MTN Money, Moov Money et carte Visa/Mastercard, sous réserve de validation du dossier marchand et de tests réels. Le circuit métier prévu est l’encaissement par CinetPay pour le compte marchand KASALYA, puis le règlement différé des propriétaires (11.5) ; son autorisation contractuelle et réglementaire reste une condition préalable à la production.

### 7.2. Blocage temporaire

Après un dernier contrôle des dates, le backend crée un blocage exclusif avant d'ouvrir le parcours de paiement. Durée cible proposée : 15 minutes, ajustable après tests CinetPay et retours d'usage. Le compte à rebours et son échéance sont affichés au client. Un délai différent peut être configuré par moyen de paiement si les temps réels l'exigent. Dans les deux modes, le verrou naît au déclenchement effectif du paiement, jamais à la seule acceptation de la demande. Une seule session incompatible peut être active. À l’échéance, si aucune transaction n’a été initiée et qu’aucun débit n’est possible, le verrou est libéré ; sinon le bloc 7.4 s’applique. Si le jour d’arrivée s’achève pendant une session déjà ouverte, celle-ci se résout selon 7.4 ; aucune nouvelle session n’est ouverte après l’échéance.

### 7.3. Confirmation serveur obligatoire

La réservation n'est confirmée que lorsque le backend a vérifié auprès de CinetPay que la transaction correspond à la bonne référence, au bon montant, à la bonne devise et à un statut de succès. Le retour navigateur ou le message affiché dans l'application ne constitue jamais une preuve suffisante. Le webhook doit être validé selon les mécanismes disponibles, puis rapproché avec la vérification de statut serveur.

### 7.4. Paiements en attente ou ambigus

Le délai de 15 minutes est le délai accordé au client pour initier et finaliser le paiement ; il ne constitue pas une autorisation de libérer les dates si la transaction est encore en attente ou si un débit est plausible. Si CinetPay retourne PENDING, INITIATED, UNKNOWN ou si la notification attendue manque alors que le client signale un débit, le blocage passe à l'état « Rapprochement PSP » et demeure exclusif. Le backend interroge le statut canonique de la transaction, traite les webhooks de façon idempotente et interdit une nouvelle tentative de paiement incompatible. En cas de succès vérifié, la réservation est confirmée si les dates sont toujours protégées. En cas d'échec final confirmé par le PSP, le blocage est libéré. Si le résultat demeure incertain au-delà du délai opérationnel défini, un incident est créé et transmis à l'administration pour rapprochement auprès de CinetPay ; les dates ne sont pas libérées automatiquement tant qu'un débit reste possible. Si un paiement est finalement confirmé alors que les dates ne peuvent plus être attribuées, KASALYA ouvre un traitement prioritaire de remboursement intégral ou propose un relogement uniquement avec l'accord du client.

### 7.5. Protection contre les doubles débits

Chaque réservation et chaque tentative de paiement disposent d'une référence unique. Une seule tentative est active à la fois. Les opérations de confirmation et de remboursement sont idempotentes : un webhook reçu deux fois ne crée ni deux paiements, ni deux confirmations, ni deux remboursements. Les montants reçus doivent être rapprochés avec le montant attendu.

### 7.6. Sécurité des secrets

Les clés API et secrets CinetPay restent côté serveur, dans une configuration sécurisée. Ils ne sont jamais embarqués dans le code mobile, le frontend web, les journaux ou les dépôts Git. KASALYA ne stocke pas les données complètes de carte bancaire. Les accès au compte marchand sont limités aux personnes autorisées et protégés par authentification forte lorsque disponible.

### 7.7. Reçu et statuts

Après confirmation, le client reçoit un reçu comportant la référence de transaction, la référence de réservation, la date, le montant, la devise et le moyen de paiement. Les statuts proposés sont : Initié, En attente, Réussi, Échoué, Annulé, Remboursement en cours, Partiellement remboursé et Remboursé. Le statut financier doit être séparé du statut de réservation.

## BLOC 08 | ANNULATION PAR LE CLIENT, DÉPART ANTICIPÉ ET NON-PRÉSENTATION

> **RÈGLE DE CONCEPTION**
>
> Une politique d’annulation doit être lisible avant paiement et couvrir les cas usuels comme les cas limites : annulation totale, réduction partielle, réservation de dernière minute, départ anticipé, non-présentation, incident imputable au logement et réattribution ultérieure d’une nuit. Pour les séjours de toute durée autorisée, le moteur commun applique d’abord la fenêtre gratuite après confirmation, puis le barème progressif nuit par nuit. Les orientations sont retenues pour la réalisation, sous réserve du droit applicable et des conditions contractuelles.

### 8.1. Barème progressif calculé nuit par nuit (toute durée autorisée)

Après expiration de la fenêtre gratuite décrite à l’article 8.2, l’annulation totale ou partielle d’un séjour de toute durée est calculée séparément pour chaque nuit annulée et non consommée ; les nuits consommées restent dues selon 8.4. L’heure de référence d’une nuit est l’heure de check-in configurée sur l’annonce et enregistrée avec la réservation, appliquée à la date de cette nuit (14 h par défaut). Le délai est mesuré en heures exactes à partir de la demande d’annulation enregistrée côté serveur, dans le fuseau horaire du logement. La pénalité est calculée sur le prix hébergement de chaque nuit, tel qu’enregistré au moment de la confirmation. Les pourcentages retenus restent inchangés et doivent figurer dans les documents contractuels applicables.

- À 168 heures ou plus avant l’heure de référence de la nuit : pénalité de 0 % ; remboursement de 100 % du montant hébergement éligible de cette nuit.
- De 72 heures incluses à moins de 168 heures : pénalité de 25 % ; remboursement de 75 %.
- De 24 heures incluses à moins de 72 heures : pénalité de 50 % ; remboursement de 50 %.
- À moins de 24 heures : pénalité de 100 % ; aucun remboursement du montant hébergement de cette nuit.

Les seuils sont inclusifs à leur borne inférieure : exactement 7 jours = 0 % ; exactement 72 heures = 25 % ; exactement 24 heures = 50 %. Le jour de départ (check-out) n’est pas une nuit facturée.

### 8.2. Fenêtre gratuite après confirmation de la réservation

Phase 1 — À compter de la confirmation effective du paiement par le serveur (date/heure enregistrée), la fenêtre gratuite est de 24 heures si la confirmation intervient au moins 168 heures (7 jours) avant l’heure d’arrivée prévue ; elle est de 30 minutes si elle intervient moins de 168 heures avant cette heure, y compris le jour même après l’heure théorique de check-in. En mode sur demande, ni l’envoi ni l’acceptation du propriétaire ne déclenchent cette fenêtre. Pendant la fenêtre ouverte, l’annulation totale ou la réduction partielle ne génère aucune pénalité d’hébergement sur les nuits annulées, indépendamment du délai propre à chaque nuit. La gratuité est appréciée par l’horodatage serveur de la demande d’annulation effectivement soumise ; la simple consultation d’une simulation ne réserve pas le tarif. La fenêtre prend fin à l’échéance exacte (24 h ou 30 min) et n’est pas réinitialisée par une modification, une réduction ou une prolongation. La déclaration d’arrivée (13.3) est horodatée et constitue un élément de preuve ; elle ne met pas automatiquement fin au délai, et son absence ne le prolonge jamais. Les consommations effectives ou abus contestés pendant la fenêtre sont examinés manuellement selon le bloc 10, sans inventer une pénalité automatique.

Phase 2 — À l’échéance exacte et au-delà, le barème de 8.1 s’applique à chaque nuit annulée, avec les règles de séjour de 8.4 et 8.5. Les frais, taxes, cautions et prestations distinctes suivent 8.6.

Exemple : paiement confirmé à 18 h 05 le jour d’arrivée (check-in théorique 14 h) ; annulation à 18 h 34 : gratuite ; à 18 h 35 : barème applicable.

### 8.3. Annulation totale ou réduction partielle avant l’arrivée

En cas d’annulation totale, pendant la fenêtre gratuite (8.2), aucune pénalité d’hébergement n’est appliquée ; après échéance, le barème de l’article 8.1 s’applique à chacune des nuits annulées. En cas de réduction du séjour, seules les nuits retirées sont recalculées : gratuites dans la fenêtre, puis soumises au barème après échéance ; les nuits conservées restent confirmées au prix et aux conditions initialement acceptés. La réduction porte sur les nuits en début ou en fin de période, sans créer de séjour discontinu (précision de réalisation). Une modification directe de dates après paiement est interdite (5.7) : un déplacement complet nécessite annulation puis nouvelle

réservation ; une prolongation suit 5.8. Aucune re-tarification rétroactive des nuits confirmées ni redémarrage de la fenêtre gratuite. Le client voit le détail du calcul et le montant remboursable avant de valider. Le backend recalcule à l’horodatage de la confirmation d’annulation et demande un nouvel accord si le résultat a changé.

### 8.4. Départ anticipé après le check-in

Lorsqu’un client quitte volontairement le logement avant la date de départ prévue, les nuits effectivement consommées restent dues à 100 %. Après expiration de la fenêtre gratuite, les nuits non consommées annulées sont traitées selon le barème progressif de l’article 8.1, nuit par nuit, à partir de l’horodatage serveur de la demande d’annulation ou du départ anticipé effectivement signalé. Il n’existe plus de plafond de retenue d’une nuit supplémentaire. Le départ anticipé ne doit procurer aucun avantage par rapport à une annulation volontaire équivalente. En cas de départ signalé pendant la fenêtre gratuite, appliquer 8.2 et examiner manuellement les consommations ou contestations. La déclaration d’arrivée du client constitue un élément de preuve ; son absence n’autorise pas un remboursement supplémentaire. Les nuits non consommées libérées redeviennent réservables selon les contrôles de calendrier. Si le départ est causé par un logement dangereux, inaccessible ou substantiellement non conforme, la retenue ne s’applique pas automatiquement : le dossier est traité comme une réclamation selon le bloc 10. Toute réattribution de nuit pénalisée est examinée selon 8.9.

### 8.5. Non-présentation (no-show)

Le client doit prévenir le propriétaire en cas de retard. Une non-présentation ne peut être signalée qu’après un délai de grâce de trois heures suivant l’heure d’arrivée convenue (ou l’heure de check-in prévue en l’absence d’un accord différent), et après au moins une tentative raisonnable de joindre le client. Pour une réservation tardive le jour même, ce délai ne commence jamais avant la confirmation de la réservation ; l’heure d’arrivée convenue doit tenir compte de la possibilité réelle d’accueil. Le client est informé et peut contester. La seule absence de déclaration d’arrivée n’est jamais une preuve suffisante de no-show. Après constatation et confirmation administrative du no-show, la première nuit est retenue à 100 % ; les autres nuits non consommées sont libérées et soumises au barème de 8.1 à l’horodatage du signalement recevable, après vérification. Pour une seule nuit, la retenue représente la totalité du montant hébergement. Une arrivée tardive annoncée dans un délai raisonnable ne doit pas être automatiquement qualifiée de no-show. Les exceptions relèvent de 8.7 et du bloc 10 ; les éventuels crédits après réattribution relèvent de 8.9.

### 8.6. Frais annexes, taxes et remboursements

Les taux de pénalité s’appliquent au montant hébergement de chaque nuit, et non automatiquement aux cautions, frais annexes distincts ou prestations non fournies. Les frais de service non fournis et les frais annexes non engagés sont réexaminés et remboursés selon les conditions affichées et le droit applicable. Les frais du prestataire de paiement (PSP) ne sont pas déduits du remboursement du client par défaut ; KASALYA les supporte dans son modèle économique, sauf règle contraire transparente, acceptée et juridiquement validée. Les taxes sont ajustées selon leur régime applicable. Les montants en FCFA sont calculés par nuit, additionnés, puis arrondis une seule fois au franc CFA le plus proche.

### 8.7. Force majeure, erreur et exceptions

Les situations exceptionnelles (événement majeur, hospitalisation, sinistre, interdiction administrative, logement dangereux ou impropre, erreur imputable à KASALYA, double débit ou impossibilité légitime) font l’objet d’un examen humain et documenté. Le barème standard ne s’applique pas mécaniquement lorsqu’il serait contraire au droit applicable ou aux circonstances établies. La décision, les justificatifs, le calcul initial et tout ajustement sont historisés. Les conditions définitives doivent être relues dans les CGU/CGV et le contrat propriétaire par un conseil compétent.

> **EXEMPLE SIMPLE — UNE NUIT**
>
> Réservation : 50 000 FCFA pour la nuit du 15 au 16, arrivée prévue le 15 à 14 h. Si la réservation a été confirmée suffisamment tôt et que le client annule dans la fenêtre gratuite applicable, aucun montant hébergement n’est retenu. Hors fenêtre gratuite : à 48 h de l’heure de référence, la pénalité proposée est de 50 %, soit 25 000 FCFA ; à 24 h exactes, elle reste de 50 % ; à 23 h 59, elle passe à 100 %, soit 50 000 FCFA. Le prix et le délai sont calculés pour cette nuit précise.

### 8.8. Réservations de 28 nuits ou plus

Les séjours d’au moins 28 nuits sont autorisés au MVP sans plafond commercial global, selon les mêmes conditions que les autres durées : paiement intégral, fenêtre gratuite de 24 h ou 30 min en fonction du délai entre confirmation et première arrivée, barème nuit par nuit, mêmes règles de départ anticipé, non-présentation et réattribution. La commission suit la tranche de durée applicable (8 nuits et plus). La commercialisation effective reste conditionnée aux plafonds de paiement, à la disponibilité et aux règles juridiques éventuellement spécifiques aux séjours prolongés. Aucun échéancier, préavis ou mécanisme de résiliation spécifique n’est présumé inclus : ces évolutions pourront être étudiées en V2. Si une obligation impérative ou une limitation PSP empêche le parcours commun, l’annonce ou la période concernée ne doit pas être commercialisée dans des conditions incompatibles.

### 8.9. Réattribution ultérieure d’une nuit ayant donné lieu à retenue

Toute nuit ayant donné lieu à une pénalité ou à une retenue selon les articles 8.1, 8.4 ou 8.5 peut faire l’objet d’un réexamen si elle est ensuite réservée par un autre client via KASALYA et que le séjour correspondant est effectivement réalisé. Pour cette même nuit, KASALYA procède, le cas échéant, à un remboursement complémentaire au client initial à hauteur du plus faible des deux montants : (a) la pénalité ou retenue initialement conservée pour cette nuit ; (b) le prix hébergement effectivement encaissé pour cette même nuit au titre de la nouvelle réservation, après déduction des remboursements éventuels au nouveau client. Le simple dépôt d’une demande, un paiement non confirmé, une réservation annulée ou un no-show du nouveau client ne déclenche aucun ajustement. Le calcul se fait nuit par nuit, y compris lorsque la période initiale est relouée en plusieurs séjours distincts ; le cumul des réattributions ne peut jamais dépasser la retenue initiale de cette nuit. Seules les réattributions traçables dans KASALYA sont prises en compte de plein droit ; toute autre preuve est examinée manuellement sans automatisme. La mise en œuvre de ce crédit suppose que KASALYA conserve la somme concernée ou puisse la récupérer auprès du bénéficiaire initial de la pénalité. Si tout ou partie de la somme a déjà été versée au propriétaire, la possibilité de récupération et les modalités de compensation doivent être prévues dans le contrat propriétaire avant que ce crédit soit présenté comme un droit automatique du client. Au MVP, le rapprochement et le remboursement complémentaire sont traités manuellement et tracés par l’administration.

## BLOC 09 | ANNULATION PAR LE PROPRIÉTAIRE ET FIABILITÉ DU COMPTE

### 9.1. Principe

Une réservation confirmée engage le propriétaire. Il ne peut pas annuler librement une réservation parce qu'il a reçu une demande plus rémunératrice, oublié de fermer son calendrier ou changé d'avis. Toute demande d'annulation est accompagnée d'un motif ; un justificatif est exigé lorsque la situation peut être documentée.

### 9.2. Motifs recevables à examiner

Peuvent être examinés : sinistre, logement devenu dangereux ou inhabitable, réparation urgente indispensable, interdiction administrative, événement de force majeure, maladie grave ou impossibilité objective d'accueil. Une double réservation imputable au propriétaire, un défaut de mise à jour du calendrier ou une préférence commerciale ne constituent pas automatiquement des motifs exonératoires.

### 9.3. Protection du client

Lorsque le logement n'est pas fourni pour une raison imputable au propriétaire, le client a droit au remboursement intégral du montant correspondant. KASALYA peut proposer un relogement comparable, mais le client n'est pas obligé de l'accepter. Les éventuels frais supplémentaires d'une solution alternative ne sont pas mis à la charge du client sans son accord.

### 9.4. Mesure des annulations répétées

Le système suit le nombre d'annulations imputables au propriétaire sur une période glissante de 90 jours ainsi que le taux d'annulation par rapport aux réservations confirmées. Le contrôle porte sur les annulations de réservations confirmées, et non sur les refus de demandes non payées, les annulations initiées par le client ou les annulations administratives non imputables au propriétaire. Les causes justifiées sont identifiées séparément. Les clôtures

automatiques de demandes concurrentes incompatibles, qu’elles aient été acceptées conditionnellement ou non, ne sont pas des annulations de réservations confirmées et ne sont pas comptabilisées dans les sanctions.

| Signal sur 90 jours | Réponse recommandée |
|---|---|
| 1 annulation évitable | Avertissement écrit, motif enregistré et rappel des obligations. |
| 2 annulations évitables | Avertissement formel et examen du calendrier, des causes et du taux d'annulation. |
| 3 annulations évitables ou taux anormal | Examen renforcé ; suspension temporaire de nouvelles réservations possible après décision motivée. |
| Récidive grave, fraude ou danger | Suspension conservatoire immédiate si nécessaire, puis examen contradictoire pouvant aller jusqu'à la résiliation. |

Le nombre d'annulations ne doit pas déclencher seul une résiliation automatique : KASALYA tient compte du volume de réservations, du taux d'annulation, des circonstances, de la gravité, des justificatifs et des antécédents. Toute sanction importante est motivée et notifiée. Ce barème est une politique interne proposée, pas un seuil normatif d'Airbnb ou Booking.com.

### 9.5. Dates après annulation propriétaire

Lorsque l'annulation résulte d'une indisponibilité réelle, les dates concernées sont fermées par défaut jusqu'à ce que le propriétaire confirme leur disponibilité ou que l'administration les réouvre après vérification. Le propriétaire ne peut pas annuler puis remettre automatiquement en vente le même créneau sans explication.

## BLOC 10 | REMBOURSEMENTS, RÉCLAMATIONS ET LITIGES

### 10.1. Motifs de réclamation

Le client ou le propriétaire peut ouvrir une réclamation en cas de logement inaccessible, équipement essentiel absent, annonce substantiellement trompeuse, problème de sécurité ou d'hygiène, annulation, paiement en double, remboursement manquant, dommage ou désaccord sur les conditions du séjour.

### 10.2. Délais de signalement

Tout problème de sécurité ou impossibilité d'accès doit être signalé immédiatement. Les défauts constatés à l'arrivée doivent, dans la mesure du possible, être signalés dans les 24 heures suivant le check-in, afin de laisser une possibilité de correction ou de relogement. Les problèmes découverts après le séjour doivent être signalés dans les 24 heures suivant le check-out, sous réserve d'une impossibilité légitime ou d'un délai impératif plus favorable prévu par le droit applicable. Ces délais sont des délais opérationnels proposés, pas une renonciation aux droits légaux du client.

### 10.3. Procédure de traitement

1) Enregistrement du dossier et référence unique. 2) Collecte des éléments du client (description, photos, vidéos, échanges, preuve de paiement). 3) Demande d'observations au propriétaire. 4) Évaluation de la gravité, de la possibilité de correction et du temps de séjour restant. 5) Décision motivée. 6) Information des parties. 7) Exécution et suivi de l'éventuel remboursement ou relogement.

### 10.4. Mesures possibles

Selon les circonstances : correction immédiate, intervention du propriétaire, changement de logement accepté par le client, remboursement partiel proportionné, remboursement intégral si le logement n'a pas été fourni ou était impropre à l'usage convenu, rejet motivé si la réclamation n'est pas étayée. La décision ne doit pas être automatique à partir d'une seule photo ou d'une seule déclaration lorsque les faits sont contestés.

### 10.5. Remboursement

Tout remboursement est rattaché à une réservation et à une transaction. Il comporte un montant, un motif, un approbateur habilité, un moyen de remboursement, une référence PSP et un statut. Le remboursement est

effectué via le moyen d'origine lorsque le prestataire le permet ; toute autre voie doit être vérifiée et documentée. L'interface distingue la date de demande, la date d'initiation par KASALYA et la date de réception effective par le client. Aucun délai opérateur précis ne doit être promis sans engagement écrit du PSP.

### 10.6. Double débit et paiement contesté

Un double débit avéré donne lieu au remboursement du montant encaissé en trop. Un paiement contesté ou un chargeback est suivi séparément, avec conservation des références et des preuves. Le remboursement ne doit pas être lancé deux fois pour la même transaction. Les éventuels frais ou pertes liés à un litige PSP sont enregistrés et traités selon les contrats du prestataire.

### 10.7. Ajustement après réattribution d’une nuit

L’ajustement prévu à l’article 8.9 est un remboursement complémentaire distinct du remboursement initial. Il est lié à la réservation d’origine, à la nuit concernée et à la nouvelle réservation qui a effectivement donné lieu au séjour. L’administration conserve les deux références, le montant de pénalité initial, le montant réellement encaissé sur la nouvelle nuit, le calcul du crédit, l’approbateur et la référence PSP du remboursement. Un même montant ne peut être recrédité deux fois. Si plusieurs réservations successives couvrent la même nuit, seule la recette nette effectivement conservée pour cette nuit peut être prise en compte, dans la limite de la pénalité initiale. Le traitement reste manuel au MVP.

## BLOC 11 | COMMISSION, COMPTABILITÉ DE RÉSERVATION ET RÈGLEMENT DES PROPRIÉTAIRES

### 11.1. Comptabilité par réservation

Pour chaque réservation, le système distingue au minimum : montant hébergement brut, nombre de nuits, frais annexes, taxes, commission KASALYA, frais PSP, remboursement, pénalité d'annulation, ajustements et montant net dû au propriétaire. Une simple écriture « paiement reçu » ne suffit pas à représenter le passif et les montants dus aux différentes parties.

### 11.2. Commission proposée

Les taux figurant dans les échanges commerciaux sont conservés comme paramètres de référence : Classique : 12 % pour 1 à 2 nuits, 10 % pour 3 à 7 nuits, 8 % pour 8 nuits et plus ; Premium : 10 %, 8 % et 6 % selon les mêmes tranches. La commission est calculée sur le montant hébergement uniquement, hors caution et frais annexes distincts. Le taux de la tranche s'applique à l'ensemble du montant hébergement de la réservation, et non de manière progressive. Les valeurs restent configurables ; leur opposabilité commerciale et leur assiette définitive doivent être formalisées par écrit dans les conditions propriétaires avant production, conformément aux orientations validées.

### 11.3. Moment de fixation

Le statut Classique/Premium et le taux applicable sont enregistrés au moment où la réservation initiale est confirmée. Pour une prolongation, le taux initial de commission est conservé et appliqué uniquement au montant hébergement supplémentaire ; les nuits déjà confirmées ne sont jamais recalculées rétroactivement. Le prix des nuits ajoutées est celui affiché et accepté au moment de la demande de prolongation. Le supplément fait l'objet d'un calcul, d'une référence de paiement et d'une écriture distincts rattachés à la réservation initiale. La prolongation n'est appliquée qu'après accord du propriétaire, contrôle des dates et confirmation du paiement complémentaire. Cette méthode est la règle de réalisation retenue ; elle évite qu'un changement de tranche tarifaire ou d'abonnement modifie rétroactivement les conditions acceptées.

### 11.4. Frais PSP

Recommandation commerciale : KASALYA supporte les frais d'encaissement sur sa marge et ne réduit pas de manière cachée le net propriétaire convenu. Si KASALYA décide de partager des frais PSP ou de transfert avec le propriétaire, la méthode, le montant et l'assiette doivent être affichés et acceptés dans le contrat propriétaire. Le modèle doit être testé pour vérifier que la commission nette couvre les coûts et ne devient pas négative.

### 11.5. Circuit de fonds et reversement différé

Le scénario métier souhaité est un paiement unique du client, un calcul séparé de la commission et de la part propriétaire, puis un règlement différé du propriétaire après le séjour et le délai de réclamation proposé (24 à 48 heures), avec un objectif opérationnel de cinq jours ouvrés après la fin du séjour, si les fonds sont disponibles. Cette logique de suivi comptable ne constitue pas à elle seule un séquestre juridique ni une autorisation de conserver des fonds appartenant à des tiers. Concrètement, le client paie intégralement via CinetPay ; l’encaissement est destiné au compte marchand KASALYA si le circuit est autorisé. La plateforme enregistre le montant brut, les frais, les remboursements éventuels, la commission et la dette nette envers le propriétaire. Le propriétaire ne reçoit pas directement le paiement client : KASALYA effectue le reversement différé par un canal autorisé (virement ou Mobile Money vérifié). Les fonds contestés ou remboursables restent exclus du montant à régler ; les pénalités définitivement conservées sont réparties selon 11.8. Le circuit reste conditionné à la confirmation écrite du PSP et à la conformité juridique ; aucun mécanisme de séquestre ou de cantonnement n’est présumé disponible.

> **CONDITION EXTERNE BLOQUANTE**
>
> Avant d'activer ce circuit, KASALYA doit obtenir de CinetPay une confirmation écrite de l'encaissement pour les propriétaires partenaires, des délais de mise à disposition, des transferts vers les bénéficiaires, des remboursements, des frais et de la gestion des contestations. Le cadre BCEAO des services de paiement doit être examiné avec un conseil compétent. Un compte marchand ordinaire ne doit pas être présenté comme un compte séquestre.

### 11.6. Périmètre du MVP

Au MVP : calcul de la commission, suivi de la part propriétaire, historique des transactions, calcul des pénalités et rapprochement des éventuels crédits après réattribution ; reversements, remboursements et ajustements liés à une nouvelle location traités manuellement par une personne habilitée, si le circuit est autorisé et contractuellement défini. L’automatisation des paiements aux propriétaires, le fractionnement PSP, les sous-comptes et la gestion automatisée des remboursements sont des évolutions à spécifier et chiffrer séparément si elles ne figurent pas au contrat initial.

### 11.7. Contrôle et preuves

Tout règlement propriétaire doit disposer d'une preuve (référence de virement ou transaction, date, montant, bénéficiaire, réservation(s) concernée(s), validateur). Les écarts de rapprochement doivent être traités avant clôture comptable de la réservation. Les sommes remboursées ou contestées restent exclues du montant disponible au reversement tant que leur traitement n'est pas terminé.

### 11.8. Commission sur les pénalités conservées

Règle retenue : KASALYA conserve le taux de commission figé à la confirmation de la réservation initiale, appliqué uniquement au montant hébergement définitivement conservé, y compris les pénalités d’annulation effectivement retenues après les éventuels ajustements de l’article 8.9. Le solde de la retenue revient au propriétaire, sous réserve des frais et taxes contractuellement applicables. Aucune commission n’est conservée sur une somme remboursée au client ; la commission correspondante est régularisée au prorata lors d’un remboursement initial ou complémentaire. La nouvelle réservation donne lieu à sa propre commission sur son propre montant hébergement. Les montants non définitivement acquis, contestés ou susceptibles de crédit après réattribution doivent être rapprochés avant règlement définitif ; toute récupération ou compensation d’une somme déjà versée est encadrée par le contrat propriétaire. Cette répartition doit être expressément inscrite dans les conditions propriétaires avant toute activation en production. Exemple : hébergement de 150 000 FCFA, taux initial 10 %, remboursement de 75 000 FCFA : retenue 75 000 FCFA, commission 7 500 FCFA, part propriétaire 67 500 FCFA hors frais et taxes. Après crédit complémentaire de 25 000 FCFA, retenue définitive 50 000 FCFA, commission 5 000 FCFA, propriétaire 45 000 FCFA.

## BLOC 12 | ABONNEMENTS CLASSIQUE ET PREMIUM

### 12.1. Plans proposés

Le modèle Classique gratuit et Premium payant fait partie du MVP. Plan Classique : accès gratuit avec une limite de trois annonces actives par compte propriétaire (proposition). Plan Premium : abonnement facultatif à 10 000 FCFA pour 30 jours, rattaché au compte propriétaire et non à chaque logement. Le prix et le modèle sont retenus ; les limites et avantages encore identifiés comme propositions doivent être confirmés avant affichage commercial.

### 12.2. Avantages Premium proposés

Nombre d'annonces illimité dans les limites des règles de qualité ; badge Premium ; visibilité renforcée selon critères transparents ; assistance prioritaire ; commissions préférentielles si les taux sont validés ; avantages marketing manuels. Le badge ne doit pas être présenté comme une garantie de qualité ou de sécurité absolue.

### 12.3. Paiement et renouvellement

L'abonnement commence après vérification du paiement et activation par l'administration au MVP. Renouvellement manuel, sans prélèvement automatique. Rappel proposé sept jours avant l'échéance lorsque les notifications sont disponibles. L'historique de paiement, date de début, date de fin et statut sont enregistrés. L’état de validité et le retour au Classique sont gérés à partir des dates enregistrées ; la gestion administrative de l’activation et du renouvellement reste disponible. Aucun prélèvement récurrent n’est présumé inclus.

### 12.4. Expiration

À l'expiration sans renouvellement, le compte revient au plan Classique. Si le nombre d'annonces actives dépasse la limite, le propriétaire choisit les annonces à conserver ; les autres sont masquées pour les nouvelles réservations, sans être supprimées. Les réservations déjà confirmées restent honorées et conservent les conditions et commission fixées lors de leur confirmation.

### 12.5. Avantages marketing

Un propriétaire bénéficie d’un seul vlog offert après deux périodes Premium consécutives de 30 jours payées, pour un logement actif et validé de son choix, sous réserve de disponibilité éditoriale. Cet avantage est valable une seule fois par propriétaire, et non par logement ni par période de deux mois ; il ne se renouvelle pas même après plusieurs années ou une réactivation du compte. KASALYA conserve une trace de l’éligibilité et de l’avantage déjà accordé afin d’éviter un doublon. Cette prestation est organisée manuellement et ne constitue pas un module logiciel de tournage au MVP. Aucun shooting professionnel n’est offert par défaut.

## BLOC 13 | CONDITIONS DU SÉJOUR ET RESPONSABILITÉS DES PARTIES

### 13.1. Horaires

Horaires par défaut proposés : arrivée à 14 h et départ à 12 h. Le propriétaire peut paramétrer d'autres horaires avant publication. Les heures exactes sont affichées dans l'annonce, le récapitulatif et la confirmation. L'arrivée anticipée et le départ tardif peuvent entraîner des frais uniquement s'ils sont annoncés et acceptés avant leur application.

### 13.2. Capacité et visiteurs

Le nombre de voyageurs déclaré ne doit pas dépasser la capacité autorisée. Les visiteurs supplémentaires, enfants, animaux, fêtes, tabac et règles de bruit sont soumis aux conditions affichées de l'annonce et à la loi. Aucun supplément non affiché ne peut être exigé après confirmation, sauf consommation ou dommage distinct dûment établi.

### 13.3. Accueil et conformité

Le propriétaire fournit les modalités d'accès, les clés ou codes, les coordonnées utiles et un logement propre, fonctionnel et conforme aux informations affichées. Les équipements essentiels déclarés doivent être utilisables. Le client respecte les règles du logement, le voisinage et les consignes de sécurité. Le client doit déclarer son

arrivée via l’action simple « Je suis arrivé » lorsqu’il prend effectivement possession du logement ; le backend conserve l’horodatage et la référence de réservation. Cette déclaration est un élément de preuve pour les incidents, départs anticipés et non-présentations. Son absence ne prouve pas la non-présentation et ne prolonge jamais la fenêtre gratuite ; aucune vérification automatique complexe du check-in (QR code, géolocalisation ou contrôle d’accès) n’est requise au MVP. La fenêtre reste temporelle selon 8.2 ; tout litige sur l’arrivée est examiné par KASALYA.

### 13.4. Dommages

Le client répond des dommages qui lui sont imputables, sous réserve de preuve. Les retenues sur caution doivent être accompagnées d'un constat, de photos datées, d'un devis ou d'une facture et d'une explication. L'usure normale, les défauts préexistants et les dommages non imputables au client ne donnent pas lieu à retenue. La caution directement collectée par le propriétaire est hors encaissement KASALYA au MVP, sauf évolution formellement autorisée.

### 13.5. Prolongation et départ anticipé

La prolongation suit le processus du bloc 05. En cas de départ anticipé volontaire après check-in, les nuits consommées restent dues et les nuits futures annulées suivent le barème progressif nuit par nuit selon 8.4, sous réserve du mécanisme de réattribution prévu au bloc 08. Si le départ résulte d’une défaillance du logement ou d’un motif imputable au propriétaire/KASALYA, le dossier relève du bloc 10 et la retenue ne s’applique pas automatiquement. Le propriétaire ne peut pas ajouter un coût non prévu au seul motif que le client demande à partir plus tôt. Les éventuels frais liés à un départ tardif doivent être affichés à l’avance.

### 13.6. Incidents de sécurité

Tout danger immédiat (incendie, violence, logement inaccessible ou risque grave) doit être signalé sans délai au propriétaire et à KASALYA. L'administration peut suspendre l'annonce, contacter les parties et organiser un relogement ou remboursement selon la situation. Les situations d'urgence relèvent d'abord des services compétents ; la plateforme ne remplace pas les autorités ni les services d'urgence.

## BLOC 14 | NOTIFICATIONS, ADMINISTRATION ET TRAÇABILITÉ

### 14.1. Notifications essentielles

Le client et le propriétaire doivent être informés des événements importants : compte et vérification, annonce publiée ou refusée, blocage/expiration du paiement, paiement réussi/échoué, confirmation, modification, rappel de séjour, annulation, remboursement, litige et décision administrative. Le canal exact (e-mail, notification in-app, SMS ou WhatsApp) dépend du périmètre contractuel et des intégrations retenues. Informer aussi des acceptations conditionnelles, de l’échéance de validité, de l’indisponibilité temporaire du paiement, des clôtures pour dates devenues indisponibles et, le cas échéant, de la déclaration d’arrivée. Les notifications liées à l’inactivité sont prévues au bloc 15.

### 14.2. Messages et informations

Les notifications transactionnelles doivent contenir la référence utile, le logement, les dates, le montant ou le statut concerné et l'action attendue. Une notification d'échec ne doit pas annoncer une réservation confirmée. Une notification de remboursement en cours ne doit pas annoncer que les fonds ont déjà été reçus par le client.

### 14.3. Rôles administratifs

Les droits sont limités selon les responsabilités : administration générale, validation des propriétaires et annonces, support/réclamations, gestion financière et supervision. Les accès financiers et les actions sensibles sont réservés aux personnels habilités. Le principe du moindre privilège s'applique.

### 14.4. Actions sensibles

Une annulation administrative, un remboursement, un ajustement après réattribution d’une nuit, une suspension, une modification de paiement, un changement de commission ou un règlement propriétaire doit enregistrer

l’auteur, la date, le motif, la référence concernée, l’ancienne et la nouvelle valeur, le résultat et la pièce justificative si nécessaire. Lorsque possible, la personne qui demande une opération financière ne doit pas être seule à l’approuver.

### 14.5. Indicateurs de pilotage

L'administration doit pouvoir suivre les annonces publiées et suspendues, les réservations par statut, le taux de conversion, les paiements en attente, les paiements échoués, les annulations client/propriétaire, les no-shows, les réclamations, les remboursements, les commissions, les montants dus, les reversements exécutés et les abonnements. Les rapports doivent distinguer les montants encaissés, les remboursements et les sommes dues.

## BLOC 15 | DONNÉES PERSONNELLES, SÉCURITÉ ET CONSERVATION

### 15.1. Principes

KASALYA collecte les données nécessaires à la création des comptes, la gestion des annonces, les réservations, les paiements, le support, la prévention de la fraude et le respect des obligations légales. Chaque finalité doit être expliquée dans la politique de confidentialité. Les données ne doivent pas être réutilisées à des fins marketing sans base légale et information appropriée.

### 15.2. Accès et droits

Les utilisateurs doivent disposer d'un moyen de demander l'accès, la rectification et, lorsque possible, la suppression de leurs données. Une demande de suppression ne détruit pas les données strictement nécessaires à une transaction, un remboursement, un litige, une obligation comptable ou une obligation légale ; ces éléments sont isolés et conservés uniquement pendant la durée nécessaire.

### 15.3. Conservation

La fermeture d’un compte est possible après 12 mois consécutifs d’inactivité, avec notification préalable de 30 jours et possibilité de réactivation avant fermeture. La fermeture ne constitue pas une suppression générale automatique de toutes les données. Définir un calendrier de conservation par catégorie : compte, pièces de vérification, réservations, transactions, justificatifs financiers, réclamations et journaux de sécurité. Les durées doivent être validées par un conseil compétent au regard du droit ivoirien et des obligations fiscales/comptables. À l’issue de la durée, les données sont supprimées ou anonymisées de manière appropriée. Les obligations en cours, données nécessaires à leur traitement et pièces à conserver pour obligation légale restent protégées selon 15.2 et 15.8.

### 15.4. Mesures de sécurité

Contrôles d'accès par rôle, authentification forte pour les comptes sensibles, mots de passe hachés, chiffrement des communications, sauvegardes testées, journalisation, surveillance des accès inhabituels, gestion des incidents, mise à jour des composants, secrets API côté serveur et absence de stockage des données complètes de carte. Les fichiers d'identité ne doivent pas être accessibles publiquement.

### 15.5. Responsabilité et conformité

La direction KASALYA valide les CGU, CGV, contrat propriétaire, politique d'annulation et politique de confidentialité avec un conseil compétent. Les formalités et obligations applicables auprès de l'autorité ivoirienne de protection des données doivent être vérifiées avant le lancement. Les règles de la loi ivoirienne relative à la consommation imposent notamment une information précontractuelle lisible sur les caractéristiques et le prix du service.

### 15.6. Prestataires et sous-traitants

Les fournisseurs d'hébergement, de paiement, d'e-mail, d'analytique et de support qui traitent des données pour KASALYA doivent être recensés. Les accès, finalités, catégories de données, lieux de traitement, durées et responsabilités doivent être documentés dans les contrats appropriés. Aucun prestataire ne doit recevoir plus de données que nécessaire à sa mission.

### 15.7. Incidents de sécurité et violations de données

Tout accès non autorisé, perte, divulgation, altération ou indisponibilité significative de données doit être enregistré et évalué. KASALYA limite l'incident, préserve les éléments utiles, identifie les données et personnes concernées et applique les notifications à l'autorité et aux personnes lorsque le droit applicable l'exige. Les délais et modalités exacts doivent être validés juridiquement ; ils ne sont pas remplacés par une règle interne arbitraire.

### 15.8. Fermeture et suppression d'un compte

La demande de fermeture est vérifiée et déclenche la révocation des sessions et accès. Les annonces sont retirées des nouvelles réservations ; les réservations, paiements, remboursements et réclamations en cours sont traités avant la suppression ou l'anonymisation des données non nécessaires. Les pièces conservées pour obligation légale ou défense de droits sont isolées et soumises à une durée définie. Pour l’inactivité, le compte peut être fermé après 12 mois consécutifs sans activité et une notification au moins 30 jours avant fermeture. Une activité ou réactivation avant fermeture interrompt la procédure. Le délai de préavis et les opérations en cours sont contrôlés avant toute action ; fermeture, révocation des accès, conservation légale et suppression/anonymisation sont distinctes. Les données nécessaires aux réservations, obligations comptables, transactions et litiges ne sont pas effacées automatiquement.

## ANNEXE A — FLUX OPÉRATIONNELS DE RÉFÉRENCE

### A.1. Création et publication d'une annonce
1. Le propriétaire crée son compte et transmet les éléments de vérification.
2. L'administration vérifie l'identité, le droit de proposer le logement et les informations de l'annonce.
3. L'annonce passe de Brouillon à En vérification, puis Publiée ou Correction requise.
4. À la publication, les dates de la fenêtre autorisée sont ouvertes par défaut, sauf blocages manuels et périodes exclues.
5. Le propriétaire doit fermer les dates déjà réservées par un autre canal ou devenues indisponibles.

### A.2. Réservation instantanée et paiement
1. Mode instantané : le client sélectionne le logement, les dates et le nombre de voyageurs.
2. Le backend vérifie annonce, capacité, règles, calendrier, éventuel délai de préparation et prix.
3. Au déclenchement du paiement, le backend pose atomiquement un blocage exclusif de 15 minutes sur les nuits demandées avant ouverture du paiement.
4. Le client initie le paiement avec une référence unique auprès de CinetPay.
5. Le backend valide le webhook selon les mécanismes disponibles et vérifie le statut canonique auprès de CinetPay ; le retour écran ne suffit pas.
6. En cas de succès vérifié, le blocage devient une réservation confirmée ; client et propriétaire sont notifiés.
7. En cas d’échec certain ou d’expiration sans débit possible, le blocage est libéré ; en cas de statut ambigu, il est maintenu jusqu’au rapprochement.

### A.3. Réservation sur demande
1. Le client soumet une demande sans paiement ; le système affiche « En attente du propriétaire » et l’échéance de réponse : 12 heures, au plus tard fin du jour d’arrivée.
2. Pendant l’attente et après acceptation, aucun verrou exclusif n’est créé ; plusieurs demandes chevauchantes peuvent être reçues et acceptées conditionnellement.
3. Le propriétaire accepte ou refuse ; le backend recontrôle les dates. En cas de refus ou d’expiration, la demande est clôturée et les parties sont notifiées.
4. La demande acceptée reste payable jusqu’à la fin du jour d’arrivée, tant que les nuits sont disponibles ; le prix accepté est figé.
5. Au déclenchement du paiement, le backend recontrôle et crée atomiquement un verrou exclusif de 15 minutes avant CinetPay. Une demande concurrente ne peut obtenir le même verrou et reste temporairement non payable.
6. Le backend vérifie le paiement ; en cas de succès, réservation confirmée et clôture des demandes incompatibles, sans pénalité. En cas d’échec final ou d’expiration sans débit possible, libération et réexamen des demandes encore valides.
7. Si le statut est incertain à l’échéance, le blocage passe en rapprochement PSP et reste protégé jusqu’au résultat final ; une session engagée avant minuit est traitée jusqu’à résolution.
8. Une demande non payée sans session active ni rapprochement expire à la fin du jour d’arrivée ; l’annonce reste publiée.

### A.4. Modification et prolongation
1. Avant paiement engagé, le client peut modifier sa demande ; le backend recontrôle disponibilité, capacité, prix, échéance et déclenche une nouvelle acceptation si nécessaire.
2. Pendant le paiement ou le rapprochement, aucune modification directe.
3. Après paiement confirmé, changement de dates = annulation puis nouvelle réservation ; réduction = annulation partielle selon bloc 08.
4. Pour une prolongation demandée avant check-out, le backend vérifie nuits supplémentaires, délais de préparation et réservations futures ; le propriétaire accepte.
5. Le client règle le complément via une référence distincte et un verrou de paiement ; la prolongation ne prend effet qu’après confirmation du paiement.
6. La réservation initiale et les prix, conditions et commission déjà enregistrés demeurent inchangés ; la fenêtre gratuite initiale ne redémarre pas.

### A.5. Réclamation et remboursement
1. Ouverture d'un dossier avec référence, motif, preuve et date.
2. Collecte des observations des deux parties, sauf urgence de sécurité.
3. Décision motivée par une personne habilitée.
4. Initiation du remboursement ou du relogement accepté, avec suivi jusqu'au statut final.
5. Mise à jour du grand livre de réservation et des sommes dues au propriétaire.

### A.6. Annulation, calcul par nuit et remboursement
1. Le client demande une annulation totale ou une réduction du séjour ; le système enregistre l’horodatage serveur, la réservation, la version de politique acceptée et l’état de paiement.
2. Si le paiement initial est encore incertain, le dossier financier passe en rapprochement PSP ; aucun remboursement n’est annoncé comme effectué avant confirmation du prestataire.
3. Le backend vérifie si la fenêtre gratuite de 24 heures ou de 30 minutes est encore ouverte. À défaut, il calcule la pénalité séparément pour chaque nuit retirée à partir du prix et de l’heure de référence conservés avec la réservation. La fenêtre est strictement temporelle et s’applique aux annulations totales et partielles ; après échéance, les nuits consommées et no-shows suivent 8.4/8.5.
4. Le client voit le détail par nuit : date, prix hébergement, taux de pénalité, montant retenu et montant remboursable. La réservation est annulée ou réduite après confirmation de l’action ; les nuits libérées redeviennent réservables selon les contrôles du calendrier.
5. Au MVP, une personne habilitée vérifie le calcul, approuve le remboursement et l’initie manuellement via le circuit PSP autorisé. Le statut « Remboursé » n’est utilisé qu’après confirmation du résultat par le prestataire.
6. Si une nuit pénalisée est ensuite relouée via KASALYA et le séjour réalisé, l’administration vérifie la recette associée à cette nuit, calcule l’éventuel crédit complémentaire et régularise la commission selon les décisions validées. La commission initiale est appliquée au montant définitivement conservé ; aucune commission n’est conservée sur les montants remboursés (11.8).

## ANNEXE B — MATRICE D'ANNULATION RECOMMANDÉE

La politique standard retenue ci-dessous s’applique aux séjours de toute durée autorisée, y compris 28 nuits ou plus. Le barème est appliqué nuit par nuit, à partir de l’heure de check-in configurée sur le logement et du prix de chaque nuit enregistré à la confirmation. La fenêtre gratuite post-confirmation (24 heures ou 30 minutes selon le délai avant arrivée) prévaut sur ce barème. La règle doit être affichée sur la fiche logement, dans le récapitulatif avant paiement, dans la confirmation et dans l’écran de simulation de remboursement. Chaque réservation conserve la version de politique acceptée. La fenêtre est temporelle, s’applique aux annulations totales et partielles, et ne redémarre pas avec une modification ou prolongation.

| Situation | Retenue proposée | Remboursement proposé |
|---|---|---|
| Annulation pendant la fenêtre gratuite après confirmation | Aucune pénalité sur les nuits concernées | 100 % du montant hébergement éligible ; frais non dus/non engagés traités séparément. |
| Nuit dont l’heure de référence est à 168 h ou plus de l’annulation | 0 % du prix hébergement de cette nuit | 100 % du prix hébergement éligible de cette nuit. |
| Nuit dont l’heure de référence est entre 72 h incluses et moins de 168 h | 25 % du prix hébergement de cette nuit | 75 % du prix hébergement éligible de cette nuit. |
| Nuit dont l’heure de référence est entre 24 h incluses et moins de 72 h | 50 % du prix hébergement de cette nuit | 50 % du prix hébergement éligible de cette nuit. |
| Nuit dont l’heure de référence est à moins de 24 h | 100 % du prix hébergement de cette nuit | 0 % du prix hébergement de cette nuit. |
| Réduction partielle avant check-in | Aucune pénalité pendant la fenêtre gratuite ; ensuite barème appliqué uniquement aux nuits retirées. | Les nuits conservées restent confirmées au prix et aux conditions initiaux. |
| Départ anticipé volontaire après check-in | Nuits consommées dues à 100 % ; après la fenêtre gratuite, barème sur chaque nuit non consommée annulée. | Remboursement des montants éligibles calculés par nuit ; réexamen en cas de relocation (8.9). Incidents : bloc 10. |
| No-show confirmé après 3 h et tentative de contact | Première nuit retenue à 100 % ; barème progressif sur les autres nuits libérées. | Remboursement selon barème, exceptions et réattribution ; pour une seule nuit, aucun remboursement hébergement en principe. |
| Annulation imputable au propriétaire | Aucune pénalité client | Remboursement intégral ; relogement uniquement si le client accepte. |
| Logement indisponible, dangereux ou substantiellement non conforme | Aucune pénalité client pour la part non fournie | Remboursement total ou partiel selon la prestation effectivement reçue et le dossier. |
| Nuit pénalisée ensuite relouée via KASALYA et séjour effectivement réalisé | Réexamen de la pénalité nuit par nuit | Crédit au client initial plafonné au plus faible de la pénalité retenue et du prix hébergement encaissé sur cette même nuit. |
| Erreur ou double débit | Aucune pénalité | Remboursement du montant encaissé en trop. |

### Exemples chiffrés

| Cas | Calcul | Résultat proposé |
|---|---|---|
| 1 nuit à 50 000 FCFA ; annulation 8 jours avant l’heure de référence (hors fenêtre gratuite) | Délai ≥168 h ; pénalité 0 % | 50 000 FCFA remboursés sur l’hébergement. |
| 1 nuit à 50 000 FCFA ; annulation 48 h avant (hors fenêtre gratuite) | Tranche 24 h à moins de 72 h ; pénalité 50 % = 25 000 | 25 000 FCFA retenus ; 25 000 FCFA remboursés. |
| 1 nuit à 50 000 FCFA ; annulation 10 h avant (hors fenêtre gratuite) | Délai <24 h ; pénalité 100 % = 50 000 | 0 FCFA remboursé sur l’hébergement. |
| 10 nuits du 10 au 20 janvier, 30 000 FCFA/nuit ; annulation le 7 janvier à 14 h ; check-in à 14 h (hors fenêtre gratuite) | Nuits du 10 au 13 : 4 × 25 % × 30 000 | 30 000 FCFA retenus ; 270 000 FCFA remboursables. |
| Même séjour ; annulation le 8 janvier à 14 h (hors fenêtre gratuite) | Nuit du 10 : 50 % ; nuits du 11 au 14 : 4 × 25 % | 45 000 FCFA retenus ; 255 000 FCFA remboursables. |
| Même séjour ; annulation le 9 janvier à 14 h (hors fenêtre gratuite) | Nuits du 10 et 11 : 2 × 50 % ; nuits du 12 au 15 : 4 × 25 % | 60 000 FCFA retenus ; 240 000 FCFA remboursables. |
| 10 nuits du 10 au 20 janvier ; confirmation le 10 à 10 h 05 pour check-in à 14 h ; annulation à 10 h 20 | Annulation dans les 30 minutes suivant la confirmation, avant check-in | Aucune pénalité ; 300 000 FCFA remboursables sur l’hébergement. |
| Même réservation confirmée le 10 à 10 h 05 ; annulation à 10 h 40 | Après la fenêtre de 30 min : nuit du 10 à 100 %, nuits des 11 et 12 à 50 %, nuits des 13 au 16 à 25 %, nuits suivantes à 0 % | 90 000 FCFA retenus ; 210 000 FCFA remboursables. |
| 5 nuits du 20 au 25 décembre à 30 000 FCFA ; départ le 22 à 12 h après 2 nuits consommées, check-in 14 h, hors fenêtre gratuite | 2 nuits consommées = 60 000 ; nuit du 22 à 100 % (2 h), 23 et 24 à 50 % (26 h, 50 h) = 60 000 de pénalités | 120 000 FCFA dus/retenus ; 30 000 FCFA remboursables, avant éventuel crédit de réattribution. |
| 1 nuit à 50 000 FCFA ; paiement confirmé à 18 h 05 le jour de l’arrivée (check-in théorique 14 h), annulation à 18 h 34 | Fenêtre de 30 min ouverte malgré l’heure théorique passée. | 50 000 FCFA remboursables sans pénalité. À 18 h 35 : barème, 0 FCFA remboursable hors exception. |
| 5 nuits à 30 000 FCFA ; annulation de 2 nuits finales dans la fenêtre gratuite | 2 × 30 000 = 60 000 ; aucune pénalité ; 3 nuits gardées au prix initial. | 60 000 FCFA remboursables ; 90 000 FCFA restent attachés au séjour. |
| 4 nuits du 20 au 24 décembre à 30 000 FCFA ; no-show signalé le 20 à 17 h, arrivée convenue 14 h, après tentative de contact et hors fenêtre gratuite | Première nuit 100 % ; 21 à 100 % (21 h) ; 22 et 23 à 50 % (45 h, 69 h). | 90 000 FCFA retenus ; 30 000 FCFA remboursables ; réexamen après relocation. |
| 30 nuits à 20 000 FCFA ; annulation complète dans la fenêtre gratuite, confirmation 10 jours avant arrivée | 30 × 20 000 ; fenêtre 24 h ; pas de politique distincte au MVP. | 600 000 FCFA remboursables sur l’hébergement, sous réserve de conformité et frais distincts. |

### PARAMÈTRES RETENUS ET CONFIRMATIONS EXTERNES

Les seuils et taux par nuit (168 h, 72 h, 24 h ; 0 %, 25 %, 50 %, 100 %), la fenêtre gratuite temporelle de 24 h/30 min, le barème commun pour les départs anticipés, le no-show après trois heures et tentative de contact, le crédit après réattribution, la commission initiale sur les pénalités définitivement conservées et l’ouverture des longs

séjours constituent les règles de réalisation de la V1.6. Ces choix commerciaux ne sont pas des seuils légaux universels. Les contrats, la répartition financière, les modalités de récupération des fonds déjà versés, les obligations applicables et le circuit CinetPay doivent être vérifiés avant activation en production.

### Règles de calcul supplémentaires

- La référence temporelle de chaque nuit est l’heure de check-in configurée sur l’annonce, appliquée à la date de cette nuit ; le calcul utilise l’horodatage serveur et le fuseau du logement.
- Les bornes sont inclusives : 168 h exactes = 0 % ; 72 h exactes = 25 % ; 24 h exactes = 50 % ; toute durée strictement inférieure à 24 h = 100 %.
- Le calcul utilise le prix hébergement de chaque nuit et la version de politique enregistrée à la confirmation ; les montants sont additionnés puis arrondis une seule fois au franc CFA le plus proche.
- Avant validation, le client voit pour chaque nuit la date, le prix, le délai restant, le taux de pénalité, le montant retenu et le montant remboursable.
- Les cautions, taxes, frais annexes et prestations non fournies sont traités séparément ; les frais PSP ne sont pas déduits du remboursement client par défaut et doivent être validés contractuellement.
- Les séjours de 28 nuits ou plus utilisent le moteur et le barème communs sous réserve des confirmations juridiques et PSP ; au MVP, l’approbation et l’exécution des remboursements restent manuelles et tracées, sans double opération.
- Le crédit après réattribution est calculé nuit par nuit : seule une nuit pénalisée, relouée via KASALYA et effectivement occupée peut déclencher un ajustement, dans la limite de la pénalité initiale.
- Au MVP, l’approbation et l’exécution des remboursements et crédits complémentaires restent manuelles ; le statut « Remboursé » n’est utilisé qu’après confirmation PSP.

## ANNEXE C — STATUTS ET TRANSITIONS

| Objet | Statuts recommandés | Règle |
|---|---|---|
| Annonce | Brouillon, En vérification, Correction requise, Publiée, Suspendue, Retirée | Seule une annonce Publiée est réservable. |
| Calendrier | Ouvert par défaut, Fermé manuellement, Maintenance, Blocage temporaire, Réservé | Disponibilité calculée par nuit ; une réservation ne ferme pas toute l'annonce. |
| Réservation | Demande reçue, En attente propriétaire, Acceptée — en attente de paiement (sans verrou), Blocage paiement, Rapprochement PSP, Confirmée, En séjour, Terminée, Refusée, Expirée, Clôturée — dates devenues indisponibles, Annulation demandée, Annulée, Litige | Le mode sur demande n’est confirmé qu’après paiement vérifié ; le statut Blocage paiement est distinct de l’acceptation ; le rapprochement PSP conserve le verrou. Une réduction conserve l’état de la réservation restante et son historique. |
| Paiement | Initié, En attente, Réussi, Échoué, Annulé, Remboursement en cours, Partiellement remboursé, Remboursé | Statut distinct de la réservation ; statut incertain = rapprochement. |
| Remboursement | Demandé, À approuver, Initié PSP, En cours, Réussi, Échoué, Réconcilié | Ne pas annoncer un remboursement effectif avant confirmation PSP. |
| Abonnement | À payer, Actif, Expirant, Expiré, Suspendu | Une expiration Premium ne supprime pas les réservations confirmées. |
| Réclamation | Ouverte, En attente d'informations, En examen, Décision prise, Clôturée | Chaque décision comporte un motif et des éléments de preuve. |

Règles critiques à ne pas enfreindre — ne jamais confirmer une réservation sur le seul retour navigateur ; ne jamais libérer les dates tant que le statut PSP est ambigu ; ne jamais confirmer deux réservations chevauchantes ; ne jamais modifier rétroactivement un prix ou une politique acceptés ; conserver l’historique des réservations contestées ; ne pas rouvrir automatiquement une annonce suspendue pour danger ou indisponibilité. Ne jamais

bloquer les nuits à la seule acceptation ni ouvrir plusieurs paiements incompatibles ; ne jamais transformer une demande non payée en annulation imputable au propriétaire.

## ANNEXE D — CRITÈRES DE RECETTE QA PRIORITAIRES

| ID | Scénario | Résultat attendu |
|---|---|---|
| QA-01 | Annonce publiée | Une annonce validée devient visible et réservable dans la fenêtre autorisée, sauf dates fermées. |
| QA-02 | Annonce non validée | Une annonce en vérification ne peut pas être réservée. |
| QA-03 | Disponibilité par nuit | Un séjour du 15 au 20 bloque les nuits du 15 au 19 ; le 20 reste un jour de départ. |
| QA-04 | Séjours contigus | Deux réservations 10-14 et 14-20 sont autorisées uniquement si horaires et temps de préparation le permettent. |
| QA-05 | Double réservation | Deux clients tentent simultanément les mêmes nuits : un seul obtient le blocage. |
| QA-06 | Paiement réussi | Le backend vérifie CinetPay et convertit le blocage en réservation confirmée. |
| QA-07 | Retour frontend falsifié | Un retour de succès non corroboré par CinetPay ne confirme pas la réservation. |
| QA-08 | Webhook dupliqué | Deux notifications identiques ne créent qu'un paiement et une réservation. |
| QA-09 | Paiement incertain | Les dates restent bloquées jusqu'au rapprochement du statut PSP. |
| QA-10 | Échec de paiement | Après échec certain, le blocage expire et les dates sont libérées. |
| QA-11 | Paiement encaissé tardivement | Si les dates ne sont plus disponibles, ouverture d'un incident prioritaire et remboursement selon procédure. |
| QA-12 | Une nuit, annulation à 7 jours ou plus | Hors fenêtre gratuite, la nuit est pénalisée à 0 % ; le montant hébergement éligible est remboursable à 100 %. |
| QA-13 | Une nuit, annulation à moins de 24 h | Hors fenêtre gratuite, la pénalité de la nuit est de 100 % ; aucun montant hébergement n’est remboursé, hors exception. |
| QA-14 | Fenêtre gratuite après confirmation | Si confirmation au moins 168 h avant le premier check-in : 24 h ; sinon 30 min, y compris après l’heure théorique d’arrivée. Échéance exacte = fin de gratuité ; déclaration d’arrivée sans effet automatique sur le délai. |
| QA-15 | Séjour multi-nuits annulé avant arrivée | Après fenêtre gratuite, le backend calcule séparément chaque nuit selon son délai propre et restitue le détail du montant retenu/remboursé. |
| QA-16 | Départ anticipé volontaire | Nuits consommées dues à 100 % ; après fenêtre gratuite, barème sur les nuits non consommées ; exceptions et relocation traitées selon 8.4, 8.9 et 10. |
| QA-17 | No-show | Après 3 h depuis l’arrivée convenue (jamais avant confirmation), tentative de contact et constatation confirmée : première nuit retenue à 100 %, nuits suivantes libérées et barème par nuit. |
| QA-18 | Annulation propriétaire | Le client est remboursé intégralement ; les dates restent fermées jusqu'à réouverture validée. |
| QA-19 | Récidive propriétaire | Le système compte uniquement les annulations imputables sur 90 jours et expose le taux d'annulation. |
| QA-20 | Prolongation avec conflit | Une prolongation chevauchant une réservation future est refusée ; la réservation future reste intacte. |
| QA-21 | Prolongation libre | Accord, disponibilité et paiement complémentaire distinct avant ajout des nuits ; prix, commission et fenêtre gratuite initiales inchangés. |
| QA-22 | Modification de prix | Un changement de tarif n'affecte pas les réservations confirmées. |
| QA-23 | Remboursement | La demande, l'approbation, l'initiation PSP et le résultat final sont distingués. |
| QA-24 | Commission | Le statut Classique/Premium et le taux sont figés sur la réservation à sa confirmation. |
| QA-25 | Abonnement expiré | Les réservations existantes restent honorées ; retour Classique et annonces actives au-delà du quota masquées pour les nouvelles réservations, sans suppression. |
| QA-26 | Suspension de sécurité | Une annonce suspendue n'accepte plus de nouvelles réservations sans annuler automatiquement les existantes. |
| QA-27 | Suppression de compte | Les données nécessaires aux réservations, remboursements et obligations sont conservées/isolées selon les durées validées. |
| QA-28 | Droits administrateur | Un rôle sans habilitation ne peut pas approuver un remboursement ni modifier une transaction. |
| QA-29 | Mode instantané | Le client obtient un blocage de 15 minutes puis ne reçoit la confirmation qu’après succès CinetPay vérifié. |
| QA-30 | Demande sur annonce en mode demande | La demande est créée sans débit et sans blocage exclusif ; le client voit clairement qu’elle n’est pas confirmée. |
| QA-31 | Expiration de demande | Sans réponse sous 12 h ou à la fin du jour d’arrivée si plus tôt, la demande expire et les parties sont notifiées. |
| QA-32 | Acceptation avec dates libres | À l’acceptation, le backend recontrôle les dates mais ne crée aucun verrou ; le paiement déclenché ultérieurement obtient le verrou de 15 minutes si les dates sont libres. |
| QA-33 | Acceptation après réservation externe | Si les dates sont réellement indisponibles et enregistrées dans le calendrier, acceptation/paiement refusé ; aucune page de paiement ouverte. Le propriétaire doit déclarer les réservations externes. |
| QA-34 | Demandes concurrentes identiques | Plusieurs demandes peuvent attendre ou être acceptées sans verrou ; seule une session de paiement incompatible obtient le verrou ; les autres restent non payables pendant ce verrou. |
| QA-35 | Acceptations et paiements simultanés | Deux acceptations simultanées peuvent réussir sans verrou ; deux déclenchements de paiement chevauchants : un seul verrou atomique et une seule session incompatible. |
| QA-36 | Paiement en attente après 15 minutes | Le blocage passe en Rapprochement PSP et ne se libère pas tant que le résultat financier est incertain. |
| QA-37 | Paiement tardif réussi | La réservation est confirmée si le blocage est conservé ; sinon un incident prioritaire et une procédure de remboursement/relogement accepté sont ouverts. |
| QA-38 | Échec définitif après rapprochement | Le blocage est libéré uniquement après statut final d’échec ou d’annulation confirmé par CinetPay. |
| QA-39 | Changement de mode | Le changement instantané/sur demande affecte uniquement les nouvelles demandes et ne modifie pas les réservations en cours ou confirmées. |
| QA-40 | Commission de prolongation | Le taux initial est conservé sur les nuits initiales et appliqué au seul montant supplémentaire ; aucune commission rétroactive n’est recalculée. |
| QA-41 | Mode demande — refus | Le refus du propriétaire clôt la demande, notifie le client et ne génère aucun paiement ni pénalité. |
| QA-42 | Retrait d’une demande | Le client peut retirer une demande avant paiement engagé, même après acceptation ; aucun frais ni pénalité, aucun verrou. |
| QA-43 | Bornes exactes du barème | À 168 h exactes : 0 % ; à 72 h exactes : 25 % ; à 24 h exactes : 50 % ; sous 24 h : 100 %. |
| QA-44 | Réservation multi-nuits le jour même — annulation dans la fenêtre | Réservation confirmée à 10 h 05 pour check-in à 14 h ; annulation à 10 h 20 : remboursement intégral, sans pénalité. |
| QA-45 | Réservation multi-nuits le jour même — annulation après la fenêtre | Pour 10 nuits à 30 000 FCFA/nuit, confirmée à 10 h 05 et annulée à 10 h 40 avant check-in 14 h : 90 000 FCFA retenus et 210 000 FCFA remboursables. |
| QA-46 | Réduction partielle avant check-in | Seules les nuits retirées aux extrémités sont recalculées : gratuites dans la fenêtre puis barème ; les nuits gardées conservent prix, politique et confirmation initiale. |
| QA-47 | Réattribution d’une nuit pénalisée via KASALYA | Après réalisation effective du nouveau séjour, le crédit de la nuit concernée est égal au plus faible de la retenue initiale et du prix hébergement réellement encaissé pour cette même nuit ; aucun crédit avant séjour réalisé. |
| QA-48 | Nouvelle réservation non réalisée | Une demande, un paiement incertain, une réservation annulée ou un no-show du nouveau client ne déclenche aucun crédit de réattribution. |
| QA-49 | Réattribution sur plusieurs segments | Chaque nuit est rapprochée indépendamment ; les recettes de plusieurs segments peuvent être cumulées uniquement dans la limite de la retenue initiale de cette nuit, sans double remboursement. |
| QA-50 | Régularisation de commission après crédit | Le taux initial s’applique à la pénalité définitivement conservée ; toute somme remboursée donne lieu à une régularisation proportionnelle. |
| QA-51 | Acceptée non payée | Aucune immobilisation ; prix accepté figé, fin du jour d’arrivée affichée, dates non garanties. |
| QA-52 | Expiration fin de jour | À minuit, demande non payée sans paiement engagé ni rapprochement expire ; annonce non retirée. |
| QA-53 | Paiement commencé avant minuit | Session ouverte avant échéance traitée jusqu’à résolution, même après minuit ; aucun nouveau paiement après échéance. |
| QA-54 | Clôture concurrente | Après succès vérifié, demandes chevauchantes clôturées pour indisponibilité, sans débit ni sanction propriétaire. |
| QA-55 | Verrou expiré sans débit | Après 15 min et absence certaine de transaction/débit, libération ; demandes encore valides redeviennent payables. |
| QA-56 | Modification avant paiement | En mode sur demande, modification substantielle invalide acceptation, recalcule prix et exige réacceptation ; aucun chevauchement confirmé. |
| QA-57 | Modification après paiement | Aucun changement direct de dates ou prix ; annulation puis nouvelle réservation, réduction ou prolongation selon règles. |
| QA-58 | Réservation tardive à 18 h | Check-in théorique 14 h ; paiement confirmé 18 h 05 ; annulation 18 h 34 gratuite, 18 h 35 barème. |
| QA-59 | Réservation exactement 168 h avant arrivée | Fenêtre de 24 h ; à 167 h 59 min 59 s avant arrivée : 30 min. À l’échéance exacte, barème. |
| QA-60 | Déclaration d’arrivée | Action « Je suis arrivé » horodatée ; n’interrompt pas automatiquement et ne prolonge pas la fenêtre ; contestation administrative possible. |
| QA-61 | Absence de déclaration | Ne suffit pas à conclure au no-show ; trois heures, tentative de contact et constatation requises. |
| QA-62 | Départ anticipé chiffré | 4 nuits de 30 000 du 20 au 24, départ le 21 à 12 h, check-in 14 h : 30 000 consommés + 60 000 pénalités ; 30 000 remboursables. |
| QA-63 | No-show de dernière minute | Délai de grâce démarre à l’arrivée convenue, jamais avant confirmation ; pas de no-show immédiat lorsque check-in théorique dépassé. |
| QA-64 | No-show multi-nuits chiffré | 4 nuits de 30 000 du 20 au 24, signalement 20 à 17 h : 90 000 retenus et 30 000 remboursables ; exceptions et relocation possibles. |
| QA-65 | Séjour long | 30 nuits ou plus réservable avec disponibilité et conformité ; paiement intégral, même fenêtre et barème, commission 8 nuits et plus. |
| QA-66 | Prolongation sans nouvelle fenêtre | Le paiement complémentaire ne réinitialise pas la fenêtre initiale ; pas de nouvelle fenêtre gratuite sur les nuits ajoutées ; tarif initial des nuits existantes inchangé. |
| QA-67 | Commission sur pénalité | 150 000 à 10 %, remboursement 75 000 : commission 7 500 ; crédit supplémentaire 25 000 : commission finale 5 000, part propriétaire 45 000 hors frais/taxes. |
| QA-68 | Vlog Premium unique | Après deux périodes de 30 jours consécutives payées : un seul vlog par propriétaire ; aucun nouvel avantage après renouvellement ou réactivation. |
| QA-69 | Compte inactif | Après 12 mois d’inactivité, notification 30 jours avant fermeture éventuelle ; réactivation stoppe procédure ; conservation légale et opérations en cours respectées. |
| QA-70 | Règlement propriétaire | Montant brut, frais, commission, remboursements et net dus distincts ; preuve de reversement, uniquement selon circuit CinetPay autorisé. |
| QA-71 | Simulation à la borne | Si l’échéance est franchie entre simulation et confirmation d’annulation, recalcul côté serveur et accord explicite du client avant validation. |
| QA-72 | Gratuité partielle | Retrait de deux nuits pendant la fenêtre : aucune pénalité ; réservation des nuits restantes inchangée, aucune réinitialisation du délai. |
| QA-73 | Retenue et règlement différé | Sommes contestées ou susceptibles de crédit après relocation rapprochées ; aucune commission sur remboursement et preuve de toute récupération/compensation. |
| QA-74 | Séjour long et plafond PSP | Un dépassement des plafonds ou une contrainte juridique empêche l’activation du parcours concerné ; aucune promesse de paiement échelonné au MVP. |

## ANNEXE E — DÉCISIONS ET CONFIRMATIONS AVANT LANCEMENT

Les règles de réalisation et orientations retenues sont distinguées ci-dessous des paramètres encore à confirmer et des dépendances externes. Un paramètre non validé ne doit pas être codé en dur ni publié dans l’interface comme une règle définitive. La compatibilité du périmètre, du délai et du budget initial est à contrôler avec les intervenants avant engagement complémentaire.

| Décision | Proposition de référence | Validation / dépendance |
|---|---|---|
| Mode de réservation | Deux modes au choix du propriétaire, par annonce ; mode sur demande par défaut à la première publication. | Orientation validée ; contrôle périmètre/budget. |
| Fenêtre de réservation | Six mois à l'avance. | Validation KASALYA. |
| Durée de séjour | Minimum une nuit ; pas de plafond commercial global ; séjours ≥28 nuits : moteur commun. | Retenu pour MVP ; conformité et plafonds PSP avant production. |
| Disponibilité | Ouverte par défaut après publication ; fermetures manuelles ; acceptations conditionnelles sans verrou. | Orientation validée ; recette UX/backend. |
| Blocage de paiement | 15 minutes, ajustable selon résultats CinetPay. | Tests techniques/PSP. |
| Politique annulation | Barème par nuit inchangé : ≥168 h 0 % ; 72–<168 h 25 % ; 24–<72 h 50 % ; <24 h 100 %. Fenêtre temporelle 24 h si confirmation ≥168 h avant arrivée, 30 min sinon, totale et partielle. | Orientation retenue ; CGU/CGV et contrôle juridique. |
| No-show | 3 h de grâce à partir de l’arrivée convenue, jamais avant confirmation, et tentative de contact ; première nuit retenue à 100 %, barème sur les suivantes. | Retenu ; contrat propriétaire et recette. |
| Départ anticipé | Nuits consommées dues ; barème sur les nuits non consommées ; exception si manquement du logement. | Retenu ; contrat propriétaire et recette. |
| Annulations propriétaire | Suivi 90 jours + taux ; avertissement puis examen et suspension graduée. | Validation KASALYA/contrat propriétaire. |
| Commissions | Classique 12/10/8 % ; Premium 10/8/6 % selon nombre de nuits. | Paramètres conservés ; taux/assiette à formaliser dans le contrat propriétaire. |
| Frais PSP | KASALYA les supporte sur sa marge par défaut. | Contrat CinetPay et modèle économique. |
| Reversements | Après séjour et fenêtre de réclamation ; objectif 5 jours ouvrés. | CinetPay + analyse juridique. |
| Abonnement Premium | Classique gratuit et Premium facultatif à 10 000 FCFA / 30 jours ; renouvellement manuel sans prélèvement récurrent. | Modèle retenu ; modalités commerciales restantes à confirmer. |
| Quota Classique | Trois annonces actives. | Validation KASALYA. |
| Horaires | Check-in 14 h / check-out 12 h par défaut. | Validation KASALYA et propriétaires. |
| Délai litige | Signalement rapide à l'arrivée ; fenêtre opérationnelle 24 h selon cas. | Validation opérationnelle/juridique. |
| Données | Fermeture possible après 12 mois d’inactivité ; préavis 30 jours ; conservation par catégorie, sans effacement général automatique. | Orientation cliente ; validation juridique/autorité compétente. |
| Mode sur demande | Réponse propriétaire sous 12 h, au plus tard fin du jour d’arrivée ; pas de verrou pendant l’attente ni à l’acceptation. | Retenu ; recette. |
| Paiement après acceptation | Demande acceptée payable jusqu’à fin du jour d’arrivée ; verrou 15 min au déclenchement du paiement ; pas de transactions incompatibles. | Retenu ; tests CinetPay. |
| Paiement incertain | Blocage conservé en rapprochement jusqu’à statut final ; pas de nouvelle tentative incompatible. | Confirmation technique CinetPay. |
| Commission prolongation | Taux/statut initiaux conservés ; même taux appliqué au montant supplémentaire ; pas de nouvelle fenêtre gratuite. | Retenu ; contrat propriétaire. |
| Heure de référence par nuit | Heure de check-in configurée sur l’annonce, appliquée à chaque date de nuit ; calcul au timestamp serveur et dans le fuseau du logement. | Validation opérationnelle KASALYA et UX/UI. |
| Réduction partielle avant arrivée | Gratuite dans la fenêtre ; barème sur les nuits retirées après échéance ; nuits restantes inchangées. | Retenu ; recette. |
| Crédit après réattribution | Remboursement complémentaire plafonné à la pénalité initiale et au prix hébergement réellement encaissé sur la même nuit via KASALYA après séjour effectué ; rapprochement manuel au MVP. | Validation commerciale, juridique et contrat propriétaire. |
| Commission sur pénalité | Taux initial appliqué à la pénalité définitivement conservée ; solde au propriétaire ; régularisation au prorata de tout crédit/remboursement. | Retenu ; formalisation écrite dans le contrat propriétaire. |
| Remboursements et ajustements au MVP | Calcul affiché par nuit ; approbation/exécution manuelles ; Remboursé uniquement après confirmation PSP. | Périmètre et validation CinetPay. |
| Vlog Premium | Un seul vlog offert par propriétaire après deux périodes Premium consécutives ; gestion manuelle. | Décision cliente. |
| Arrivée du client | Déclaration simple horodatée ; fenêtre gratuite exclusivement temporelle ; gestion des litiges manuelle. | Arbitrage de réalisation ; recette. |
| Modification après paiement | Pas de changement direct ; annulation/recréation, réduction ou prolongation distincte. | Retenu ; recette. |
| Compatibilité MVP | Contrôle des charges et du budget initial ; extensions à formaliser avant engagement. | Coordination et intervenants. |
| Recette | Tests fonctionnels, concurrence, paiements et rapprochements, calculs, remboursements et reversements poussés ; preuves de recette. | À exécuter avant production. |

### Confirmation CinetPay indispensable

- Le compte marchand KASALYA est-il autorisé à encaisser des paiements relatifs à des logements exploités par des propriétaires partenaires ?
- Le versement différé des parts propriétaires après le séjour est-il contractuellement et techniquement autorisé ?
- Existe-t-il un produit marketplace, sous-comptes, cantonnement ou paiement fractionné adapté, et quelles sont ses conditions ? Quels sont les délais de disponibilité des fonds, les frais d'encaissement, les frais de transfert, les délais de remboursement et les limites ?
- Quels webhooks, vérifications serveur, références et procédures de rapprochement sont disponibles en production ?

### Confirmation juridique et conformité

- Faire vérifier le rôle exact de KASALYA dans la réservation et l'encaissement des fonds pour les propriétaires partenaires, au regard de l'Instruction BCEAO n°001-01-2024.
- Faire valider les CGU/CGV, contrats propriétaires, politique d'annulation, pénalités, remboursements, dépôts de garantie et conditions de séjour.
- Confirmer les obligations d'information précontractuelle au regard de la loi ivoirienne n°2016-412 relative à la consommation.
- Faire valider la politique de confidentialité, les formalités et durées de conservation conformément au régime ivoirien de protection des données personnelles.
- Vérifier les exigences administratives et touristiques applicables aux types de logements proposés.
- Faire vérifier les obligations locatives, touristiques et fiscales/comptables applicables aux séjours prolongés, aux taxes, pénalités et règlements propriétaires.
- Formaliser les conditions de récupération ou compensation des sommes déjà versées lors d’un crédit de réattribution.
- Vérifier la conformité des conditions de fermeture des comptes inactifs, du préavis et de la conservation par catégorie.
- Confirmer les obligations relatives aux réclamations, responsabilités et délais légaux de remboursement.

## ANNEXE F — PÉRIMÈTRE DU MVP ET ÉVOLUTIONS

| Fonction | Traitement proposé au MVP | Évolution éventuelle |
|---|---|---|
| Deux modes de réservation | Deux parcours sur un moteur unique : instantané et sur demande ; choix enregistré au niveau de chaque annonce. | Aucun moteur séparé. Synchronisation iCal/channel manager en évolution éventuelle. |
| Disponibilité et blocage temporaire | Contrôles backend et calendrier manuel. | Synchronisation iCal / channel manager. |
| Paiement CinetPay | Intégration d'un PSP unique, confirmation serveur. | Autres PSP ou moyens de paiement. |
| Commission | Calcul et suivi comptable par réservation. | Commission configurable par segment, campagne ou contrat. |
| Reversement propriétaire | Traitement manuel et rapprochement, sous réserve de conformité. | Transferts automatisés / marketplace, après accord PSP et avenant. |
| Remboursements | Décision et exécution manuelles avec traçabilité. | Workflow automatisé, après validation PSP. |
| Abonnements | Classique gratuit et Premium facultatif ; activation et renouvellement manuels, validité suivie par le système. | Automatisation des renouvellements et facturation récurrente. |
| Vlogs Premium | Un seul vlog par propriétaire après deux périodes consécutives ; organisation manuelle par KASALYA. | Module marketing ou calendrier de production. |
| Notes et avis | À confirmer dans le périmètre signé ; non présumés inclus. | Système d'avis vérifiés après séjour. |
| Messagerie / push / SMS | Canaux explicitement prévus au contrat. | Messagerie temps réel et notifications avancées. |
| Séjours longs | Moteur commun, paiement intégral et barème par nuit, sous réserve de conformité et plafonds. | Politique spécifique, préavis, échéancier ou paiement mensuel. |
| Arrivée et incidents | Déclaration d’arrivée horodatée, réclamations et rapprochements administratifs. | Check-in sécurisé et automatisations avancées. |
| Modification de séjour | Modification avant paiement ; annulation/réduction et prolongation distincte après paiement. | Gestion avancée des modifications. |

## ANNEXE G — CONSIGNES UX/UI ET RÈGLES D’INTERFACE DES DEUX MODES

### G.1. Choix du mode par annonce

Dans le formulaire de création/modification d’une annonce, prévoir un choix explicite : « Réservation instantanée » ou « Réservation sur demande ». Afficher une explication courte des conséquences de chaque mode. Le mode sur demande est proposé par défaut lors de la première publication ; le propriétaire peut le changer ultérieurement. Le changement prend effet uniquement pour les nouvelles demandes.

### G.2. Écrans du mode instantané

- Calendrier et sélection des dates, nombre de voyageurs, récapitulatif du prix et de la politique d’annulation.
- Écran de paiement avec compte à rebours de 15 minutes après création du blocage.
- Écran de résultat distinct : réservation confirmée, paiement échoué ou paiement en cours de vérification.

### G.3. Écrans du mode sur demande

- Sur la fiche logement et avant l’envoi : mention « Réservation sur demande — le propriétaire doit accepter avant paiement ; les dates ne sont garanties qu’après paiement confirmé ».
- Écran de soumission : récapitulatif des dates, du logement, du nombre de voyageurs, du prix estimé et de l’échéance de réponse de 12 heures. L’échéance de réponse est bornée par la fin du jour d’arrivée.
- Espace propriétaire : cartes de demandes reçues avec dates, voyageurs, montant estimé, heure limite, actions « Accepter » et « Refuser ». Plusieurs acceptations conditionnelles sont autorisées sans blocage.
- Après acceptation : « Demande acceptée — dates non garanties avant paiement. Vous pouvez payer jusqu’au [date/heure], sous réserve de disponibilité ». Bouton Payer ; le compte à rebours de 15 minutes ne commence qu’après acquisition du verrou au déclenchement du paiement. Pendant un verrou concurrent, afficher « Paiement temporairement indisponible » sans débit ni ouverture du PSP ; après succès concurrent, « Dates devenues indisponibles ».
- Après refus ou expiration : écran et notification indiquant que la réservation n’a pas été confirmée et qu’aucun paiement n’a été effectué. Distinguer une demande expirée, refusée, retirée ou clôturée pour indisponibilité ; aucune annulation de réservation confirmée imputable au propriétaire dans ces cas.

### G.4. États de paiement tardif ou incertain

Prévoir un état visible « Paiement en vérification » sans annoncer la réservation comme confirmée ni afficher les dates comme disponibles. Le client reçoit une consigne de ne pas relancer un second paiement avant la résolution. L’administration dispose d’une vue de rapprochement avec référence de réservation, référence PSP, montant attendu, statut observé et dernière vérification.

### G.5. Règles de cohérence pour le designer

- Ne jamais afficher « Réservation confirmée » avant la confirmation serveur.
- Ne pas afficher une demande sur demande comme une réservation payée ou ferme.
- Afficher clairement les heures locales et les échéances précises, pas uniquement « dans 12 heures » ou « dans 15 minutes ».
- Ne pas faire disparaître une annonce entière lorsqu’une seule période est réservée ; seules les nuits concernées deviennent indisponibles.
- Après refus, expiration ou indisponibilité, proposer une nouvelle sélection de dates ou des logements alternatifs, sans modifier silencieusement les dates choisies.

### G.6. Simulation d’annulation et affichage du remboursement

- Avant confirmation d’une réservation, afficher un résumé intelligible du barème, de la fenêtre gratuite applicable et d’un lien/accès aux conditions détaillées.
- Lors d’une demande d’annulation ou de réduction, afficher un tableau par nuit : date de la nuit, prix hébergement, délai restant, taux de pénalité, montant retenu et montant remboursable. La simulation

distingue fenêtre gratuite et barème ; une réduction partielle ne relance pas la fenêtre. À la confirmation de l’action, le backend recalcule et sollicite un nouvel accord si le montant change.

- Afficher séparément les frais annexes, cautions éventuelles, taxes et frais PSP lorsque leur traitement diffère du montant hébergement.
- Pour une réservation annulée le jour même, afficher explicitement l’heure de fin de la fenêtre de 30 minutes et l’heure de check-in du logement. L’heure théorique de check-in n’interrompt pas la fenêtre temporelle.
- Afficher un remboursement comme « demandé », « en cours » ou « confirmé » selon le statut réel PSP ; ne jamais annoncer un crédit de réattribution avant vérification et approbation.
- L’écran de confirmation conserve la version de politique, les prix par nuit, le fuseau horaire et le détail accepté par le client.
- Prévoir l’action « Je suis arrivé » pour une réservation confirmée ; elle enregistre une déclaration horodatée, sans contrôle automatique du check-in et sans modifier la durée de la fenêtre gratuite. Une absence de déclaration ne suffit pas à déclarer un no-show.
- Après paiement confirmé, ne pas afficher une modification directe des dates ; proposer annulation, réduction des nuits ou prolongation selon les règles.

## CONCLUSION

Ce référentiel V1.6 constitue la base consolidée des règles métier du MVP KASALYA pour la conception, le développement et la recette. Il intègre les grandes orientations validées par la direction et les arbitrages du responsable de réalisation, en préservant les dispositions non impactées de la V1.5. Les paramètres commerciaux restant à formaliser, les exceptions, les responsabilités contractuelles, les conditions CinetPay, la conformité juridique et fiscale, la compatibilité avec le budget/périmètre initial et la recette documentée doivent être sécurisés avant activation en production. Les évolutions ultérieures seront tracées dans les versions suivantes.
