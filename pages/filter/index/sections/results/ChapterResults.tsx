// external libraries
import {
    useRef,
    useEffect,
    useState
} from "react";
// internal hooks
import { getLoading, subscribe } from "../../../../../hooks/loadingState";
// redux
import { useAppSelector } from "../../../../../store/hooks";
// types
import type { ChapterData } from "../../../../@edition/types";

interface ChapterResultProps {
    chapterData: ChapterData[]
    bunkoban: string
}

const ChapterResults = ({ chapterData, bunkoban }: ChapterResultProps) => {
    const chapterResultRef = useRef<HTMLUListElement>(null)
    const [loading, setLoadingState] = useState(getLoading())
    const [clickedChapter, setClickedChapter] = useState(0)

    useEffect(() => {
        if (chapterData) {
            chapterResultRef.current?.scrollIntoView({ behavior: "smooth" })
        }
    }, [chapterData])

    useEffect(() => {
        return subscribe(setLoadingState)
    }, [])

    useEffect(() => {
        if (!loading) {
            setClickedChapter(0)
        }
    }, [loading])

    return (
        <>
            <ul className="text-white" ref={chapterResultRef}>
                {chapterData.map(chapter => {
                    return (
                        <li key={`chapter-result-list-${chapter.number}`}>
                            <a
                                href={`${bunkoban}/chapter/${chapter.number}`}
                                className="p-5 flex justify-between border-dotted border-link border-b hover:text-link hover:underline">
                                <div >
                                    <span className="mr-2">
                                        {chapter.number}.
                                    </span>
                                    <span>
                                        {chapter.title}
                                    </span>
                                </div>
                                {loading && clickedChapter == chapter.number &&
                                    <span className="loading loading-spinner loading-xs"></span>
                                }
                            </a>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}

export default ChapterResults;