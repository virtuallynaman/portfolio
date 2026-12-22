import { useEffect, useRef, useState } from "react"
import { MdOutlineEmail, MdOutlineContentCopy, MdCheck } from "react-icons/md"
import { profile } from "../data/profile"

// Layout and the hover / keyboard-focus / touch behaviour live in index.css (.contact).
export default function ContactButton() {
    const [copied, setCopied] = useState(false)
    const timer = useRef(null)

    useEffect(() => () => clearTimeout(timer.current), [])

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email)
        } catch {
            // Clipboard API unavailable or blocked: let the visitor copy by hand.
            window.prompt("Copy my email address:", profile.email)
            return
        }
        setCopied(true)
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setCopied(false), 1500)
    }

    return (
        <div className="contact" data-copied={copied}>
            <span className="contact-label" aria-hidden="true">Get in touch</span>
            <div className="contact-actions">
                <a className="contact-action" href={`mailto:${profile.email}`} aria-label="Email Naman">
                    <MdOutlineEmail aria-hidden="true" className="h-6 w-6" />
                    Email
                </a>
                <button type="button" className="contact-action" onClick={copyEmail} aria-label="Copy email address">
                    {copied
                        ? <MdCheck aria-hidden="true" className="h-6 w-6" />
                        : <MdOutlineContentCopy aria-hidden="true" className="h-5 w-5" />}
                    {copied ? "Copied" : "Copy"}
                </button>
            </div>
            <span className="sr-only" role="status">{copied ? "Email address copied" : ""}</span>
        </div>
    )
}
