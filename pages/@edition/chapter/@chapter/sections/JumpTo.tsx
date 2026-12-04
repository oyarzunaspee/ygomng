// external libraries
import {
    useState,
    useEffect,
    useRef
} from "react";
import { navigate } from "vike/client/router";
import { usePageContext } from "vike-react/usePageContext";
// redux
import { useAppSelector, useAppDispatch } from "../../../../../store/hooks";
import { toggleJumpTo } from "../../../../../store/slices/jumpToChapter";
// internal hooks
import { useOutsideClick } from "../../../../../hooks/outsideClick";
import { useMediaQuery } from "../../../../../hooks/mediaQuery";
// types
import type { customPageContext } from "../../../../+onCreatePageContext";
import type { VolumeData, VolumeResponse } from "../../../types";


const JumpTo = () => {
    // vike
    const { data } = usePageContext() as customPageContext
    const { volumes } = data as VolumeResponse

    // hooks
    const isLG = useMediaQuery();

    // redux
    const isOpen = useAppSelector((state) => state.jumpToChapter.value)


    return (
        <div className="z-90">
            {isLG ?
                <Desktop isOpen={isOpen} volumes={volumes} />
                :
                <Mobile isOpen={isOpen} volumes={volumes} />
            }
        </div>
    )

}


const Mobile = ({ isOpen, volumes }: { isOpen: boolean, volumes?: VolumeData[] }) => {
    // vike
    const { bunkoban, currentChapter } = usePageContext() as customPageContext

    // states
    const [selectedChapter, setSelectedChapter] = useState(currentChapter);

    const handleSelectChapter = (chapterNumber: string | number) => {
        setSelectedChapter(Number(chapterNumber))
    }

    const handleGoToChapter = () => {
        const url = `/${bunkoban ? "bunkoban" : "original"}/chapter/${selectedChapter}`
        navigate(url)
    }

    return (
        <div className={`transition-height duration-600 ease-in-out overflow-hidden text-white
                    ${isOpen ? "max-h-90" : "max-h-0"}
                    w-full join fixed inset z-90`}>
            <select
                onChange={(e) => handleSelectChapter(e.target.value)}
                className={`select join-item bg-yami w-full rounded-none
                        ${isOpen ? "max-h-90" : "max-h-0"}
                        `}>
                {volumes?.map((vol) => {
                    return (
                        <optgroup key={vol.counter} label={`Volume ${vol.counter}`}>
                            {vol.chapters.map((chap) => {
                                return (
                                    <option
                                        key={`mobile-jump-to-${chap.number}`}
                                        selected={currentChapter === chap.number ? true : false} value={chap.number}>
                                        {chap.number}. {chap.title}
                                    </option>
                                )
                            })}
                        </optgroup>
                    )
                })}
            </select>
            <button
                className={`join-item btn bg-link text-yami rounded-none
                        ${isOpen ? "max-h-90" : "max-h-0"}
                        `}
                onClick={handleGoToChapter}
            >
                GO
            </button>
        </div>
    )
}

const Desktop = ({ isOpen, volumes }: { isOpen: boolean, volumes?: VolumeData[] }) => {
    // vike
    const { bunkoban, currentChapter } = usePageContext() as customPageContext

    // hooks
    const ref = useRef<HTMLDivElement>(null);

    // redux
    const dispatch = useAppDispatch()

    useEffect(() => {
        if (ref.current) {
            ref.current.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }, [])

    const clickRef = useOutsideClick(() => {
        dispatch(toggleJumpTo(false))
    })
    return (
        <div className={`fixed left-0 top-0 text-white
                transition-width duration-600 ease-in-out
                ${isOpen ? "max-w-500" : "max-w-0 overflow-hidden"}
                `}>
            <div ref={clickRef} className="bg-yami h-screen p-5 overflow-scroll">
                <ul className="">
                    {volumes?.map((vol) => {
                        return (
                            <li
                                key={`vol-${vol.counter}`}>
                                <span className="opacity-75">
                                    Volume {vol.counter}
                                </span>
                                <ul>
                                    {vol.chapters.map((chap) => {
                                        const url = `${bunkoban ? "bunkoban" : "original"}/chapter/${chap.number}`
                                        return (
                                            <li key={`desktop-jump-to-${chap.number}`} >
                                                {currentChapter === chap.number ?

                                                    <div ref={ref} className="p-2 bg-link text-yami w-full rounded font-bold cursor-default">
                                                        {chap.number}. {chap.title}
                                                    </div>
                                                    :
                                                    <a href={url}>
                                                        <div className="p-2 opacity-50 hover:opacity-100 hover:bg-yamier">
                                                            {chap.number}. {chap.title}
                                                        </div>
                                                    </a>
                                                }
                                            </li>
                                        )
                                    })}
                                </ul>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>
    )
}

export default JumpTo;