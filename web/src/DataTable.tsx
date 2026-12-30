import { useTable } from "@tanstack/react-table"

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { columns, type Structure } from "./Columns"
import { features } from "./DataTableFeatures"
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "./components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { DomainMap } from "./DomainMap"

type DataTableProps = {
    data: Structure[]
}

const SORT_ICONS = { asc: ArrowUp, desc: ArrowDown }
const LEFT_ALIGNED = ["domains", "citation"]

function columnClasses(columnId: string) {
    if (columnId === "pdb_id") return "sticky left-0 z-10 bg-inherit text-center"
    if (columnId === "pdb_id") return "sticky left-0 z-10 bg-inherit text-center shadow-[inset_-1px_0_0_var(--border)]"
    return LEFT_ALIGNED.includes(columnId) ? "text-left" : "text-center"
}

export function DataTable({ data }: DataTableProps) {

    const table = useTable({
        features,
        data,
        columns,
        getRowId: (row) => row.entity_id,
        defaultColumn: { enableSorting: false },
    })

    const domainsColumn = table.getColumn("domains")

    return (
        <>
            <DomainMap
                selected={(domainsColumn?.getFilterValue() as string[] | undefined) ?? []}
                onChange={(domains) => domainsColumn?.setFilterValue(domains)}
            />

            <div className="min-w-max ml-auto">
                <DropdownMenu>
                    <DropdownMenuTrigger render={<Button variant="outline" />}>
                        Columns
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-max">
                        {table
                            .getAllColumns()
                            .filter((column) => column.getCanHide())
                            .map((column) => (
                                <DropdownMenuCheckboxItem
                                    key={column.id}
                                    checked={column.getIsVisible()}
                                    onCheckedChange={(value) => column.toggleVisibility(value)}
                                >
                                    {String(column.columnDef.header)}
                                </DropdownMenuCheckboxItem>
                            ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <Table>
                <TableHeader className="bg-muted">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id} className="bg-muted hover:bg-muted">
                            {headerGroup.headers.map((header) => {
                                const sorted = header.column.getIsSorted() // false, "asc" or "desc"
                                const SortIcon = sorted ? SORT_ICONS[sorted] : ArrowUpDown

                                return (
                                    <TableHead
                                        key={header.id}
                                        scope="col"
                                        className={columnClasses(header.column.id)}
                                        aria-sort={sorted ? (sorted === "asc" ? "ascending" : "descending") : undefined}
                                    >
                                        {header.column.getCanSort() ? (
                                            <Tooltip>
                                                <TooltipTrigger
                                                    render={<Button variant="ghost" onClick={header.column.getToggleSortingHandler()} className={header.column.id === "domains" ? "-ml-2.5" : undefined} />}
                                                >
                                                    <table.FlexRender header={header} />
                                                    <SortIcon aria-hidden="true" />
                                                </TooltipTrigger>
                                                <TooltipContent>Shift+click to sort by several columns</TooltipContent>
                                            </Tooltip>
                                        ) : (
                                            <table.FlexRender header={header} />
                                        )}
                                    </TableHead>
                                )
                            })}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {table.getRowModel().rows?.length ? (
                        table.getRowModel().rows.map((row) => (
                            <TableRow key={row.id} className="bg-background hover:bg-muted">
                                {row.getVisibleCells().map((cell) => (
                                    <TableCell key={cell.id} className={columnClasses(cell.column.id)}>
                                        <table.FlexRender cell={cell} />
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={columns.length} className="h-24 text-center">
                                No results.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table></>
    )
}