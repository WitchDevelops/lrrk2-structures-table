import httpx

SEARCH_URL = "https://search.rcsb.org/rcsbsearch/v2/query"


def search_entity_ids(accession: str) -> list[str]:
    """Return IDs of all PDB entities for one UniProt accession."""
    query = {
        "query": {
            "type": "terminal",
            "service": "text",
            "parameters": {
                "attribute": "rcsb_polymer_entity_container_identifiers.reference_sequence_identifiers.database_accession",
                "operator": "exact_match",
                "value": accession,
            },
        },
        "return_type": "polymer_entity",
        "request_options": {"paginate": {"start": 0, "rows": 200}},
    }

    response = httpx.post(SEARCH_URL, json=query)

    # No try/except here, becahse the raise_for_status() already raises and exception
    response.raise_for_status()

    if response.status_code == 204:
        return []

    data = response.json()
    identifiers = [record["identifier"] for record in data["result_set"]]

    return identifiers