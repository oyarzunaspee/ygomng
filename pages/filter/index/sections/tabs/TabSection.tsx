// external libraries
import { useEffect } from "react";
import { usePageContext } from "vike-react/usePageContext";
import { navigate } from "vike/client/router";
// redux
import { useAppSelector, useAppDispatch } from "../../../../../store/hooks";
import { changeFilterTab } from "../../../../../store/slices/currentOpenFilterTab";
// types
import type { TabType, DataFilterResponse } from "../../../types";

const FilterTabSection = () => {
    // vike
    const { data, urlParsed } = usePageContext()
    const { filterData } = data as DataFilterResponse

    // redux
    const dispatch = useAppDispatch()
    const currentOpenTab = useAppSelector(state => state.currentOpenFilterTab.value)
    const cachedFiltersByTab = useAppSelector(state => state.cachedFiltersByTab.value)

    useEffect(() => {
        let queries = ""
        if (cachedFiltersByTab[currentOpenTab] !== "") {
            queries = cachedFiltersByTab[currentOpenTab]
        }
        navigate(`${urlParsed.pathnameOriginal}${queries}`)

    }, [currentOpenTab])



    const handleChangeFilterTab = (tab: TabType) => {
        dispatch(changeFilterTab(tab))
    }
    return (
        <>
            {Object.keys(filterData.tabData).map((tab) => {
                return (
                    <div
                        key={tab}
                        className="basis-1/3">
                        <div
                            onClick={() => handleChangeFilterTab(tab as TabType)}
                            className={`${currentOpenTab == tab ? "border-x border-t" : "border-b"}
                            cursor-pointer py-5 border-dotted border-link flex justify-center rounded-t-md`}>
                            <span className="capitalize">
                                {tab}
                            </span>
                        </div>
                    </div>
                )
            })}
        </>
    )
}

export default FilterTabSection;