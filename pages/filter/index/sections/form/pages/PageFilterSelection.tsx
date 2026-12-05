// external libraries
import { useEffect } from "react";
import { useWatch } from "react-hook-form";
import { usePageContext } from "vike-react/usePageContext";
// types
import type { DataFilterResponse } from "../../../../types";
import type { CommonProps } from "../FormBase";
// components
import WarningMessage from "../../../../../../components/Warning";


const PageFilterSelection = ({ setValue, register, control }: Omit<CommonProps, "getValues">) => {
    // vike
    const { data } = usePageContext()
    const { filterData } = data as DataFilterResponse

    // forms
    const selectedPageFilter = useWatch({
        control,
        name: "page_filter"
    })
    const bunkoban = useWatch({
        control,
        name: "bunkoban"
    })


    const returnConditionals = (query: string) => {
        const bunkobanConditional = bunkoban && filterData.editionExcludedPageFilters["bunkoban"].includes(query)
        const originalConditional = !bunkoban && filterData.editionExcludedPageFilters["original"].includes(query)
        return { bunkobanConditional, originalConditional }
    }


    useEffect(() => {
        const { bunkobanConditional, originalConditional } = returnConditionals(selectedPageFilter ?? "")

        if (bunkobanConditional || originalConditional) {
            setValue("page_filter", null, {
                shouldValidate: true,
                shouldDirty: true,
            })
        }
    }, [bunkoban])


    const checkAvailability = (query: string) => {
        const { bunkobanConditional, originalConditional } = returnConditionals(query)

        return bunkobanConditional || originalConditional ? true : false
    }

    const addWarning = (query: string) => {
        return (bunkoban && ["extra_illust", "game"].includes(query)) || (!bunkoban && ["tarot"].includes(query)) ? true : false
    }

    return (
        <>
            {filterData.page.map(option => {
                const isFilterAvailable = checkAvailability(option.query)
                const warning = addWarning(option.query)
                return (
                    <div key={`page-filter-${option.query}`}
                        className={`border-transparent py-3
                        ${isFilterAvailable ? "" : "cursor-pointer"}
                        
                        ${warning ? "" : "border-b hover:border-link border-dotted"} 
                        `}>
                        <div className="flex justify-between items-center">
                            <span className={`${isFilterAvailable ? "opacity-50" : ""}
                         cursor-default`}>
                                {warning &&
                                    <span className="mr-1 text-warning">
                                        !
                                    </span>
                                }
                                {option.name}
                            </span>
                            <input
                                {...register("page_filter")}
                                checked={selectedPageFilter === option.query}
                                value={option.query}
                                disabled={isFilterAvailable}
                                type="radio" className="radio"
                            />
                        </div>
                    </div>

                )
            })}
            <div className="mt-10">
                <WarningMessage message={`Only available for ${bunkoban ? "original" : "bunkoban"} edition`} />
            </div>
        </>
    )
}

export default PageFilterSelection;