import * as yup from "yup";
import { useAppSelector } from "#root/store/hooks";
import type { FormDataType } from "#root/types/filter";

const buildSchema = (filterData: FormDataType) => {
    const currentOpenTab = useAppSelector(state => state.currentOpenFilterTab.value)

    const shcema = yup.object({
        bunkoban: yup.boolean().default(false).required(),
        saga: yup.string().nullable().defined().default(null)
            .transform((value, originalValue) => {

                return value === "" ? null : value
            }).when(["bunkoban"], {
                is: true, 
                then: (saga) => saga.transform(() => null),
                otherwise: (saga) => saga,
            }),
        arc: yup.array().of(yup.number().max(filterData.arc.length).defined()).nullable().defined().default(null)
            .transform((value, originalValue) => {
                return Array.isArray(value) ? value.map((val: string) => parseInt(val)) : null
            }),
        duel: yup.array().of(yup.string().oneOf(filterData.duel).defined()).nullable().defined().default(null),
        characters: yup.array().of(yup.string().oneOf(filterData.characterList).defined()).nullable().defined().default(null),
        page_filter: yup.string().oneOf(filterData.page.flatMap(item => item["query"])).nullable().defined().default(null).test(
            "required",
            "Page filter required",
            (value, context) => {
                return (currentOpenTab === "pages" && context.parent.page_filter === null) ? false : true
            }
        )
    }).test(
        (values, schema) => {
            if (currentOpenTab === "chapters" && (values.arc === null && values.duel === null && values.characters === null)) {
                return schema.createError({
                    path: "chapter",
                    type: "required",
                    message: "At least one chapter filter required"
                });
            } else {
                return true
            }
        }
    )
    return shcema;
}

export default buildSchema;