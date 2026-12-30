import { DataTable } from "./DataTable"
import data from "../../data/structures.json"

export function App() {
  return (
    <div className="flex min-h-svh p-6">
      <div className="flex min-w-0 flex-col gap-4 text-sm leading-loose">
        <DataTable data={data.rows} retrieved={data.retrieved} />
      </div>
    </div>
  )
}

export default App
