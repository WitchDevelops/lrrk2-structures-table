import {
    columnVisibilityFeature,
    createSortedRowModel,
    rowSortingFeature,
    sortFn_basic,
    tableFeatures,
} from "@tanstack/react-table"

export const features = tableFeatures({
    columnVisibilityFeature,
    rowSortingFeature,
    sortedRowModel: createSortedRowModel(),
    sortFns: { basic: sortFn_basic },
})

export type DataTableFeatures = typeof features