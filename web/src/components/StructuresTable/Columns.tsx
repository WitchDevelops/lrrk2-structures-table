import { createColumnHelper } from "@tanstack/react-table"

import table from "../../../../data/structures.json"
import type { DataTableFeatures } from "./DataTableFeatures"

export type Structure = (typeof table.rows)[number]

const columnHelper = createColumnHelper<DataTableFeatures, Structure>()

const METHOD_LABELS: Record<string, string> = {
    "X-RAY DIFFRACTION": "X-ray",
    "ELECTRON MICROSCOPY": "EM",
}

const DOMAIN_ORDER = ["ARM", "ANK", "LRR", "ROC", "COR-A", "COR-B", "KIN", "WD40"]

export const DOMAIN_COLORS: Record<string, string> = {
    ARM: "bg-[#212745]",
    ANK: "bg-[#4e67c8]",
    LRR: "bg-[#007dbc]",
    ROC: "bg-[#478500]",
    "COR-A": "bg-[#00875f]",
    "COR-B": "bg-[#00875f]",
    KIN: "bg-[#c75300]",
    WD40: "bg-[#dc2a1c]",
}

function domainSortKey(domains: string[]) {
    // no visible domains gives "", which becomes undefined so it can be sorted last
    return domains.map((domain) => DOMAIN_ORDER.indexOf(domain)).join("") || undefined
}

const resolutionFormat = new Intl.NumberFormat("en", { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export const columns = columnHelper.columns([
    columnHelper.accessor("pdb_id", {
        header: "PDB ID", cell: ({ getValue }) => (
            <a href={`https://www.rcsb.org/structure/${getValue()}`} target="_blank" className="hover:underline underline-offset-2">
                {getValue()}
            </a>
        ),
    }),
    columnHelper.accessor("entity_id", { header: "Entity ID" }),
    columnHelper.accessor("chain_used", { header: "Chain used" }),
    columnHelper.accessor((row) => domainSortKey(row.domains), {
        id: "domains",
        header: "Visible domains",
        cell: ({ row }) => (
            <div className="flex gap-1">
                {row.original.domains.map((domain) => (
                    <span key={domain} className={`rounded px-1.5 py-0.5 text-xs font-medium text-white ${DOMAIN_COLORS[domain]}`}>
                        {domain}
                    </span>
                ))}
            </div>
        ),
        enableSorting: true,
        sortFn: "basic",
        sortUndefined: "last",
        filterFn: (row, _columnId, selected: string[]) => selected.every((domain) => row.original.domains.includes(domain)),
    }),
    columnHelper.accessor("construct_range", { header: "Construct" }),
    columnHelper.accessor("method", { header: "Method", cell: ({ getValue }) => METHOD_LABELS[getValue()] ?? getValue() }),
    columnHelper.accessor((row) => row.resolution ?? undefined, {
        id: "resolution",
        header: "Resolution (Å)",
        enableSorting: true,
        sortFn: "basic",
        sortUndefined: "last",
        cell: ({ getValue }) => {
            const resolution = getValue()
            return resolution === undefined ? "" : resolutionFormat.format(resolution)
        },
    }),
    columnHelper.accessor("release_year", {
        header: "Year",
        enableSorting: true,
        sortFn: "basic",
        sortDescFirst: true,
    }),
    columnHelper.accessor("ligands", { header: "Ligands", cell: ({ getValue }) => getValue().join(", ") }),
    columnHelper.accessor("partners", { header: "Partners", cell: ({ getValue }) => getValue().join(", ") }),
    columnHelper.accessor("mutations", {
        header: "Mutations",
        cell: ({ getValue }) => <div className="max-w-48 whitespace-normal">{getValue()}</div>,
    }),
    columnHelper.accessor("first_author", { header: "First author" }),
    columnHelper.accessor("citation", {
        header: "Reference",
        cell: ({ getValue }) => {
            const citation = getValue()
            return `${citation.rcsb_authors[0]} et al. ${citation.rcsb_journal_abbrev} (${citation.year ?? "unpublished"})`
        },
    }),
])