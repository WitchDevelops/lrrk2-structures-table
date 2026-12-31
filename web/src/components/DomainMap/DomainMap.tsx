import config from "../../../../config/domains.json"
import { DOMAIN_COLORS } from "../StructuresTable/Columns"

const PROTEIN_LENGTH = 2527

// residue number -> position on the map, in % of the protein length
function toPercent(residues: number) {
    return `${(residues / PROTEIN_LENGTH) * 100}%`
}

type DomainMapProps = {
    selected: string[]
    onChange: (domains: string[]) => void
}

export function DomainMap({ selected, onChange }: DomainMapProps) {
    function toggle(name: string) {
        onChange(selected.includes(name) ? selected.filter((domain) => domain !== name) : [...selected, name])
    }

    return (
        <figure className="overflow-x-auto flex flex-col gap-3">
            <div className="flex min-w-225 items-start gap-2 p-1 text-sm font-semibold">
                <span className="leading-10">1</span>
                <div className="relative h-16 flex-1">
                    <div className="absolute top-3.5 h-3 w-full bg-neutral-500" />
                    {config.domains.map(({ name, start, end }) => {
                        const isSelected = selected.includes(name)
                        const isGrey = selected.length > 0 && !isSelected
                        return (
                            <div
                                key={name}
                                className="absolute"
                                style={{ left: toPercent(start - 1), width: toPercent(end - start + 1) }}
                            >
                                <button
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => toggle(name)}
                                    className={`h-10 w-full cursor-pointer rounded-sm px-0 whitespace-nowrap border border-black/40 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${isGrey ? "bg-neutral-300 text-neutral-700" : `text-white ${DOMAIN_COLORS[name]}`}`}
                                >
                                    {name}
                                </button>
                                <div className="mt-1 flex justify-center text-[0.625rem] font-normal whitespace-nowrap">
                                    {start}-{end}
                                </div>
                            </div>
                        )
                    })}
                </div>
                <span className="leading-10">{PROTEIN_LENGTH}</span>
            </div>
            <figcaption className="text-muted-foreground">
                <strong className="text-foreground">Figure 1.</strong> Map of LRRK2 domain boundaries, based on {config.source}.
            </figcaption>
        </figure >
    )
}
