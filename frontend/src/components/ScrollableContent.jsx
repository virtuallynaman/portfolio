import ProjectCard from "./ProjectCard"
import Skills from "./Skills"
import { projects } from "../data/projects"

function ScrollableContent() {
    return (
        <main id="main" className="flex min-w-0 flex-1 flex-col gap-16 pb-24 lg:gap-20">
            <section id="about">
                <h2 className="mb-4 text-3xl">About</h2>
                <div className="flex flex-col gap-4 text-base leading-normal sm:text-lg lg:text-xl">
                    <p>
                        I'm a full-stack web developer with a strong focus on building modern, and user-focused applications. I specialize in the PERN stack (PostgreSQL, Express.js, React, Node.js), and I'm constantly learning new tools and technologies to improve my craft. I enjoy solving real-world problems through clean code and a thoughtful design.
                    </p>
                    <p>
                        Outside of coding, I like listening to music, reading non-fiction books, and staying curious about how things work. I'm currently looking for opportunities where I can grow, contribute to impactful projects, and work with a passionate team.
                    </p>
                </div>
            </section>

            <Skills />

            <section id="projects">
                <h2 className="mb-8 text-3xl">Projects</h2>
                <div className="flex flex-col gap-20">
                    {projects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
            </section>
        </main>
    )
}

export default ScrollableContent
