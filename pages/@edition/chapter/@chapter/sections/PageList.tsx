// external libraries
import { useRef, useState, useEffect } from "react";
import { usePageContext } from "vike-react/usePageContext";
// internal hooks
import { useMediaQuery } from "../../../../../hooks/mediaQuery";
import { getLoading, subscribe } from "../../../../../hooks/loadingState";
// redux
import { useAppSelector, useAppDispatch } from "../../../../../store/hooks";
import { useLazyGetComparePagesQuery } from "../../../../../store/api/mangaApi";
import { updateFetching } from "../../../../../store/slices/pageMenu";
import { closeScreen } from "../../../../../store/slices/pageMenu";
import { closeCompare } from "../../../../../store/slices/pageMenu";
// components
import PageComparison from "./PageComparison";
// types
import type { PageData, ComparisonResponse } from "../types";
import type { customPageContext } from "../../../../+onCreatePageContext";


interface PageListProps {
    pages: PageData[]
    isFetching: boolean
}

const PageList = ({ pages, isFetching }: PageListProps) => {
    if (!pages) return null

    // vike
    const { bunkoban, currentChapter } = usePageContext() as customPageContext

    // hooks
    const isLG = useMediaQuery()

    // states
    const clickedDoublePage = useRef<HTMLDivElement | null>(null);
    const [loading, setLoadingState] = useState(getLoading())
    const [expandedDoublePages, setExpandedDoublePages] = useState(false)
    const [comparePagesList, setComparePagesList] = useState<ComparisonResponse | null>(null)

    // redux
    const dispatch = useAppDispatch()
    const screenAdjustPage = useAppSelector((state) => state.isScreenAdjusted.value)
    const comparePages = useAppSelector((state) => state.pageMenu.value.compare)
    const [trigger, result] = useLazyGetComparePagesQuery();

    useEffect(() => {
        dispatch(updateFetching(result.isFetching))
    }, [result.isFetching])


    // if comparePages menu selected, fetch api
    useEffect(() => {
        if (comparePages) {
            trigger({ bunkoban: bunkoban, chap_num: currentChapter })
        }
    }, [comparePages])

    // populate comparison list when api returns data
    useEffect(() => {
        dispatch(closeScreen())
        setComparePagesList(result.data ?? null)
        return subscribe(setLoadingState)
    }, [result.data])

    // close comparison and empty comparison list when url changes
    useEffect(() => {
        dispatch(closeCompare())
        setComparePagesList(null)
    }, [currentChapter])


    // read double pages inline or block
    const handleClickDoublePage = (e: React.MouseEvent<HTMLDivElement>, double: boolean) => {
        if (double) {
            clickedDoublePage.current = e.currentTarget;
            setExpandedDoublePages(!expandedDoublePages)
            clickedDoublePage.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }

    // for double pages
    let i = 1
    let j = 0
    return (
        <div className={`bg-white md:bg-yamier flex flex-wrap md:justify-center md:items-center 
                `}>
            {pages.map((page: PageData) => {

                if (!comparePages || !comparePagesList || (comparePages && comparePagesList && !page.content)) {
                    // for double pages, place second page before first page to accomodate japanese reading order
                    page.double ? i = -i : Math.abs(i)
                    const order = page.double ? page.number - i : page.number
                    const isLeftDoublePage = page.double && i == 1
                    const isRightDoublePage = page.double && i == -1
                    return (
                        <div
                            onClick={(e) => handleClickDoublePage(e, page.double)}
                            key={`page-list-${page.number}`}
                            style={{ order: order }}
                            className={`
                                ${page.double ? "cursor-pointer" : ""}
                                ${isFetching || loading ? "blur-sm" : ""}
                                ${!expandedDoublePages && page.double ? "basis-1/2" : "basis-full justify-center flex"}
                                ${!expandedDoublePages && isLeftDoublePage ? "justify-end flex" : ""}
                                ${!expandedDoublePages && isRightDoublePage ? "justify-start flex" : ""}
                                `}>
                            <img

                                className={`
                                    ${isLG && screenAdjustPage ? "h-screen" : ""}
                                    
                                    border-b-2 border-dotted border-link
                                `} src={page.link} />
                        </div>
                    )
                } else if (comparePages && page.content && (comparePagesList && comparePagesList.pages && page.content)) {
                    j++
                    return (
                        <>

                            <PageComparison key={`page-viewer-${page.number}`} page={page} comparePages={comparePagesList.pages} i={j} />

                        </>

                    )
                }
            })}
        </div>
    )
}

export default PageList;