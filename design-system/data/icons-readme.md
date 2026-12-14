Jeu d'icônes Hugeicons (contour arrondi, 1,5px) : 167 icônes dans `icons.json`, sous la forme `{ "nom": { "w", "h", "p" } }` où `p` est le balisage SVG interne et `w` / `h` la boîte de dessin.

Pour un projet sans React : insérez `<svg viewBox="0 0 {w} {h}" fill="currentColor">{p}</svg>`. L'icône prend `currentColor`, donc la couleur du texte parent. Dans React, utilisez `Icon` avec `name`.

Parmi elles, pour un logement : `home-03`, `building-04`, `location-10`, `calendar-01`, `user`, `user-multiple`, `search-01`. Les 31 icônes ajoutées pour KASALYA (favori, équipements, confiance, paiement) sont dessinées sur une boîte de 24 en contour (`stroke="currentColor"` dans `p`) ; elles s'insèrent de la même façon, avec `fill="currentColor"` sur le `<svg>` sans effet sur elles. Les icônes `menu-*` viennent de l'application de gestion d'origine (ventes, achats, inventaire, livraison…) et sont à réemployer ou à écarter selon vos modules.

Vérifiez la licence du jeu Hugeicons pour votre usage avant de publier une application hors de ce projet.
