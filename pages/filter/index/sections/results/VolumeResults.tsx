// external libraries
import { useState, useEffect, useRef } from "react";
import { ChevronDownIcon, ChevronUpIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";
// redux
import { useLazyGetVolumeChaptersQuery } from "../../../../../store/api/filterApi";
// types
import type { VolumeData } from "../../../../@edition/types";
// components
import ErrorComponent from "../../../../../components/Error";

interface VolumeResultProps {
    volumeData: Partial<VolumeData>[]
    bunkoban: string
}

const VolumeResults = ({ volumeData, bunkoban }: VolumeResultProps) => {
    const [selectedVolume, setSelectedVolume] = useState<number>(0)
    const volumeResultRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (volumeData) {
            volumeResultRef.current?.scrollIntoView({ behavior: "smooth" })
        }
    }, [volumeData])


    const [triggerGetChapters, { isError, isLoading, isFetching, isSuccess, currentData }] = useLazyGetVolumeChaptersQuery()

    const handleSelectVolume = (volumeCounter: number) => {
        if (volumeCounter !== selectedVolume) setSelectedVolume(volumeCounter)
        if (volumeCounter === selectedVolume) setSelectedVolume(0)

    }

    useEffect(() => {
        if (selectedVolume > 0) {
            triggerGetChapters(selectedVolume)
        }
    }, [selectedVolume])

    return (
        <div ref={volumeResultRef}>
            {volumeData.map(vol => {
                return (
                    <ul className="text-white " key={`volume-result-list-${vol.counter}`}>
                        <li tabIndex={0} className="collapse">
                            <div
                                onClick={() => handleSelectVolume(vol.counter ?? 0)}
                                className="py-5 cursor-pointer collapse-title flex justify-between border-dotted border-link border-b">
                                <div className={selectedVolume === vol.counter ? "text-link font-bold" : ""}>
                                    <span className="mr-2">
                                        {vol.number}.
                                    </span>
                                    <span>
                                        {vol.title}
                                    </span>
                                </div>
                                {selectedVolume !== vol.counter &&
                                    <ChevronDownIcon className="size-5" />
                                }
                                {(selectedVolume === vol.counter && !isLoading) &&
                                    <ChevronUpIcon className="size-5" />
                                }
                                {((isLoading || isFetching) && selectedVolume === vol.counter) &&
                                    <span className="loading loading-spinner loading-xs"></span>
                                }

                            </div>
                            <div className={`
                                        ${isSuccess && !isLoading ? "collapse-content" : "hidden"}
                                        `}>
                                {isError &&
                                    <div className="flex justify-center text-link">
                                        <div>
                                            <ExclamationCircleIcon className="size-10 " />
                                            <div className="flex justify-center">error</div>
                                        </div>
                                    </div>
                                }
                                <ul className="mt-4">
                                    {currentData?.chapters.map((chapter) => {
                                        return (
                                            <li key={`volume-chapter-list-${chapter.number}`} className="my-2">
                                                <a href={`${bunkoban}/chapter/${chapter.number}`} className={isFetching || isLoading ? "pointer-events-none" : ""}>
                                                    <span className={`mr-2 ${isFetching || isLoading ? "opacity-50" : "hover:link hover:text-link"}`}>
                                                        {chapter.number}.
                                                    </span>
                                                    <span className={` 
                                                        ${isFetching || isLoading ? "opacity-50" : "hover:link hover:text-link"}`}>
                                                        {chapter.title}

                                                    </span>
                                                </a>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>
                        </li>
                    </ul>
                )
            })}
        </div>
    )


}

export default VolumeResults;