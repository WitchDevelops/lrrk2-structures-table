# Construct used for expression
def construct_residues(aligned_regions: list[dict]) -> set[int]:
    """Return the UniProt positions covered by the construct."""

    residues = set()
    for region in aligned_regions:
        start = region["ref_beg_seq_id"]
        stop = start + region["length"]
        residues.update(range(start, stop))

    return residues


# Part of the construct that's actually in the solved structure
def resolved_residues(aligned_regions: list[dict], gaps: list[dict]) -> set[int]:
    """Return the UniProt positions visible in the structure."""

    missing = set()
    for gap in gaps:
        missing.update(range(gap["beg_seq_id"], gap["end_seq_id"] + 1))

    residues = set()
    for region in aligned_regions:
        for i in range(region["length"]):
            construct_position = region["entity_beg_seq_id"] + i
            uniprot_position = region["ref_beg_seq_id"] + i

            if construct_position not in missing:
                residues.add(uniprot_position)

    return residues


# Measure the % residues that are resolved in the experimental structure
def resolved_fraction(residues: set[int], start: int, end: int) -> float:
    """Return how much of a domain is resolved, from 0 to 1."""
    domain = set(range(start, end + 1))

    return len(domain & residues) / len(domain)


def find_gaps(instance: dict) -> list[dict]:
    """Return the unresolved ranges of one chain, in construct numbering."""
    gaps = []
    for feature in instance["rcsb_polymer_instance_feature"]:
        if feature["type"] == "UNOBSERVED_RESIDUE_XYZ":
            gaps.extend(feature["feature_positions"])
    return gaps


def find_regions(entity: dict, accession: str) -> list[dict]:
    """Return the regions of the construct that match one UniProt entry."""
    regions = []
    for alignment in entity["rcsb_polymer_entity_align"]:
        if alignment["reference_database_accession"] == accession:
            regions.extend(alignment["aligned_regions"])
    return regions


def best_chain(instances: list[dict], regions: list[dict]) -> tuple[str, set[int]]:
    """Return the ID and visible residues of the most complete chain."""
    best_id = ""
    best_residues = set()
    for instance in instances:
        gaps = find_gaps(instance)
        residues = resolved_residues(regions, gaps)
        if len(residues) > len(best_residues):
            best_id = instance["rcsb_id"]
            best_residues = residues
    return best_id, best_residues


# Using above 50% of resolved residues as structural information on a given domain
VISIBLE_CUTOFF = 0.5


def visible_domains(residues: set[int], domains: list[dict]) -> list[str]:
    """Return the names of the domains that are at least half resolved."""
    names = []
    for domain in domains:
        fraction = resolved_fraction(residues, domain["start"], domain["end"])
        if fraction >= VISIBLE_CUTOFF:
            names.append(domain["name"])
    return names


def construct_range(regions: list[dict]) -> str:
    """Return the construct boundaries as text, e.g. "1327-2527"."""
    parts = []
    for region in regions:
        start = region["ref_beg_seq_id"]
        end = start + region["length"] - 1
        parts.append(f"{start}-{end}")
    return ", ".join(parts)
