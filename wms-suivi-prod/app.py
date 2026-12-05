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
