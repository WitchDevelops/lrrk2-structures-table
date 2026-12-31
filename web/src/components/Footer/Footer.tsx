import { FaGithub, FaLinkedin, FaOrcid } from "react-icons/fa6"

const LINK = "inline-flex items-center gap-1.5 hover:underline underline-offset-2 hover:text-foreground"

export function Footer() {
    return (
        <footer className="flex flex-wrap gap-x-4 border-t pt-4 text-muted-foreground printing:hidden">
            <p>Built in 2026 by Dominika Wojewska. MIT license.</p>
            <a href="https://github.com/WitchDevelops" className={LINK}>
                <FaGithub aria-hidden="true" />
                GitHub
            </a>
            <a href="https://orcid.org/0000-0003-4145-5194" className={LINK}>
                <FaOrcid aria-hidden="true" />
                ORCID
            </a>
            <a href="https://www.linkedin.com/in/dominika-wojewska/" className={LINK}>
                <FaLinkedin aria-hidden="true" />
                LinkedIn
            </a>
        </footer>
    )
}