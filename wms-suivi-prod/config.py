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
