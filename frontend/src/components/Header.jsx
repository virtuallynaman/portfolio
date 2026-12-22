import ContactButton from "./ContactButton"

function Header() {
    return (
        <header className="flex min-h-dvh items-center">
            <div className="page-container py-16">
                <p className="text-2xl sm:text-4xl">
                    Hello! <span className="emoji wave-hand" aria-hidden="true"></span>
                </p>
                <h1 className="my-12 max-w-[700px] text-[1.75rem] leading-normal sm:my-16 sm:text-4xl">
                    I'm <span className="font-semibold">Naman Jha</span>, a full-stack developer who loves building clean, efficient, and user-friendly web apps. <span className="emoji technologist" aria-hidden="true"></span>
                </h1>
                <ContactButton />
            </div>
        </header>
    )
}

export default Header
