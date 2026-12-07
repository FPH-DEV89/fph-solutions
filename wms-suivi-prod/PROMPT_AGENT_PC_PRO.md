# Mission : mettre en route un suivi de préparation à partir d'exports WMS

## 1. Contexte

Je travaille en logistique (entreprise Steph Logistique, groupe Steph). Notre WMS est interne au groupe.
Son écran **« Suivi de production »** s'ouvre dans un navigateur web tant que le WMS est actif.
Je peux **exporter cet écran à la main en Excel** (extension à confirmer : `.xlsx`, `.xls` ou `.csv`).

**Objectif final :** un tableau de bord qui indique, tournée par tournée, l'avancement de la
préparation et si la tournée sera **à l'heure, à risque ou en retard** par rapport à son heure de
départ. À terme, il sera affiché sur la plateforme d'expédition. Pour l'instant, je suis le seul utilisateur.

Un prototype existe déjà (Python + Streamlit), testé sur des **données fictives** uniquement.
Il est dans le dossier `wms-suivi-prod/` de ce dépôt (branche `claude/wms-production-extraction-script-nko5eg`).
Il n'a jamais vu un vrai export : ta mission est de l'adapter à la réalité.

## 2. Règles impératives (sécurité et confidentialité)

Je travaille dans un grand groupe aux accès restreints. Respecte strictement ces règles :

1. **Aucun contournement** de sécurité, de proxy, d'antivirus ou de droits. Si quelque chose est bloqué, **arrête-toi et dis-le-moi** ; ne cherche pas d'astuce.
2. **Pas d'installation** de logiciel ou de paquet sans m'avoir demandé. Si Python n'est pas installé ou si `pip` est bloqué, propose-moi des alternatives (Excel + Power Query, Power BI, Power Automate) au lieu de forcer.
3. **Aucun mot de passe, jeton ou identifiant** écrit dans un fichier ou une commande. Ne demande pas mes identifiants WMS.
4. **Données confidentielles :** ne les envoie vers aucun service externe. Ne les colle pas dans un outil en ligne. Pour tout échange avec une IA ou un dépôt distant, utilise uniquement des données **anonymisées** (en-têtes de colonnes conservés, valeurs remplacées).
5. **Ne versionne jamais** de données réelles : `exports/` et les fichiers `*.xlsx/*.csv` sont déjà dans `.gitignore`, ne contourne pas ça.
6. **Lecture seule sur le WMS :** tu ne dois jamais écrire, modifier ou supprimer quoi que ce soit dans le WMS. Pas d'automatisation de l'interface (clics simulés, `pywinauto`, `pyautogui`, scraping) **sans mon accord explicite**, car l'IT n'a pas encore validé.
7. Ne modifie rien en dehors du dossier de ce projet.
8. Avant toute action irréversible ou sortante (suppression, envoi, push), **demande-moi confirmation**.
9. Sois honnête : si un test échoue ou si une étape n'a pas pu être faite, dis-le clairement.

## 3. Ce que tu dois faire, dans l'ordre

### Phase 0 : état des lieux de l'environnement (sans rien installer)
- Vérifie si Python est disponible (`python --version`) et sa version, puis si `pip` fonctionne.
- Vérifie si `pandas`, `openpyxl` et `streamlit` sont installés.
- Repère le dossier de travail, et si Excel et Power Automate sont installés.
- **Rends-moi un court rapport** et attends mon feu vert avant d'installer quoi que ce soit.

### Phase 1 : analyse d'un vrai export (je te fournis le fichier)
- Ouvre l'export **en local seulement**. Liste : format, nombre de lignes, noms exacts des colonnes, types.
- Identifie les colonnes qui correspondent à : numéro de commande, tournée, statut, quantité à préparer, quantité préparée, heure de départ, horodatage de préparation, client (facultatif).
- Liste les **valeurs distinctes de la colonne statut** et propose leur ordre logique.
- Signale les particularités : lignes d'en-tête multiples, fusions de cellules, formats de date, séparateurs, accents, valeurs vides.
- **Ne me montre que des résumés ou des exemples anonymisés**, pas de données brutes sensibles.
- Si une colonne nécessaire n'existe pas dans l'export (ex. horodatage de préparation), **dis-le-moi** et propose une alternative. N'invente pas de données.

### Phase 2 : adapter le prototype
- Modifie `config.py` : `COLONNES` (colonne de droite = nom exact dans l'export) et `STATUTS_TERMINES`.
- Si le format l'exige, adapte `charger_export()` dans `avancement.py` (en-têtes décalés, feuille précise, formats de date).
- Ajoute des **tests** avec un petit jeu de données anonymisé qui reproduit la structure réelle.
- Lance `pytest` et corrige jusqu'à ce que tout passe.

### Phase 3 : vérification sur les vraies données
- Lance `streamlit run app.py`, charge l'export, vérifie que le tableau est cohérent :
  - l'avancement par tournée correspond à ce que je vois dans le WMS (je confirmerai sur 2 ou 3 tournées) ;
  - les heures de départ sont lues correctement (fuseau, format) ;
  - les statuts « à l'heure / à risque / en retard » sont plausibles.
- Liste les écarts constatés et propose des corrections.

### Phase 4 : validation de la méthode de projection
La méthode actuelle est une **hypothèse simple**. Aide-moi à la remettre en cause :
- Cadence du site = quantité préparée sur la dernière heure (fenêtre glissante, `FENETRE_DEBIT_MIN`).
- Les tournées sont servies **par ordre de départ** ; fin estimée = maintenant + reste cumulé / cadence.
- Statut : fin ≤ départ − marge de chargement → « à l'heure » ; fin ≤ départ → « à risque » ; sinon « en retard ».

Dis-moi si cela correspond à la réalité du terrain (priorités par quai, équipes, pics de cadence) et propose
des variantes, sans les imposer.

### Phase 5 : compte rendu
Termine par un rapport court : ce qui marche, ce qui est bloqué, les décisions qui me reviennent, et les
questions à poser à l'IT (voir section 4).

## 4. Ce que tu ne dois PAS faire à ma place

Ces points relèvent de moi (ou de l'IT). Guide-moi, mais ne les fais pas seul :
- Demander à l'IT si l'automatisation de l'export (Power Automate, export planifié, API ou vue SQL en lecture seule) est autorisée.
- Observer, dans le navigateur, l'onglet **Réseau (F12)** de la page de suivi pour voir si elle expose des données JSON. Explique-moi comment, **je** regarde, puis je te décris le résultat sans copier d'adresses internes ni de jetons.
- Toute connexion directe au WMS ou à sa base de données.

## 5. Livrables attendus
1. `config.py` adapté au vrai export.
2. Un chargeur d'export robuste, avec tests anonymisés.
3. Un dashboard Streamlit fonctionnel sur mes vrais exports.
4. Un court `README` mis à jour (comment déposer l'export, lancer l'appli, quoi modifier si le WMS change).
5. Le compte rendu de la phase 5.

## 6. Style de collaboration
- Réponds en **français**, de façon claire et concise.
- Explique chaque étape en termes simples : je ne suis pas développeur.
- En cas de doute, **pose une question** plutôt que de supposer.
- Avance par petites étapes que je peux vérifier.
