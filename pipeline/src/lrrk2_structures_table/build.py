import json
from datetime import UTC, datetime
from pathlib import Path

from lrrk2_structures_table.api import fetch_entities, search_entity_ids
from lrrk2_structures_table.coverage import (
    best_chain,
    construct_range,
    find_regions,
    visible_domains,
)

LRRK2_UNI_PROT_ID = "Q5S007"

# build.py -> lrrk2_structures_table -> src -> pipeline -> repo root
REPO_ROOT = Path(__file__).parents[3]
DOMAINS_PATH = REPO_ROOT / "config" / "domains.json"
DATA_DIR = REPO_ROOT / "data"


def build_row(entity: dict, domains: list[dict], lrrk2_entity_ids: list[str]) -> dict:
    """Turn one API entity into one table row."""

    entry = entity["entry"]
    method = entry["exptl"][0]["method"]
    release_year = entry["rcsb_accession_info"]["initial_release_date"][:4]
    resolutions = entry["rcsb_entry_info"]["resolution_combined"]
    resolution = (
        resolutions[0] if resolutions else None
    )  # NMR structures don't have resolution
    citation = entry["rcsb_primary_citation"]
    first_author = (
        citation["rcsb_authors"][0] if citation else None
    )  # for deposited structures without a publication

    regions = find_regions(entity, LRRK2_UNI_PROT_ID)

    # the PDB returns chains in varying order, so sort them to get the same result on every run
    instances = sorted(
        entity["polymer_entity_instances"], key=lambda instance: instance["rcsb_id"]
    )

    # best_chain returns two values, so we unpack them into two names
    chain_id, residues = best_chain(instances, regions)

    # structures without ligands have None here, and "or []" turns that into an empty list
    nonpolymers = entry["nonpolymer_entities"] or []

    ligands = sorted([item["pdbx_entity_nonpoly"]["comp_id"] for item in nonpolymers])

    partners = sorted(
        [
            other["rcsb_polymer_entity"]["pdbx_description"]
            for other in entry["polymer_entities"]
            if other["rcsb_id"] not in lrrk2_entity_ids
        ]
    )

    mutations = entity["rcsb_polymer_entity"]["pdbx_mutation"]

    return {
        "pdb_id": entry["rcsb_id"],
        "entity_id": entity["rcsb_id"],
        "chain_used": chain_id,
        "domains": visible_domains(residues, domains),
        "construct_range": construct_range(regions),
        "method": method,
        "resolution": resolution,
        "release_year": release_year,
        "ligands": ligands,
        "partners": partners,
        "mutations": mutations,
        "first_author": first_author,
        "citation": citation,
    }


def main() -> None:
    config = json.loads(DOMAINS_PATH.read_text())
    domains = config["domains"]
    entity_ids = search_entity_ids(LRRK2_UNI_PROT_ID)
    entities = fetch_entities(entity_ids)

    rows = [build_row(entity, domains, entity_ids) for entity in entities]
    rows.sort(key=lambda row: row["entity_id"])

    old_table = json.loads((DATA_DIR / "structures.json").read_text(encoding="utf-8"))
    old_count = len(old_table["rows"])

    if len(rows) < old_count:
        raise RuntimeError(f"Got {len(rows)} rows, but the old file has {old_count}")

    table = {
        "retrieved": datetime.now(UTC).isoformat(timespec="minutes"),
        "domain_source": config["source"],
        "rows": rows,
    }

    DATA_DIR.mkdir(exist_ok=True)  # create data/ if it isn't there yet
    text = json.dumps(
        table, indent=2, ensure_ascii=False
    )  # keep letters like ü readable
    (DATA_DIR / "structures.json").write_text(text, encoding="utf-8")


if __name__ == "__main__":
    main()
