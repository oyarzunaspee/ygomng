// external libraries
import { useState } from "react";
import { useWatch } from "react-hook-form";
import { ArrowTurnDownRightIcon } from "@heroicons/react/24/solid";
import { usePageContext } from "vike-react/usePageContext";
// types
import type { CommonProps } from "../FormBase";
import type { DataFilterResponse, CharacterType } from "../../../../types";

const CharacterSelection = ({ control, setValue, register }: Omit<CommonProps, "getValues">) => {
    // vike
    const { data } = usePageContext()
    const { filterData } = data as DataFilterResponse

    // states
    const [engNames, setEngNames] = useState(false)

    // forms
    const selectedChars = useWatch({
        control,
        name: "characters"
    })


    const handleSelectCharacter = (character: CharacterType | null, mainChoice: boolean) => {
        if (character === null) return;

        const current = selectedChars || []

        let updated: string[]

        // unselect if already in array
        if (current.includes(character.short)) {
            updated = current.filter(char => char !== character.short)
            // also unselect alt if not nested
            if (mainChoice && character.alt && current.includes(character.alt)) {
                updated = current.filter(char => char !== character.alt)
            }
            // select if not in array
        } else {
            updated = [...current, character.short]
            // also select if not nested
            if (mainChoice && character.alt && !current.includes(character.alt)) {
                updated = [...current, character.alt]
            }
        }

        setValue("characters", updated, {
            shouldDirty: true,
            shouldValidate: true
        })
    }


    // get object of alt character
    const getAltCharacter = (alt: string) => {
        return filterData.groups.flatMap(g => g.characters).find(c => c.short === alt)
    }

    return (
        <>
            <div className="flex justify-end">
                <label className="label py-3 text-xs">
                    <span className={`${engNames ? "text-link" : ""}`}>
                        English names
                    </span>
                    <input
                        onChange={() => {
                            setEngNames(!engNames)
                        }}
                        checked={engNames}
                        type="checkbox"
                        className="toggle text-white opacity-75 checked:opacity-100 checked:bg-link toggle-xs" />
                </label>
            </div>
            {filterData.groups.map((group, index) => {
                return (
                    <div key={`character-selection-group-${index}`} className="mt-3">
                        <span className="font-bold">
                            {group.group}
                        </span>
                        <ul className="pl-5 mt-2">
                            {group.characters.map((char) => {
                                const altCharacter = char.alt !== null ? getAltCharacter(char.alt) : null
                                return (

                                    <li
                                        key={`character-list-${char.short}`}
                                        className="  border-transparent border-b hover:border-link border-dotted py-1">
                                        <div className="w-full flex justify-between items-center">
                                            <span className="">
                                                {engNames ? (char.eng || char.name) : char.name}
                                            </span>
                                            <input
                                                {...register("characters")}
                                                checked={selectedChars?.includes(char.short)}
                                                onChange={() => handleSelectCharacter(char, true)}
                                                value={char.short}
                                                type="checkbox" className="checkbox checkbox-md border-link" />

                                        </div>
                                        {/* nested */}
                                        {selectedChars?.includes(char.short) && char.alt !== null &&
                                            <div className="flex justify-between mt-3 mb-1">
                                                <span className="flex text-sm">
                                                    <ArrowTurnDownRightIcon className="size-5" />
                                                    {engNames ?
                                                        (altCharacter?.eng || altCharacter?.name)
                                                        :
                                                        altCharacter?.name
                                                    }

                                                </span>
                                                <input
                                                    checked={selectedChars.includes(char.alt)}
                                                    value={char.alt}
                                                    onChange={() => handleSelectCharacter(altCharacter ?? null, false)}
                                                    type="checkbox" className="checkbox checkbox-sm border-link" />
                                            </div>
                                        }
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                )
            })}
        </>
    )
}

export default CharacterSelection;