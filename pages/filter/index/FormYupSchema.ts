import * as yup from "yup";
import { useAppSelector } from "../../../store/hooks";
import type { DataFilterType } from "../types";

const buildSchema = (filterData: DataFilterType) => {
    const currentOpenTab = useAppSelector(state => state.currentOpenFilterTab.value)

    const shcema = yup.object({
        bunkoban: yup.boolean().default(false).required(),
        saga: yup.string().nullable().defined().default(null)
            .transform((value, originalValue) => {

                return value === "" ? null : value
            }).test(
                "mismatch",
                "Saga not available for Bunkoban edition",
                (value, context) => {
                    return value === null ? !context.parent.bunkoban : true
                }
            ),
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