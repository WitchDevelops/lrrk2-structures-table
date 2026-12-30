import { useTable } from "@tanstack/react-table"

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

type DataTableProps = {
    data: Structure[]
}

const SORT_ICONS = { asc: "↑", desc: "↓" }

export function DataTable({ data }: DataTableProps) {

    const table = useTable({
        features,
        data,
        columns,
        getRowId: (row) => row.entity_id,
        defaultColumn: { enableSorting: false },
    })

    return (
        <>  <div className="max-w-m">
            <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="outline" />}>
                    Columns
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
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
                <TableHeader>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header) => {
                                const sorted = header.column.getIsSorted() // false, "asc" or "desc"
                                return (
                                    <TableHead
                                        key={header.id}
                                        scope="col"
                                        aria-sort={sorted ? (sorted === "asc" ? "ascending" : "descending") : undefined}
                                    >
                                        {header.column.getCanSort() ? (
                                            <Button variant="ghost" onClick={header.column.getToggleSortingHandler()}>
                                                <table.FlexRender header={header} />
                                                <span aria-hidden="true">{sorted ? SORT_ICONS[sorted] : "↕"}</span>
                                            </Button>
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
                            <TableRow key={row.id}>
                                {row.getVisibleCells().map((cell) => (
                                    <TableCell key={cell.id}>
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