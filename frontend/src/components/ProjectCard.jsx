import { FaGithub } from "react-icons/fa"
import { ArrowUpRightIcon } from "@heroicons/react/24/outline"

export default function ProjectCard({ project }) {
    const { title, live, github, image, bullets } = project

    return (
        <article>
            <h3 className="text-2xl font-semibold">
                <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[var(--accent)] transition-colors duration-300 ease-in-out hover:text-[var(--text)]"
                >
                    {title}
                    <ArrowUpRightIcon
                        aria-hidden="true"
                        className="h-6 stroke-3 transition-transform duration-200 ease-in-out group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                </a>
            </h3>

            <img
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="my-6 h-auto w-full"
            />

            <ul className="flex flex-col gap-2 text-base leading-normal sm:text-lg lg:text-xl">
                {bullets.map((text) => (
                    <li key={text} className="relative pl-5 before:absolute before:left-0 before:content-['–']">
                        {text}
                    </li>
                ))}
            </ul>

            <a
                className="link mt-6 flex items-center gap-1.5 uppercase"
                href={github}
                target="_blank"
                rel="noopener noreferrer"
            >
                <FaGithub aria-hidden="true" className="react-icon" />
                GitHub
                <span className="sr-only">repository for {title}</span>
            </a>
        </article>
    )
}
