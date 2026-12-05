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
