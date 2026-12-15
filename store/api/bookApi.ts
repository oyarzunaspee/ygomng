import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { IndividualBook } from "../../pages/books/types";

type PageData = {
    double: number[]
    blank: number[]
    full_illust: number[]
    chapter_cover: number[]
    book_cover: number[]
    index: number[]
    interview: number[]
    design_sheet: number[]
}

type SectionData = {
    number: number
    title: string
    range: [number, number]
}

type ChapterData = {
    number: number
    title: string
    range: [number, number]
    sections: SectionData[]
}

const URL = import.meta.env.PUBLIC_ENV__BACKEND_URL
const baseURL = import.meta.env.PUBLIC_ENV__ENV === "prod" ? URL : "/api"
console.log(baseURL)

export const booksApi = createApi({
    reducerPath: "booksApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${baseURL}/v1/books`,
        credentials: "include",
    }),
    endpoints: (builder) => ({
        updateBookPages: builder.mutation<{status: number, book: IndividualBook}, {body: PageData, bookID: string}>({
            query: ({bookID, body}) => ({
                url: `/${bookID}/pages/update`,
                method: "POST",
                body: body
            })
        }),
        updateBookChapter: builder.mutation<{status: number}, {body: ChapterData, bookID: string}>({
            query: ({bookID, body}) => ({
                url: `/${bookID}/update`,
                method: "POST",
                body: body
            })
        })
    })
});


export const { 
    useUpdateBookPagesMutation,
    useUpdateBookChapterMutation
 } = booksApi