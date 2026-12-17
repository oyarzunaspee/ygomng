// external libraries
import { useEffect } from "react";
import { usePageContext } from "vike-react/usePageContext";
import { useForm, Control } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
// redux
import { useAppSelector } from "#root/store/hooks";
// components
import buildSchema from "../../FormYupSchema";
import EditionSelection from "./volumes/EditionSelection";
import SagaSelection from "./volumes/SagaSelection";
import DuelSelection from "./chapters/DuelSelection";
import ArcSelection from "./chapters/ArcSelection";
import CharacterSelection from "./chapters/CharacterSelection";
import PageFilterSelection from "./pages/PageFilterSelection";
import FieldsByTabWrapper from "./FieldsByTabWrapper";
import FilterButton from "./FilterButton";
// types
import type { RequestFormType, FormDataType } from "#root/types/filter";
import type {
    UseFormSetValue,
    UseFormRegister,
    UseFormGetValues
} from "react-hook-form";

export interface CommonProps {
    control: Control<RequestFormType>
    setValue: UseFormSetValue<RequestFormType>
    register: UseFormRegister<RequestFormType>
    getValues: UseFormGetValues<RequestFormType>
}

const FormBase = () => {
    const { urlParsed, data } = usePageContext()
    const formData = data as FormDataType
    const currentOpenTab = useAppSelector(state => state.currentOpenFilterTab.value)

    const schema = buildSchema(formData)


    const {
        register,
        control,
        reset,
        setValue,
        handleSubmit,
        formState: { errors }
    } = useForm<RequestFormType>({
        resolver: yupResolver(schema),
        defaultValues: {
            bunkoban: urlParsed.search.bunkoban === "true",
            saga: urlParsed.search.saga ?? null,
            duel: urlParsed.searchAll.duel ?? null,
            arc: (urlParsed.searchAll.arc ?? []).map(arc => parseInt(arc.trim())) ?? null,
            characters: urlParsed.searchAll.characters ?? null,
            page_filter: urlParsed.search.page_filter ?? null
        }
    })

    useEffect(() => {
        reset()
    }, [currentOpenTab])

    const showByTab = (tabs: string[]) => {
        return tabs.includes(currentOpenTab) ? "max-h-1000" : "max-h-0"
    }

    return (
        <div className="border-x border-b w-full rounded-b-md border-dotted border-link">
            <FilterButton handleSubmit={handleSubmit} errors={errors} reset={reset} />
            {/* page fields */}

            <div className={`${showByTab(["pages"])} overflow-hidden`}>
                <FieldsByTabWrapper name="page_filter" altName={"page type"}>
                    <PageFilterSelection register={register} setValue={setValue} control={control} />
                </FieldsByTabWrapper>
            </div>

            {/* volume fields */}
            <FieldsByTabWrapper name="bunkoban" altName="edition">
                <EditionSelection setValue={setValue} control={control} />
            </FieldsByTabWrapper>

            <FieldsByTabWrapper last={currentOpenTab === "volumes"} name="saga">
                <SagaSelection register={register} setValue={setValue} control={control} />
            </FieldsByTabWrapper>

            {/* chapter fields */}
            <div className={`${showByTab(["pages", "chapters"])} overflow-hidden`}>
                <FieldsByTabWrapper name="duel">
                    <DuelSelection control={control} setValue={setValue} />
                </FieldsByTabWrapper>

                <FieldsByTabWrapper name="arc">
                    <ArcSelection register={register} control={control} setValue={setValue} />
                </FieldsByTabWrapper>

                <FieldsByTabWrapper last name="characters">
                    <CharacterSelection setValue={setValue} control={control} register={register} />
                </FieldsByTabWrapper>
            </div>
        </div>
    )
}

export default FormBase;