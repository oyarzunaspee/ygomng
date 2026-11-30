// external libraries
import { useEffect } from "react";
import { usePageContext } from "vike-react/usePageContext";
// redux
import { useAppSelector, useAppDispatch } from "../../../../../store/hooks";
import { useGetFilterResultsQuery } from "../../../../../store/api/filterApi";
import { updateRequestedQueriesState } from "../../../../../store/slices/requestedQueriesPresent";
// types
import type { VolumeData, ChapterData } from "../../../../@edition/types";
import type { PageFilterData } from "../../../types";
// components
import VolumeResults from "./VolumeResults";
import ChapterResults from "./ChapterResults";
import PageResults from "./PageResults";
import ResultError from "./ResultError";
import ResultsLoading from "./ResultsLoading";


const FilteredResults = () => {
    const dispatch = useAppDispatch()
    const { urlParsed } = usePageContext()
    const requestedQueries = useAppSelector((state) => state.requestedQueriesPresent.value)

    const {
        data: response,
        isLoading,
        isError,
        isSuccess
    } = useGetFilterResultsQuery(urlParsed.searchOriginal ?? "", {
        // fetch if the button has been clicked (without changing tabs)
        // and there are other search parameters than tab and bunkoban
        skip: !requestedQueries,
    })

    useEffect(() => {
        if (Object.keys(urlParsed.search).length < 2) {
            dispatch(updateRequestedQueriesState(false))
        } else {
            dispatch(updateRequestedQueriesState(true))
        }
    }, [urlParsed.search])


    if (isError) {
        return (
            <div className="mb-30">
                <ResultError />
            </div>
        )
    }


    if (isLoading) {
        return (
            <ResultsLoading />
        )
    }


    if (!isSuccess || !response) return null

    const bunkoban = urlParsed.search.bunkoban === "false" ? "original" : "bunkoban"
    return (
        <div className="lg:p-5 lg:mb-30">
            <div className="w-full lg:p-10">
                {urlParsed.search.tab === "volumes" &&
                    <VolumeResults volumeData={response.results as VolumeData[]} bunkoban={bunkoban} />
                }
                {urlParsed.search.tab === "chapters" &&
                    <ChapterResults chapterData={response.results as ChapterData[]} bunkoban={bunkoban} />
                }
                {urlParsed.search.tab === "pages" &&
                    <PageResults pageData={response.results as PageFilterData[]} bunkoban={bunkoban} />
                }
            </div>
        </div>
    )

}

export default FilteredResults;