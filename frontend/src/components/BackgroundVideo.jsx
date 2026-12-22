import { useEffect, useState } from "react"

// Starfield backdrop. The still image always renders (and is the final
// look for people who prefer reduced motion or have Data Saver on);
// the video only loads when it's welcome.
export default function BackgroundVideo() {
    const [playVideo, setPlayVideo] = useState(false)

    useEffect(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
        const saveData = navigator.connection?.saveData === true
        const update = () => setPlayVideo(!reduceMotion.matches && !saveData)

        update()
        reduceMotion.addEventListener("change", update)
        return () => reduceMotion.removeEventListener("change", update)
    }, [])

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 -z-10 bg-cover bg-center"
            style={{ backgroundImage: "url(/fallback.jpg)" }}
        >
            {playVideo && (
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    poster="/fallback.jpg"
                    className="h-full w-full object-cover"
                >
                    <source src="/bg-video.mp4" type="video/mp4" />
                </video>
            )}
        </div>
    )
}
