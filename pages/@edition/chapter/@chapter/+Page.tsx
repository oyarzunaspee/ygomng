// external libraries
import { usePageContext } from "vike-react/usePageContext";
import { useEffect } from "react";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
// redux
import { useAppDispatch } from "#root/store/hooks";
import { setLastChapter } from "#root/store/slices/maxNextChapter";
import { toggleJumpTo } from "#root/store/slices/jumpToChapter";
import { useGetChapterQuery } from "#root/store/api/mangaApi";
// internal hooks
import { useMediaQuery } from "#root/hooks/mediaQuery";
// types
import type { customPageContext } from "../../../+onCreatePageContext";
// components
import ScalePage from "./sections/ScalePage";
import NavMenu from "./sections/NavMenu";
import ProgressBar from "./sections/ProgressBar";
import PageList from "./sections/PageList";
import Splash from "#root/components/Splash";
import ErrorComponent from "#root/components/Error";
import donPNG from "#root/assets/don.png";

// import type { Data } from "./+data";


export default function Page() {
    // vike
    const { bunkoban, currentChapter } = usePageContext() as customPageContext


    // hooks
    const isLG = useMediaQuery();

    // redux
    const dispatch = useAppDispatch()
    const { currentData, isSuccess, isFetching, isError, refetch } = useGetChapterQuery({
        bunkoban: bunkoban,
        chap_num: currentChapter
    },
        {
            refetchOnMountOrArgChange: true
        }
    )

    // reset jumpto menu, previous chapter
    useEffect(() => {
        dispatch(toggleJumpTo(false))
    }, [])

    useEffect(() => {
        if (isSuccess && currentData) {
            dispatch(setLastChapter(currentData?.next_limit))
        }
    }, [currentData])

    const handleError = () => {
        refetch()
    }



    return (
        <>
            {isLG &&
                <ScalePage />
            }

            <NavMenu />

            <ProgressBar />

            {isError &&
                <ErrorComponent error="¡ error !" handleError={handleError} action={"retry"} />
            }




            {(currentData && currentData?.pages) ?
                <PageList
                    pages={currentData.pages ?? []}
                    isFetching={isFetching}
                />
                :
                <div className="h-screen w-full flex justify-center">
                    <div className="w-full self-center ">
                        <Splash classes="h-40 animate-pulse" />

                        <div className="text-center graded bg-clip-text text-transparent italic animate-pulse tracking-widest font-mono">
                            loading
                        </div>


                    </div>
                </div>
            }

        </>
    )
}