# Suivi de préparation WMS (prototype)

Lit un export du suivi de production (Excel/CSV), calcule l'avancement par tournée
et projette si chaque tournée sera **à l'heure / à risque / en retard**.

## Installation (PC pro, si Python est autorisé)
```
pip install -r requirements.txt
```

## Essai avec données fictives
```
python generer_donnees_fictives.py
streamlit run app.py
```

## Avec ton vrai export
1. Dépose le fichier dans `exports/` (ou téléverse-le dans l'appli).
2. Ouvre `config.py` et mets les vrais noms de colonnes de ton export (colonne de droite).
3. Adapte `STATUTS_TERMINES` aux statuts du WMS.

Les fichiers de données sont ignorés par git (`.gitignore`) : ne versionne jamais de données réelles.

## Tests
```
pytest
```

## Méthode de projection (à valider avec le terrain)
Cadence du site = quantité préparée sur la dernière heure. Les tournées sont servies par
ordre de départ ; fin estimée = maintenant + reste cumulé / cadence. Statut :
fin ≤ départ − marge → à l'heure ; ≤ départ → à risque ; sinon en retard.
