[![License: MIT](https://img.shields.io/github/license/WitchDevelops/lrrk2-structures-table)](LICENSE)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25832433.svg)](https://doi.org/10.5281/zenodo.25832433)

# LRRK2 structures table

It's a table that gathers all experimental structures of human LRRK2 (UniProt [Q5S007](https://www.uniprot.org/uniprotkb/Q5S007)) that are deposited in the Protein Data Bank, showing which domains are visible in each structure. 

A Python script queries the PDB and writes [`data/structures.json`](data/structures.json). A static React page displays it as a table. It allows sorting and filtering, as well as hiding some default columns, so that one can get a quick overview of all the available structural data in a format that suits them most.

Thanks to a GitHub action that runs every Wednesday (about 6 hours after PDB makes a new release), the [`data/structures.json`](data/structures.json) is always updated automatically. The date of the last PDB query is stored in the file as `retrieved`.

## How it works

- **Finding structures:** the RCSB Search API returns every PDB entity mapped to Q5S007. The table has one row per entity, so an entry with several LRRK2 constructs has several rows.
- **Construct:** the UniProt residue range covered by the crystallised or imaged protein, whether or not it is resolved.
- **Visible domains:** a domain is listed when at least 50% of its residues are resolved.
- **Several copies of a chain:** the copy with the most resolved residues is used, and is named in the table. If copies are equally complete, the first one by chain ID is used.

## See it live

Deployed to https://witchdevelops.github.io/lrrk2-structures-table/

## Domain boundaries

| Domain | Residues | InterPro entry |
| ------ | --------- | -------------- |
| ARM | 17-649 | [IPR056597](https://www.ebi.ac.uk/interpro/entry/InterPro/IPR056597/) |
| ANK | 679-808 | [IPR056593](https://www.ebi.ac.uk/interpro/entry/InterPro/IPR056593/) |
| LRR | 940-1327 | [IPR032675](https://www.ebi.ac.uk/interpro/entry/InterPro/IPR032675/) |
| ROC | 1328-1511 | [IPR020859](https://www.ebi.ac.uk/interpro/entry/InterPro/IPR020859/) |
| COR-A | 1546-1671 | [IPR032171](https://www.ebi.ac.uk/interpro/entry/InterPro/IPR032171/) |
| COR-B | 1689-1858 | [IPR057263](https://www.ebi.ac.uk/interpro/entry/InterPro/IPR057263/) |
| KIN | 1879-2138 | [IPR000719](https://www.ebi.ac.uk/interpro/entry/InterPro/IPR000719/) |
| WD40 | 2139-2496 | [IPR056602](https://www.ebi.ac.uk/interpro/entry/InterPro/IPR056602/) |

Source: InterPro release 111.0, accessed 30 December 2026. LRR joins two adjoining matches and is cut from 1334 to 1327 so that it does not overlap ROC. The script reads the boundaries from [`config/domains.json`](config/domains.json).

Domain boundaries differ between sources such as UniProt and [Alessi & Pfeffer (2024)](https://doi.org/10.1146/annurev-biochem-030122-051144), especially for the repeat domains (ARM, ANK, LRR and WD40). InterPro was chosen because it covers every LRRK2 domain, including separate COR-A and COR-B, using sequence models (profiles and hidden Markov models) from databases such as Pfam, PROSITE and CATH-Gene3D, and its numbered releases make the boundaries reproducible.

## Limits

- Published domain boundaries differ between sources, and other boundaries can change which domains count as visible.
- "Visible" says that residues were modelled, not how well. Be careful with low-resolution entries such as 6XR4 (14 Å).
- 5MY9 and 5MYC contain short LRRK2 peptides, so they list no domains.
- Only human LRRK2 is included: no homologues and no predicted models.

## Run it

You need [uv](https://docs.astral.sh/uv/) and [Node.js](https://nodejs.org/en/download).

To manually update the data:

```bash
cd pipeline
uv run python -m lrrk2_structures_table.build
```

To run the tests (some query the live PDB API):

```bash
cd pipeline
uv run pytest
```

To start the web page locally:

```bash
cd web
npm install
npm run dev
```

## Data sources and licences

The code is released under the [MIT licence](LICENSE). The data keep the terms of their sources:

- **PDB**, through [RCSB PDB](https://www.rcsb.org): [CC0 1.0](https://www.wwpdb.org/about/usage-policies). Please cite the authors of the structures you use; the references are in the table. Berman HM, et al. The Protein Data Bank. Nucleic Acids Res 2000;28:235-242. [doi:10.1093/nar/28.1.235](https://doi.org/10.1093/nar/28.1.235)
- **InterPro**: [CC0 1.0](https://interpro-documentation.readthedocs.io/en/latest/license.html). Blum M, et al. Nucleic Acids Res 2025;53(D1):D444-D456. [doi:10.1093/nar/gkae1082](https://doi.org/10.1093/nar/gkae1082)
- **UniProt**, for the reference sequence numbering: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Tools that were helpful

- https://www.ebi.ac.uk/training/events/how-fetch-data-protein-data-bank-using-pdbe-api/ as a quick course on the PDBe API (this project uses the RCSB PDB APIs)
- https://search.rcsb.org/ for the documentation of the Search API
- https://data.rcsb.org/graphiql/index.html for testing queries
- https://realfavicongenerator.net/ for generating favicon
