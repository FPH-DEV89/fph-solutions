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
