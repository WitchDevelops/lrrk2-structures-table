import httpx

SEARCH_URL = "https://search.rcsb.org/rcsbsearch/v2/query"

DATA_URL = "https://data.rcsb.org/graphql"

DETAILS_QUERY = """
query ($ids: [String!]!) {
  polymer_entities(entity_ids: $ids) {
    rcsb_id
    rcsb_polymer_entity { pdbx_description pdbx_mutation }
    rcsb_entity_source_organism { ncbi_scientific_name }
    rcsb_polymer_entity_align {
      reference_database_accession
      aligned_regions { entity_beg_seq_id ref_beg_seq_id length }
    }
    polymer_entity_instances {
      rcsb_id
      rcsb_polymer_instance_feature {
        type
        feature_positions { beg_seq_id end_seq_id }
      }
    }
    entry {
      rcsb_id
      struct { title }
      exptl { method }
      rcsb_entry_info { resolution_combined }
      rcsb_accession_info { deposit_date initial_release_date }
            rcsb_primary_citation {
        rcsb_authors
        title
        rcsb_journal_abbrev
        journal_volume
        page_first
        page_last
        year
        pdbx_database_id_DOI
        pdbx_database_id_PubMed
      }
      nonpolymer_entities { pdbx_entity_nonpoly { comp_id name } }
      polymer_entities {
        rcsb_id
        rcsb_polymer_entity { pdbx_description }
      }
    }
  }
}"""


# Get all PDB IDs for given protein (UniProt ID)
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


# Get details for a given structure (PDB ID)
def fetch_entities(entity_ids: list[str]) -> list[dict]:
    """Return details for each PDB entity ID."""
    body = {"query": DETAILS_QUERY, "variables": {"ids": entity_ids}}

    response = httpx.post(DATA_URL, json=body)
    response.raise_for_status()

    data = response.json()

    if "errors" in data:
        raise RuntimeError(data["errors"])

    entities = data["data"]["polymer_entities"]

    return entities
