# Brief : refonte visuelle "pas IA slop" (Next.js 16 + Tailwind 4)

Lis d'abord node_modules/next/dist/docs si tu touches une API Next. Change UNIQUEMENT le visuel : classes, CSS, polices, structure JSX des composants listés. Ne touche pas : contenu texte (sauf supprimer l'étiquette "Stack :" et les eyebrows), données (src/data, src/content), API routes, formulaires (logique), SEO/metadata, JSON-LD, public/, scripts/, .github.

## Problème
Le site ressemble à un template généré : néon cyan #00d4ff, glows/ombres lumineuses, hero avec icosaèdre 3D wireframe + sparkles, grille "blueprint", logo qui brille, soulignement dégradé, eyebrows en MAJUSCULES espacées (22 occurrences "uppercase tracking-widest"), pills partout (32 rounded-full), backdrop-blur, LiquidGlassLens, cartes toutes identiques et centrées.

## Direction : éditorial, chaud, sobre (artisan qui construit des outils métier)
- Palette (tokens CSS dans globals.css, plus aucun hex littéral dans les composants) :
  - clair : fond #f5f2ec, texte #1b1a17, texte secondaire #5f5b52, filet #d9d4c9, surface #ece7dd
  - sombre : fond #14130f, texte #ece8de, secondaire #a29d90, filet #2e2c25, surface #1c1b16
  - UN seul accent : terre cuite #c2410c (clair) / #e8793f (sombre), utilisé pour liens, bouton principal, focus. Rien d'autre en couleur.
  - Supprimer l'échelle zinc teintée bleu et toute référence cyan/#00d4ff/#0088ff/sky/blue.
- Typo : titres en serif Newsreader (next/font/google, poids 500, tracking normal ou léger négatif, jamais gras 700), corps Geist (déjà là), Geist Mono seulement pour du vrai code. Titres hero 56-88px, sections 36-48px, corps 17-18px, interligne 1.6.
- Formes : rayons 4-8px (boutons, cartes, inputs) ; plus de rounded-full sauf avatar si besoin. Pas d'ombres lumineuses ; au plus un filet 1px. Pas de backdrop-blur, pas de dégradés, pas d'emoji-icônes.
- Labels / eyebrows : supprimer les eyebrows (p "Portfolio" etc.). Si un label est utile : police corps, casse normale, sans tracking, plus petit.
- Mise en page : asymétrique et alignée à gauche (colonne de texte 7/12 + espace), sections séparées par des filets fins et de grands espaces, pas tout centré. Conteneur max-w-6xl conservé.

## Fichiers et consignes
1. Hero.tsx : supprimer Hero3D (supprimer Hero3D.tsx), la grille, le radial, le logo géant lumineux, le soulignement dégradé, les badges techno et "Stack :". Nouveau hero : titre serif en 1 phrase (garde le texte actuel "Solutions logicielles sur mesure" comme h1 ; FPH Solutions reste dans le header), une phrase de sous-titre tirée du texte existant du site, 2 actions (bouton plein accent + lien souligné), alignés à gauche. Visible en entier à 1280x800. Animation : un seul fondu discret (opacity), respecter prefers-reduced-motion. Garder min-h raisonnable (pas 100dvh forcé).
2. Header.tsx : retirer LiquidGlassLens et tout effet verre/blur ; barre simple fond = fond de page, filet bas 1px, logo petit (fph-logo-sm) + nom en texte. Menu mobile propre. Supprimer LiquidGlassLens.tsx.
3. ProjectCarousel.tsx / ProjectCard.tsx / ProjectGrid.tsx : remplacer le carrousel par une liste/grille éditoriale statique : grande capture à gauche ou en haut, titre serif, une ligne de description, lien "Voir le projet". Pas de carrousel auto, pas de flèches stylées, pas de glow. Garder les mêmes props `projects` et les mêmes liens. Alterner la mise en page (gauche/droite) ou liste numérotée en texte, au choix, mais sobre.
4. SocialProof, About, Services, MaintenanceSection, FAQ, ContactForm, TicketForm, Footer, CookieBanner, ThemeToggle, pages (blog, projets, légales, maintenance) : retirer tout ce qui est listé dans "Problème", appliquer les tokens, boutons : un seul style primaire (plein accent, rayon 6px), un secondaire (bordure filet). Services : liste à filets (titre à gauche, description à droite) plutôt que 3 cartes identiques avec icône. Aucune icône dans un rond coloré. Pas de cartes dans des cartes.
5. globals.css : nouveaux tokens, `.blog-prose` aligné (liens accent, blockquote filet accent sans italique forcé, titres serif). Garder la bascule dark (classe .dark) fonctionnelle.
6. Accessibilité : :focus-visible visible partout (outline 2px accent, offset 2px), contraste AA clair ET sombre, cibles tactiles >= 44px, prefers-reduced-motion respecté, `overflow-x: clip` sur html et body (jamais hidden, jamais 100vw).
7. Nettoyage : retirer de package.json les dépendances devenues inutiles (three, @react-three/fiber, @react-three/drei, liquid-glass-js, @types/three si présent) seulement si plus aucun import ; relancer `npm install --ignore-scripts` pour mettre à jour package-lock.json.

## Vérifs obligatoires avant de finir
- `npm run lint` et `npm run build` passent.
- `grep -rniE "00d4ff|0088ff|cyan|uppercase tracking|backdrop-blur|rounded-full|Hero3D|LiquidGlass|three" src package.json` ne renvoie plus rien d'injustifié.
- Un commit final, message "Design : refonte sobre (éditorial, accent unique)", puis un résumé court des fichiers touchés.
