const MARGIN_MM = 10
const PX_PER_MM = 96 / 25.4
const PORTRAIT_WIDTH = (210 - 2 * MARGIN_MM) * PX_PER_MM
const LANDSCAPE_WIDTH = (297 - 2 * MARGIN_MM) * PX_PER_MM

export function setupPrintLayout() {
    const root = document.documentElement
    const pageStyle = document.createElement("style")
    document.head.append(pageStyle)
    let wasDark = false

    window.addEventListener("beforeprint", () => {
        const page = document.getElementById("root")
        const table = document.querySelector<HTMLElement>("[data-slot=table]")
        if (!page || !table) return

        // always print in light colours
        wasDark = root.classList.contains("dark")
        root.classList.remove("dark")

        // switch on the print styles, then measure the table on a portrait page
        root.classList.add("printing")
        page.style.width = `${PORTRAIT_WIDTH}px`
        const fitsPortrait = table.offsetWidth <= Math.ceil(PORTRAIT_WIDTH)

        if (!fitsPortrait) {
            page.style.width = `${LANDSCAPE_WIDTH}px`
            // still too wide: shrink the table to the page
            table.style.zoom = String(Math.min(1, LANDSCAPE_WIDTH / table.offsetWidth))
        }
        page.style.width = ""

        const orientation = fitsPortrait ? "portrait" : "landscape"
        pageStyle.textContent = `@page { size: A4 ${orientation}; margin: ${MARGIN_MM}mm; }`
    })

    window.addEventListener("afterprint", () => {
        root.classList.remove("printing")
        root.classList.toggle("dark", wasDark)
        document.querySelector<HTMLElement>("[data-slot=table]")?.style.removeProperty("zoom")
    })
}
