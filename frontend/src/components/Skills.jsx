import { skills } from "../data/skills"

// Chips wrap onto new lines, so long labels can never push the page wider than the screen.
export default function Skills() {
    return (
        <section id="skills">
            <h2 className="mb-6 text-3xl">Skills</h2>
            <div className="flex flex-col gap-7">
                {skills.map(({ group, items }) => (
                    <div key={group}>
                        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/60">{group}</h3>
                        <ul className="flex flex-wrap gap-2">
                            {items.map((item) => (
                                <li key={item} className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm sm:text-base">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    )
}
