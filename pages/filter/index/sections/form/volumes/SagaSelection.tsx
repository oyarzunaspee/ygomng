// external libraries
import { useEffect } from "react";
import { useWatch } from "react-hook-form";
import { usePageContext } from "vike-react/usePageContext";
// components
import WarningMessage from "../../../../../../components/Warning";
// types
import type { CommonProps } from "../FormBase";
import type { DataFilterResponse } from "../../../../types";


const SagaSelection = ({ register, setValue, control }: Omit<CommonProps, "getValues">) => {
    const { data } = usePageContext()
    const { filterData } = data as DataFilterResponse

    const bunkoban = useWatch({
        control,
        name: "bunkoban"
    });
    const selectedSaga = useWatch({
        control,
        name: "saga"
    });


    // sagas are only available in original edition
    useEffect(() => {
        if (bunkoban) {
            setValue(
                "saga", null,
                {
                    shouldDirty: true,
                    shouldValidate: true
                }
            );
        }
    }, [bunkoban])


    return (
        <>
            {bunkoban &&
                <div className={`mb-1 ${bunkoban ? "opacity-50" : ""}`}>
                    <WarningMessage message="Only available for original edition" />
                </div>
            }
            <select
                {...register("saga")}
                disabled={bunkoban}
                className="w-full border border-dotted border-link rounded-md select bg-transparent">
                <option value="">
                    No saga selected
                </option>
                {filterData.saga.map((saga) => (
                    <option key={`saga-select-${saga}`} value={saga}>
                        {saga}
                    </option>
                ))}
            </select>
        </>
    )
}

export default SagaSelection;