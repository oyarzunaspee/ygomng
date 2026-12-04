// external libraries
import { usePageContext } from "vike-react/usePageContext";
import {
    BookOpenIcon,
    HomeIcon,
    MagnifyingGlassCircleIcon
} from "@heroicons/react/24/outline";
import { navigate } from "vike/client/router";
import { useState, useEffect } from "react";
// internal hooks
import { useScrollVisibility } from "../../hooks/scrollFade";
import { getLoading, subscribe } from "../../hooks/loadingState";
// types
import type { customPageContext } from "../../pages/+onCreatePageContext";

const RegularNav = () => {
    const { urlParsed, fullView, bunkoban } = usePageContext() as customPageContext
    const [loading, setLoadingState] = useState(getLoading())
    const [clickedTab, setClickedTab] = useState<string>()

    useEffect(() => {
        return subscribe(setLoadingState)
    }, [])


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

    const handleTabClick = (tabName: string) => {
        setClickedTab(tabName)
    }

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
                                onClick={() => handleTabClick(tab.name)}
                                className={`basis-1/3 z-10
                                ${urlParsed.pathnameOriginal.startsWith(tab.link) ? "text-link" : ""}
                                `}>
                                <div className="flex justify-around z-10">

                                    <button className={`cursor-pointer ${urlParsed.pathnameOriginal.startsWith(tab.link) ? "" : "opacity-75 hover:opacity-100"}`}>
                                        <div className="flex justify-center">
                                            {loading && clickedTab === tab.name ?
                                                <span className="loading loading-spinner loading-sm mb-1"></span>
                                                :
                                                <tab.Icon className="size-[1.2em] mb-1" />
                                            }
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