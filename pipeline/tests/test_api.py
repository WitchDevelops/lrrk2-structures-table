from lrrk2_structures_table.api import search_entity_ids

# Known IDs for LRRK2 structures on 2026-12-29
# Set for validating the script
KNOWN_PDB_IDS = {
    "2ZEJ",
    "3D6T",
    "5MY9",
    "5MYC",
    "6DLO",
    "6DLP",
    "6OJE",
    "6OJF",
    "6VNO",
    "6VP6",
    "6VP7",
    "6VP8",
    "6XAF",
    "6XR4",
    "7LHT",
    "7LHW",
    "7LI3",
    "7LI4",
    "7THY",
    "7THZ",
    "8FO2",
    "8FO7",
    "8FO8",
    "8FO9",
    "8SMC",
    "8TXZ",
    "8TYQ",
    "8TZB",
    "8TZC",
    "8TZE",
    "8TZF",
    "8TZG",
    "8TZH",
    "8U1B",
    "8U7H",
    "8U7L",
    "8U8A",
    "8U8B",
    "8VH4",
    "8VH5",
    "9C76",
    "9CHO",
    "9CI3",
    "9DMI",
}


def test_search_finds_all_known_entries():
    entity_ids = search_entity_ids("Q5S007")
    # "6VNO_1" -> "6VNO"
    found_pdb_ids = {entity_id.split("_")[0] for entity_id in entity_ids}

    missing = KNOWN_PDB_IDS - found_pdb_ids

    assert missing == set()
