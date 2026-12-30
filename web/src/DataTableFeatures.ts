import {
    columnVisibilityFeature,
    createSortedRowModel,
    rowSortingFeature,
    sortFn_basic,
    tableFeatures,
    columnFilteringFeature,
    createFilteredRowModel
} from "@tanstack/react-table"

export const features = tableFeatures({
    columnVisibilityFeature,
    rowSortingFeature,
    sortedRowModel: createSortedRowModel(),
    sortFns: { basic: sortFn_basic },
    columnFilteringFeature,
    filteredRowModel: createFilteredRowModel(),
})

export type DataTableFeatures = typeof features