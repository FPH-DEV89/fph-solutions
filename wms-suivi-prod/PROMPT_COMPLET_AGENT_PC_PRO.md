# Mission : mettre en route un suivi de préparation à partir d'exports WMS

## 1. Contexte

Je travaille en logistique (entreprise Steph Logistique, groupe Steph). Notre WMS est interne au groupe.
Son écran **« Suivi de production »** s'ouvre dans un navigateur web tant que le WMS est actif.
Je peux **exporter cet écran à la main en Excel** (extension à confirmer : `.xlsx`, `.xls` ou `.csv`).

**Objectif final :** un tableau de bord qui indique, tournée par tournée, l'avancement de la
préparation et si la tournée sera **à l'heure, à risque ou en retard** par rapport à son heure de
départ. À terme, il sera affiché sur la plateforme d'expédition. Pour l'instant, je suis le seul utilisateur.

Un prototype existe déjà (Python + Streamlit), testé sur des **données fictives** uniquement.
**Son code complet est inclus à la fin de ce document (section 7).** Avant toute chose, recrée ces fichiers
tels quels dans un nouveau dossier de travail `wms-suivi-prod/` (un fichier par bloc de code, au chemin indiqué),
sans y ajouter de données réelles. Il n'a jamais vu un vrai export : ta mission est de l'adapter à la réalité.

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
- Recrée les fichiers de la section 7 dans un dossier `wms-suivi-prod/` (création de fichiers uniquement, rien d'autre).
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

---

## 7. Code source du prototype

Recrée chaque fichier ci-dessous au chemin indiqué, avec exactement ce contenu.

### `wms-suivi-prod/requirements.txt`

````text
pandas>=2.2
openpyxl>=3.1
streamlit>=1.40
pytest>=8
````

### `wms-suivi-prod/.gitignore`

````text
# Données réelles : ne jamais les versionner
exports/
*.xlsx
*.xls
*.csv
__pycache__/
.venv/
````

### `wms-suivi-prod/config.py`

````python
"""Configuration : à adapter à la structure réelle de l'export du WMS.

Seule la colonne de DROITE est à modifier : c'est le nom exact de la colonne
dans ton fichier d'export. Les noms de GAUCHE sont ceux utilisés par le code.
"""

COLONNES = {
    "commande": "commande",              # numéro de commande
    "tournee": "tournee",                # identifiant de tournée
    "client": "client",                  # (optionnel, affichage)
    "statut": "statut",                  # statut de la ligne / commande
    "qte_a_preparer": "qte_a_preparer",  # quantité demandée
    "qte_preparee": "qte_preparee",      # quantité déjà préparée
    "heure_depart": "heure_depart",      # heure de départ prévue de la tournée
    "heure_preparation": "heure_preparation",  # horodatage de fin de préparation (vide si pas fait)
}

# Marge entre la fin de préparation et le départ (chargement du camion).
MARGE_CHARGEMENT_MIN = 30

# Fenêtre sur laquelle on mesure la cadence réelle de préparation du site.
FENETRE_DEBIT_MIN = 60

# Statuts considérés comme "terminés" (adapter aux statuts du WMS).
STATUTS_TERMINES = {"PREPARE", "CHARGE", "EXPEDIE"}
````

### `wms-suivi-prod/avancement.py`

````python
"""Calcul de l'avancement de préparation par tournée et projection de retard.

Hypothèses (à valider avec le terrain) :
- L'avancement se mesure en quantité préparée / quantité à préparer.
- La cadence du site = quantité préparée sur la dernière heure (fenêtre glissante).
- Les tournées sont servies par ordre de départ : on projette la fin de
  préparation de chacune en cumulant le reste à faire des tournées qui partent avant.
"""
from __future__ import annotations

from datetime import datetime, timedelta
from pathlib import Path

import pandas as pd

import config

A_L_HEURE = "À l'heure"
A_RISQUE = "À risque"
EN_RETARD = "En retard"
PRETE = "Prête"
INDETERMINE = "Indéterminé"


def charger_export(chemin: str | Path, colonnes: dict | None = None) -> pd.DataFrame:
    """Lit un export WMS (.xlsx/.xls/.csv) et renomme les colonnes en noms internes."""
    colonnes = colonnes or config.COLONNES
    chemin = Path(chemin)
    if chemin.suffix.lower() in {".xlsx", ".xlsm", ".xls"}:
        df = pd.read_excel(chemin)
    else:
        df = pd.read_csv(chemin, sep=None, engine="python")

    manquantes = [v for k, v in colonnes.items() if k != "client" and v not in df.columns]
    if manquantes:
        raise ValueError(
            f"Colonnes introuvables dans l'export : {manquantes}. "
            f"Colonnes présentes : {list(df.columns)}. Adapte config.COLONNES."
        )
    inverse = {v: k for k, v in colonnes.items() if v in df.columns}
    df = df.rename(columns=inverse)
    df["heure_depart"] = pd.to_datetime(df["heure_depart"])
    df["heure_preparation"] = pd.to_datetime(df["heure_preparation"], errors="coerce")
    for c in ("qte_a_preparer", "qte_preparee"):
        df[c] = pd.to_numeric(df[c], errors="coerce").fillna(0)
    return df


def debit_site(df: pd.DataFrame, maintenant: datetime,
               fenetre_min: int = config.FENETRE_DEBIT_MIN) -> float:
    """Quantité préparée par heure sur la fenêtre glissante (0 si rien)."""
    debut = maintenant - timedelta(minutes=fenetre_min)
    recent = df[(df["heure_preparation"] > debut) & (df["heure_preparation"] <= maintenant)]
    return float(recent["qte_preparee"].sum()) / (fenetre_min / 60)


def avancement_par_tournee(df: pd.DataFrame, maintenant: datetime,
                           marge_min: int = config.MARGE_CHARGEMENT_MIN,
                           debit: float | None = None) -> pd.DataFrame:
    """Une ligne par tournée : avancement, fin estimée, statut."""
    if debit is None:
        debit = debit_site(df, maintenant)

    t = (
        df.groupby("tournee")
        .agg(
            commandes=("commande", "nunique"),
            qte_a_preparer=("qte_a_preparer", "sum"),
            qte_preparee=("qte_preparee", "sum"),
            heure_depart=("heure_depart", "min"),
        )
        .reset_index()
        .sort_values("heure_depart")
        .reset_index(drop=True)
    )
    t["reste"] = (t["qte_a_preparer"] - t["qte_preparee"]).clip(lower=0)
    t["avancement_pct"] = (
        (t["qte_preparee"] / t["qte_a_preparer"]).where(t["qte_a_preparer"] > 0, 1.0) * 100
    ).clip(upper=100).round(1)

    # Projection : on sert les tournées dans l'ordre de départ.
    t["reste_cumule"] = t["reste"].cumsum()
    if debit > 0:
        t["fin_estimee"] = [
            maintenant + timedelta(hours=float(c) / debit) for c in t["reste_cumule"]
        ]
    else:
        t["fin_estimee"] = pd.NaT

    def statut(row) -> str:
        if row["reste"] == 0:
            return PRETE
        if pd.isna(row["fin_estimee"]):
            return INDETERMINE
        if row["fin_estimee"] <= row["heure_depart"] - timedelta(minutes=marge_min):
            return A_L_HEURE
        if row["fin_estimee"] <= row["heure_depart"]:
            return A_RISQUE
        return EN_RETARD

    t["statut"] = t.apply(statut, axis=1)
    t["retard_min"] = [
        None if pd.isna(f) else round((f - d).total_seconds() / 60)
        for f, d in zip(t["fin_estimee"], t["heure_depart"])
    ]
    return t.drop(columns=["reste_cumule"])
````

### `wms-suivi-prod/generer_donnees_fictives.py`

````python
"""Génère un faux export WMS pour tester le dashboard (aucune donnée réelle)."""
from __future__ import annotations

import argparse
import random
from datetime import datetime, timedelta
from pathlib import Path

import pandas as pd


def generer(maintenant: datetime, seed: int = 42) -> pd.DataFrame:
    rnd = random.Random(seed)
    lignes = []
    n = 0
    for i in range(1, 9):  # 8 tournées
        depart = maintenant + timedelta(minutes=45 + i * rnd.randint(25, 45))
        avance = max(0.0, 1.0 - i * 0.12 + rnd.uniform(-0.1, 0.1))  # les premières sont plus avancées
        for _ in range(rnd.randint(6, 14)):
            n += 1
            qte = rnd.randint(5, 60)
            fait = rnd.random() < avance
            lignes.append({
                "commande": f"CMD{n:05d}",
                "tournee": f"T{i:02d}",
                "client": f"Client {rnd.randint(1, 40):02d}",
                "statut": "PREPARE" if fait else rnd.choice(["A_PREPARER", "EN_COURS"]),
                "qte_a_preparer": qte,
                "qte_preparee": qte if fait else 0,
                "heure_depart": depart,
                "heure_preparation": (
                    maintenant - timedelta(minutes=rnd.randint(1, 600)) if fait else pd.NaT
                ),
            })
    return pd.DataFrame(lignes)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--sortie", default="exports/export_fictif.xlsx")
    a = p.parse_args()
    Path(a.sortie).parent.mkdir(parents=True, exist_ok=True)
    generer(datetime.now().replace(second=0, microsecond=0)).to_excel(a.sortie, index=False)
    print(f"Export fictif écrit : {a.sortie}")
````

### `wms-suivi-prod/app.py`

````python
"""Dashboard de suivi de préparation : lancer avec `streamlit run app.py`."""
from __future__ import annotations

from datetime import datetime
from pathlib import Path

import pandas as pd
import streamlit as st

import avancement as av

DOSSIER_EXPORTS = Path("exports")
COULEURS = {av.A_L_HEURE: "🟢", av.A_RISQUE: "🟠", av.EN_RETARD: "🔴", av.PRETE: "✅", av.INDETERMINE: "⚪"}

st.set_page_config(page_title="Suivi de préparation", page_icon="📦", layout="wide")
st.title("📦 Suivi de préparation – départs de tournées")

with st.sidebar:
    st.header("Source")
    televerse = st.file_uploader("Export WMS (.xlsx / .csv)", type=["xlsx", "xls", "csv"])
    actualisation = st.number_input("Actualisation auto (min, 0 = off)", 0, 60, 5)
    marge = st.number_input("Marge de chargement (min)", 0, 120, 30)
    st.caption("Sans fichier téléversé, le plus récent du dossier `exports/` est utilisé.")


def dernier_export() -> Path | None:
    fichiers = [p for p in DOSSIER_EXPORTS.glob("*") if p.suffix.lower() in {".xlsx", ".xls", ".csv"}]
    return max(fichiers, key=lambda p: p.stat().st_mtime) if fichiers else None


@st.fragment(run_every=f"{int(actualisation)}m" if actualisation else None)
def tableau():
    source = televerse or dernier_export()
    if source is None:
        st.info("Aucun export. Dépose un fichier à gauche ou lance `python generer_donnees_fictives.py`.")
        return
    try:
        df = av.charger_export(source)
    except ValueError as e:
        st.error(str(e))
        return

    maintenant = datetime.now()
    debit = av.debit_site(df, maintenant)
    t = av.avancement_par_tournee(df, maintenant, marge_min=int(marge), debit=debit)

    c = st.columns(5)
    c[0].metric("Tournées", len(t))
    c[1].metric("Avancement global", f"{t.qte_preparee.sum() / max(t.qte_a_preparer.sum(), 1):.0%}")
    c[2].metric("Cadence (u/h)", f"{debit:.0f}")
    c[3].metric("À risque", int((t.statut == av.A_RISQUE).sum()))
    c[4].metric("En retard", int((t.statut == av.EN_RETARD).sum()))
    st.caption(f"Mis à jour à {maintenant:%H:%M:%S} · source : {getattr(source, 'name', source)}")

    aff = pd.DataFrame({
        "": t.statut.map(COULEURS),
        "Tournée": t.tournee,
        "Statut": t.statut,
        "Départ": t.heure_depart.dt.strftime("%H:%M"),
        "Fin estimée": t.fin_estimee.apply(lambda x: "–" if pd.isna(x) else x.strftime("%H:%M")),
        "Écart (min)": t.retard_min,
        "Avancement": t.avancement_pct,
        "Reste (u)": t.reste.astype(int),
        "Commandes": t.commandes,
    })
    st.dataframe(
        aff, hide_index=True, use_container_width=True,
        column_config={"Avancement": st.column_config.ProgressColumn(
            "Avancement", format="%.0f%%", min_value=0, max_value=100)},
    )
    st.caption("Écart négatif = avance sur le départ. Projection : tournées servies dans l'ordre de départ, "
               "à la cadence mesurée sur la dernière heure.")


tableau()
````

### `wms-suivi-prod/tests/test_avancement.py`

````python
import sys
from datetime import datetime, timedelta
from pathlib import Path

import pandas as pd

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import avancement as av  # noqa: E402

NOW = datetime(2026, 12, 5, 10, 0)


def _df(rows):
    df = pd.DataFrame(rows, columns=[
        "commande", "tournee", "qte_a_preparer", "qte_preparee", "heure_depart", "heure_preparation"])
    df["heure_depart"] = pd.to_datetime(df["heure_depart"])
    df["heure_preparation"] = pd.to_datetime(df["heure_preparation"])
    return df


def test_debit_fenetre_glissante():
    df = _df([
        ("A", "T1", 100, 100, NOW + timedelta(hours=5), NOW - timedelta(minutes=30)),
        ("B", "T1", 100, 100, NOW + timedelta(hours=5), NOW - timedelta(minutes=90)),  # hors fenêtre
    ])
    assert av.debit_site(df, NOW) == 100.0


def test_statuts():
    # cadence = 100/h ; T1 reste 50 -> fin +30min ; T2 reste 200 cumulé 250 -> +2h30
    df = _df([
        ("A", "T1", 50, 0, NOW + timedelta(hours=2), None),
        ("B", "T2", 200, 0, NOW + timedelta(hours=2), None),
        ("C", "T3", 50, 50, NOW + timedelta(hours=1), NOW - timedelta(minutes=10)),
        ("D", "T9", 50, 50, NOW + timedelta(hours=1), NOW - timedelta(minutes=20)),  # débit total 100/h
    ])
    r = av.avancement_par_tournee(df, NOW).set_index("tournee")
    assert r.loc["T1", "statut"] == av.A_L_HEURE
    assert r.loc["T2", "statut"] == av.EN_RETARD
    assert r.loc["T3", "statut"] == av.PRETE


def test_sans_debit_indetermine():
    df = _df([("A", "T1", 50, 0, NOW + timedelta(hours=2), None)])
    r = av.avancement_par_tournee(df, NOW)
    assert r.loc[0, "statut"] == av.INDETERMINE
````

### `wms-suivi-prod/README.md`

````markdown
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
````
