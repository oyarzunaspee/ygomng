import { useWatch } from "react-hook-form";
import type { CommonProps } from "../FormBase";

const EditionSelection = ({ setValue, control }: Pick<CommonProps, "setValue" | "control">) => {

    const bunkoban = useWatch({
        control,
        name: "bunkoban"
    })

    const handleSelectEdition = (edition: string) => {
        setValue("bunkoban", edition === "bunkoban", {
            shouldDirty: true,
            shouldValidate: true
        })
    }

    const checkedCondition = (edition: string) => {
        return (edition === "original" && !bunkoban) || (edition === "bunkoban" && bunkoban) ? true : false
    }
    return (
        <div className="flex justify-around text-sm">
            {["original", "bunkoban"].map((edition) => {
                return (
                    <label key={`edition-select${edition}`} className="label">
                        <input
                            type="radio"
                            onChange={() => handleSelectEdition(edition)}
                            checked={checkedCondition(edition)}
                            value={edition}
                            className="radio" />
                        <span className="capitalize">
                            {edition}

                        </span>
                    </label>
                )
            })}
        </div>
    )
}

export default EditionSelection;