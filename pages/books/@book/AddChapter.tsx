import { useUpdateBookChapterMutation } from "../../../store/api/bookApi";
import { usePageContext } from "vike-react/usePageContext";
import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";


type SectionFormType = {
    number: number
    title: string
    start: number
    end: number
}

type FormType = {
    number: number
    title: string
    start: number
    end: number
    sections: SectionFormType[]
}

const AddChapter = () => {
    const { routeParams } = usePageContext()
    const [sectionComponents, setSectionComponents] = useState(1)
    const [performUpdateChapter, result] = useUpdateBookChapterMutation()

    const {
        register,
        control,
        reset,
        setValue,
        handleSubmit,
        formState: { errors }
    } = useForm<FormType>({
    defaultValues: {
        number: 0,
        title: "",
        start: 0,
        end: 0,
        sections: []
    }
})
    const { fields, append, prepend, remove, swap, move, insert } = useFieldArray(
        {
            control,
            name: "sections",
        }
    )


    const handleUpdateChapter = (data) => {
        console.log(data)
        performUpdateChapter({
            bookID: routeParams.book,
            body: data
        })
    }

    const handleAddSection = () => {
        setSectionComponents(sectionComponents + 1)
        append({
            number: sectionComponents, title: "", start: 0, end: 0
        })
    }

    return (
        <form onSubmit={handleSubmit(handleUpdateChapter)} className="fixed bg-yellow-400 right-0 w-[300px] z-50 h-screen flex overflow-scroll">
            <div className="">
                <ul>
                    <li>
                        <label htmlFor="">
                            number
                            <input {...register("number", { valueAsNumber: true })} type="number" className="bg-white" />
                        </label>
                        <br />
                        <br />
                        <label htmlFor="">
                            title
                            <input {...register("title")} type="text" className="bg-white" />
                        </label>
                        <br />
                        <br />
                        <label htmlFor="">
                            start
                            <input {...register("start", { valueAsNumber: true })} type="number" className="bg-white" />
                        </label>
                        <br />
                        <br />
                        <label htmlFor="">
                            end
                            <input {...register("end", { valueAsNumber: true })} type="number" className="bg-white" />
                        </label>
                    </li>
                </ul>
                <span>
                    sections
                </span>
                <button
                    onClick={handleAddSection}
                    className="btn p-2 bg-link text-yami">
                    +
                </button>
                <br />
                <div className="bg-cyan-300 pb-10">
                    {fields.map((field, index) => {
                        return (
                            <div className="mb-2">


                                <div className="">
                                    <span className="font-bold">
                                        section {index + 1}
                                    </span>
                                </div>
                                <br />

                                <ul className="bg-red-300 ">
                                    <li className="">
                                        <label htmlFor="number">
                                            number
                                            <br />
                                            <input
                                                {...register(`sections.${index}.number` as const, {
                                                    valueAsNumber: true,
                                                    required: true,
                                                })}
                                                className="bg-white" type="number"  />
                                        </label>
                                        <br />
                                        <label htmlFor="title">
                                            title
                                            <br />
                                            <input 
                                             {...register(`sections.${index}.title` as const, {
                                                    required: true
                                                })}
                                            className="bg-white" type="text" />
                                        </label>
                                        <br />
                                        <label htmlFor="start">
                                            start
                                            <br />
                                            <input 
                                             {...register(`sections.${index}.start` as const, {
                                                    valueAsNumber: true,
                                                    required: true,
                                                })}
                                            className="bg-white" type="number" />
                                        </label>
                                        <br />
                                        <label htmlFor="end">
                                            end
                                            <br />
                                            <input 
                                             {...register(`sections.${index}.end` as const, {
                                                    valueAsNumber: true,
                                                    required: true,
                                                })}
                                            className="bg-white" type="number"  />
                                        </label>
                                        <br />
                                    </li>
                                </ul>
                            </div>
                        )
                    })}
                </div>
            </div>
            <button
                type="submit"
                className="btn bg-yami text-link fixed bottom-0">
                add
            </button>
        </form>
    )
}

export default AddChapter;