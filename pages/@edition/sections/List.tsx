// external librarise
import { usePageContext } from "vike-react/usePageContext";
import { navigate } from "vike/client/router";
// types
import type { VolumeDataType } from "#root/types/manga";
import type { customPageContext } from "../../+onCreatePageContext";

interface ListProps {
    loading: boolean
    clickedChapter: number
    setClickedChapter: React.Dispatch<React.SetStateAction<number>>
}


const List = ({ volumes, loading, clickedChapter, setClickedChapter}: { volumes: VolumeDataType[]} & ListProps ) => {

    return (
        <>
            <ul className="list-none px-2 py-10 border-yami">
                {volumes.map((vol) => {
                    return (
                        <ListItem
                            key={`volume-list-${vol.counter}`}
                            volume={vol}
                            loading={loading}
                            clickedChapter={clickedChapter}
                            setClickedChapter={setClickedChapter}
                        />
                    )
                })}
            </ul>
        </>
    )
}

const ListItem = ({ volume, loading, clickedChapter, setClickedChapter }: {volume: VolumeDataType} & ListProps) => {
    const { urlParsed, bunkoban } = usePageContext() as customPageContext

    return (
        <div tabIndex={0} className="collapse collapse-arrow text-white cursor-pointer">
            <div className="collapse-title font-semibold">
                Volume {volume.counter}
                <span className="opacity-75">
                    {!bunkoban && `: ${volume.title}`}
                </span>
            </div>
            <div className="collapse-content text-sm">
                <ul>
                    {volume.chapters?.map((chap) => {
                        const chapterUrl = `${urlParsed.pathnameOriginal}/chapter/${chap.number}`
                        return (
                            <li
                                onClick={() => {
                                    setClickedChapter(chap.number)
                                    navigate(chapterUrl)
                                }}
                                key={`chapter-list-${chap.number}`}
                                className="cursor-pointer py-3 px-10 flex justify-between text-[15px] hover:link hover:text-link not-last:border-b border-dotted border-link">
                                <span className="hover:text-link">
                                    {chap.number}.
                                    {` ${bunkoban ? chap.jpn : chap.title}`}
                                </span>
                                {loading && clickedChapter === chap.number &&
                                    <span className="loading loading-spinner loading-xs"></span>
                                }
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>
    )
}

export default List;