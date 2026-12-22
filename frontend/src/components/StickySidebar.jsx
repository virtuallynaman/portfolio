import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa"
import { MdEmail } from "react-icons/md"
import { profile } from "../data/profile"

const socials = [
    { label: "GitHub", href: profile.github, icon: FaGithub, external: true },
    { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedin, external: true },
    { label: "Email", href: `mailto:${profile.email}`, icon: MdEmail, external: false },
]

// Below `lg` this is a compact strip (résumé + links) under the hero; the name
// block is hidden there because the hero already introduces you.
// From `lg` up it becomes the sticky left column.
function StickySidebar() {
    return (
        <aside className="py-12 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-72 lg:shrink-0 lg:flex-col lg:justify-center lg:gap-14 lg:self-start lg:py-0 xl:w-80">
            <div className="hidden lg:block">
                <p className="text-5xl font-semibold">{profile.name}</p>
                <p className="my-3 text-xl font-semibold">{profile.role}</p>
                <p className="max-w-72">{profile.tagline}</p>
            </div>

            <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-link group px-6 py-4 text-base lg:p-5 lg:text-xl"
            >
                View my Résumé
                <FaArrowRight aria-hidden="true" className="h-5 transition-transform duration-200 ease-in-out group-hover:translate-x-1.5" />
            </a>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 lg:mt-0 lg:flex-col lg:gap-5">
                {socials.map(({ label, href, icon, external }) => {
                    const Icon = icon
                    return (
                        <li key={label}>
                            <a
                                className="link flex items-center gap-1.5 uppercase"
                                href={href}
                                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                            >
                                <Icon aria-hidden="true" className="react-icon" />
                                {label}
                            </a>
                        </li>
                    )
                })}
            </ul>
        </aside>
    )
}

export default StickySidebar
