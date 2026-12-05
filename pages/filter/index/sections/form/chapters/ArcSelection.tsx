// external libraries
import { useWatch } from "react-hook-form";
import { usePageContext } from "vike-react/usePageContext";
// types
import type { CommonProps } from "../FormBase";
import type { DataFilterResponse } from "../../../../types";

const ArcSelection = ({ register, control, setValue }: Pick<CommonProps, "register" | "control" | "setValue">) => {
    // vike
    const { data } = usePageContext()
    const { filterData } = data as DataFilterResponse

    // forms
    const selectedArc = useWatch({
        control,
        name: "arc"
    })


    const handleSelectArc = (number: number) => {
        setValue(
            "arc",
            selectedArc !== null ? [...selectedArc, number] : [number],
            {
                shouldDirty: true,
                shouldValidate: true
            }
        )
    }


    return (
        <div>
            {filterData.arc.map((arc) => {
                return (
                    <div key={`arc-select-${arc.number}`} className="border-transparent border-b hover:border-link border-dotted py-1">
                        <div className="flex justify-between items-center">
                            <span className="text-sm">
                                {arc.name}
                            </span>
                            <input
                                {...register("arc")}
                                onChange={() => handleSelectArc(arc.number)}
                                value={arc.number}
                                checked={selectedArc?.includes(arc.number)}
                                type="checkbox" className="checkbox border-link" />
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default ArcSelection;