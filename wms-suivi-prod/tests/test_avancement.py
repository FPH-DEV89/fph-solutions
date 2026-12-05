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
