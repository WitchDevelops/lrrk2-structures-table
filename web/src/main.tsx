import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { TooltipProvider } from "@/components/ui/tooltip"

import "./index.css"
import App from "./App.tsx"
import "./print.css"
import { setupPrintLayout } from "./utils/printLayout.ts"

// Needed to know whether the table fits in the portrait mode or landscape and switches between them automatically, to make the content fit
setupPrintLayout()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <TooltipProvider delay={500}>
        <App />
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>
)
