import { OrbitingCircles } from "@/components/ui/orbiting-circles"
import { ReactIcon, JsIcon, Html5Icon, CssIcon, CssWordmarkIcon } from "@/components/icons/TechIcons";

export function OrbitingCirclesComponent() {
    return (
        <div className="relative flex h-125 w-full flex-col items-center justify-center overflow-hidden">
            <OrbitingCircles iconSize={60} className="hidden xl:block">
                <JsIcon className="text-black" size={'3em'} />
                <ReactIcon className="text-black" size={'3em'} />
                <Html5Icon className="text-black" size={'3em'} />
                <CssWordmarkIcon className="text-black" size={'4em'} />
            </OrbitingCircles>

            <OrbitingCircles iconSize={40} radius={100} reverse speed={2}>
                <JsIcon className="text-yellow-400" size={'3em'} />
                <ReactIcon className="text-cyan-400" size={'3em'} />
                <Html5Icon className="text-orange-500" size={'3em'} />
                <CssIcon className="text-blue-500" size={'3em'} />
            </OrbitingCircles>
        </div>
    )
}
