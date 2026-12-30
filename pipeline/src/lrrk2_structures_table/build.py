from lrrk2_structures_table.api import fetch_entities, search_entity_ids

LRRK2_UNI_PROT_ID = "Q5S007"


def main() -> None:
    entity_ids = search_entity_ids(LRRK2_UNI_PROT_ID)
    entities = fetch_entities(entity_ids)

    for entity in entities:
        entry = entity["entry"]
        method = entry["exptl"][0]["method"]
        release_year = entry["rcsb_accession_info"]["initial_release_date"][:4]
        resolutions = entry["rcsb_entry_info"]["resolution_combined"]
        resolution = resolutions[0] if resolutions else None
        citation = entry["rcsb_primary_citation"]
        first_author = citation["rcsb_authors"][0]
        print(entity["rcsb_id"], method, resolution, release_year, first_author)


if __name__ == "__main__":
    main()
