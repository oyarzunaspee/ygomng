// external libraries
import { useEffect } from "react";
import { usePageContext } from "vike-react/usePageContext";
// redux
import { useAppSelector, useAppDispatch } from "#root/store/hooks";
import { useGetFilterResultsQuery } from "#root/store/api/filterApi";
import { updateRequestedQueriesState } from "#root/store/slices/requestedQueriesPresent";
// types
import type { VolumeDataType, ChapterDataType } from "#root/types/manga";
import type { PageFilterData } from "#root/types/filter";
// components
import VolumeResults from "./VolumeResults";
import ChapterResults from "./ChapterResults";
import PageResults from "./PageResults";
import ResultsLoading from "./ResultsLoading";
import ErrorComponent from "#root/components/Error";


const FilteredResults = () => {
    // vike
    const { urlParsed } = usePageContext()

    // refux
    const dispatch = useAppDispatch()
    const requestedQueries = useAppSelector((state) => state.requestedQueriesPresent.value)
    const {
        data: response,
        isLoading,
        isError,
        isSuccess,
        refetch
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

    const handleError = () => {
        refetch()
    }


    if (isError) {
        return (
            <div className="mb-30">
                <ErrorComponent 
                error="error"
                handleError={handleError}
                action="try again"
                />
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
                    <VolumeResults volumeData={response.data.results as VolumeDataType[]} bunkoban={bunkoban} />
                }
                {urlParsed.search.tab === "chapters" &&
                    <ChapterResults chapterData={response.data.results as ChapterDataType[]} bunkoban={bunkoban} />
                }
                {urlParsed.search.tab === "pages" &&
                    <PageResults pageData={response.data.results as PageFilterData[]} bunkoban={bunkoban} />
                }
            </div>
        </div>
    )

}

export default FilteredResults;