// external libraries
import { useState, useEffect } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/solid";
import { usePageContext } from "vike-react/usePageContext";
// internal hooks
import { useAppSelector } from "../../../../../store/hooks";
// types
import type { DataFilterResponse, TabType } from "../../../types";

interface FieldsByTapWrapperProps {
    children: React.ReactNode
    name: string
    last?: boolean
    altName?: string
}

const FieldsByTabWrapper = ({ children, name, last, altName }: FieldsByTapWrapperProps) => {
    // vike
    const { data } = usePageContext()
    const { filterData } = data as DataFilterResponse

    // states
    const [fieldsByTab, setFieldsByTab] = useState<string[]>(filterData.tabData.chapters)

    // redux
    const currentOpenTab = useAppSelector(state => state.currentOpenFilterTab.value)

    useEffect(() => {
        setFieldsByTab(
            filterData.tabData[currentOpenTab as TabType]
        )
    }, [currentOpenTab])

    const handleOpenField = () => {
        setFieldsByTab(prev => prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name])
    }

    return (
        <div className={`p-5 ${!last ? "border-b border-dotted border-link" : ""}`}>
            <div
                onClick={handleOpenField}
                className="flex justify-between">
                <span className="font-bold text-sm text-link capitalize">
                    {altName ? altName : name}
                </span>
                <label
                    className="swap">
                    <ChevronDownIcon
                        className={`${fieldsByTab.includes(name) ? "swap-on" : "swap-off"}
                        size-5`} />
                    <ChevronUpIcon
                        className={`${!fieldsByTab.includes(name) ? "swap-on" : "swap-off"}
                    size-5`} />
                </label>
            </div>
            <div className={`transition-height ease-in-out duration-300 overflow-hidden
            ${fieldsByTab.includes(name) ? "max-h-800" : "max-h-0"}`}>
                <div className="mt-10">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default FieldsByTabWrapper;