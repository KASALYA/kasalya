## Règles métier KASALYA

Les règles métier du MVP sont dans `docs/KASALYA_Referentiel_Regles_Metier_V1_7.md` (V1.7, 18 décembre 2026). Elles priment sur toute hypothèse.

- Lire l'article concerné (par exemple « 8.2 », « 5.3 », annexe D pour les scénarios QA) avant de coder ou de modifier une règle de réservation, de paiement, d'annulation, de commission ou d'abonnement.
- Un paramètre marqué « à valider » ou « à confirmer » ne doit pas être codé en dur ni affiché comme définitif ; le rendre configurable.
- Règles critiques : ne jamais confirmer une réservation sur le seul retour du navigateur (confirmation serveur CinetPay obligatoire) ; ne jamais confirmer deux réservations qui se chevauchent ; ne jamais modifier rétroactivement un prix ou une politique acceptés.
- Le document est confidentiel : ne pas le publier ni le copier hors du dépôt privé.
