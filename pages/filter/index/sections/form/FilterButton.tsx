// external libraries
import { UseFormReset } from "react-hook-form";
import { usePageContext } from "vike-react/usePageContext";
import { navigate } from "vike/client/router";
import { MagnifyingGlassCircleIcon, XCircleIcon } from "@heroicons/react/24/outline";
// internal hooks
import { useMediaQuery } from "../../../../../hooks/mediaQuery";
// redux
import { useAppSelector, useAppDispatch } from "../../../../../store/hooks";
import { updateCachedFilters, clearCachedFilters } from "../../../../../store/slices/cachedFiltersByTab";
import { updateRequestedQueriesState } from "../../../../../store/slices/requestedQueriesPresent";
// types
import type { FormType } from "../../../types";
import type { UseFormHandleSubmit, FieldErrors } from "react-hook-form";
import type { DataFilterResponse } from "../../../types";
// components
import WarningMessage from "../../../../../components/Warning";

interface FilterButtonProps {
    errors: FieldErrors
    handleSubmit: UseFormHandleSubmit<FormType>
    reset: UseFormReset<FormType>
}

const FilterButton = ({ errors, handleSubmit, reset }: FilterButtonProps) => {
    // vike
    const { urlParsed, data } = usePageContext()
    const { filterData } = data as DataFilterResponse

    // redux
    const dispatch = useAppDispatch()
    const currentOpenTab = useAppSelector(state => state.currentOpenFilterTab.value)
    const requestedQueriesPresent = useAppSelector(state => state.requestedQueriesPresent.value)

    // hooks
    const isLG = useMediaQuery();

    const handleFilter = async (data: FormType) => {

        // open new tab with manga homepage if volume filter with null saga
        if (currentOpenTab === "volumes" && !data.saga) {
            const url = data.bunkoban === true ? "bunkoban" : "original"
            window.open(url, "_blank", "noreferrer")
            return;
        }

        // build query params
        const params = new URLSearchParams()
        params.set("tab", String(currentOpenTab))

        const fields = Object.keys(data) as (keyof typeof data)[]
        fields.map(field => {
            let validFieldsPerTab;
            switch (currentOpenTab) {
                case "volumes":
                    validFieldsPerTab = filterData.tabData.volumes
                    break
                case "chapters":
                    validFieldsPerTab = [...filterData.tabData.volumes, ...filterData.tabData.chapters]
                    break
                case "pages":
                    validFieldsPerTab = Object.values(filterData.tabData).flat()
                    break
            }

            const tabIncludesField = (validFieldsPerTab ?? []).includes(field)

            if (Array.isArray(data[field]) && tabIncludesField) {
                data[field].map(item => {
                    params.append(field, String(item))
                })
            } else if (data[field] !== null && !Array.isArray(data[field]) && tabIncludesField) {
                params.set(field, String(data[field]));
            }

            dispatch(updateCachedFilters({
                tab: currentOpenTab,
                query: `?${params.toString()}`
            }))


            const queryURL = `${urlParsed.pathnameOriginal}?${params.toString()}`

            navigate(queryURL)
        })
    }

    const handleClearFilters = () => {
        navigate(urlParsed.pathnameOriginal)
        dispatch(clearCachedFilters())
        dispatch(updateRequestedQueriesState(false))
        reset()

    }

    return (
        <div className="mt-10 mb-5 px-5">
            <div className={`
                ${(requestedQueriesPresent && !isLG) ? "text-sm" : "text-lg"}
                ${requestedQueriesPresent ? "flex gap-2" : ""}`}>
                <div className={`${requestedQueriesPresent ? "basis-1/2" : ""}`}>
                    <button
                        onClick={handleSubmit(handleFilter)}
                        className="w-full text-yami shadow-sm outline-link outline cursor-pointer px-5 py-3 items-center justify-center rounded-md bg-link flex">
                        Filter by {currentOpenTab}
                        {(isLG || (!isLG && !requestedQueriesPresent)) &&
                            <MagnifyingGlassCircleIcon className="ml-2 size-7" />
                        }
                    </button>
                </div>
                {requestedQueriesPresent &&
                    <div className="basis-1/2">
                        <button
                            onClick={handleClearFilters}
                            className="w-full text-link outline-link outline shadow-sm cursor-pointer px-5 py-3 items-center justify-center rounded-md bg-transpaent flex">
                            Clear filters
                            {(isLG || (!isLG && !requestedQueriesPresent)) &&
                                <XCircleIcon className="size-7 ml-2" />
                            }
                        </button>
                    </div>

                }
            </div>
            {errors &&
                <div className="mt-1">
                    {Object.keys(errors).map((error) => {
                        const message = errors[error]?.message
                        return (
                            <div key={`error-${error}`} className="mt-3">
                                <WarningMessage message={`${error}: ${message}`} />
                            </div>
                        )
                    })}
                </div>
            }
        </div>
    )
}

export default FilterButton;