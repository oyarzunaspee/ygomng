// external libraries
import { usePageContext } from "vike-react/usePageContext";
import {
    BookOpenIcon,
    HomeIcon,
    MagnifyingGlassCircleIcon
} from "@heroicons/react/24/outline";
// internal hooks
import { useScrollVisibility } from "../../hooks/scrollFade";
// types
import type { customPageContext } from "../../pages/+onCreatePageContext";

const RegularNav = () => {
    const { urlParsed, fullView, bunkoban } = usePageContext() as customPageContext


    const tabs = [
        {
            name: "Books",
            Icon: BookOpenIcon,
            link: "/books",
            disabled: true
        },
        {
            name: "Manga",
            Icon: HomeIcon,
            link: `/${bunkoban ? "bunkoban" : "original"}`,
            disabled: false
        },
        {
            name: "Filter",
            Icon: MagnifyingGlassCircleIcon,
            link: "/filter",
            disabled: true
        }
    ]
    const scroll = useScrollVisibility()
    return (
        <nav className="flex fixed bottom-0 md:bottom-5 w-full justify-center">
            <div className={`md:basis-1/2 lg:basis-1/3 w-full 
        ${fullView && (scroll ? "opacity-100" : "opacity-0")}
        transition-opacity ease-in-out duration-500`}>
                <div className="flex justify-center z-10 md:border md:border-dashed md:border-link bg-yamier text-neutral-content py-5 md:rounded-lg">
                    {tabs.map((tab) => {
                        return (
                            <a
                                key={tab.name}
                                href={tab.link}
                                className={`basis-1/3 z-10
                                ${urlParsed.pathnameOriginal.startsWith(tab.link) ? "text-link" : ""}
                                `}>
                                <div className="flex justify-around z-10">

                                    <button className={`cursor-pointer ${urlParsed.pathnameOriginal.startsWith(tab.link) ? "" : "opacity-75 hover:opacity-100"}`}>
                                        <div className="flex justify-center">
                                            <tab.Icon className="size-[1.2em] mb-1" />
                                        </div>
                                        <div className="flex justify-center">
                                            <span className="text-sm">
                                                {tab.name}
                                            </span>

                                        </div>
                                    </button>
                                </div>
                            </a>
                        )
                    })}
                </div>
            </div>
        </nav>

    )
}

export default RegularNav;