import json
from pathlib import Path

from lrrk2_structures_table.coverage import (
    construct_residues,
    find_gaps,
    resolved_fraction,
    resolved_residues,
    visible_domains,
)

TESTS_DIR = Path(__file__).parent
CONFIG_DIR = TESTS_DIR.parent.parent / "config"


def test_construct_residues():
    regions = [{"entity_beg_seq_id": 3, "ref_beg_seq_id": 1327, "length": 100}]

    residues = construct_residues(regions)

    assert len(residues) == 100
    assert min(residues) == 1327
    assert max(residues) == 1426


def test_resolved_fraction():
    residues = {8, 9, 10, 11, 13, 14, 15}

    assert resolved_fraction(residues, 10, 14) == 0.8


def test_visible_domains_6vno():
    entity = json.loads((TESTS_DIR / "data" / "6VNO.json").read_text())[0]
    domains = json.loads((CONFIG_DIR / "domains.json").read_text())["domains"]
    regions = entity["rcsb_polymer_entity_align"][0]["aligned_regions"]
    gaps = find_gaps(entity["polymer_entity_instances"][0])

    residues = resolved_residues(regions, gaps)

    assert visible_domains(residues, domains) == [
        "ROC",
        "COR-A",
        "COR-B",
        "KIN",
        "WD40",
    ]
