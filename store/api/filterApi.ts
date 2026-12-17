import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { VolumeDataType, ChapterDataType, PageDataType } from "#root/types/manga";

const URL = import.meta.env.PUBLIC_ENV__BACKEND_URL
const baseURL = import.meta.env.PUBLIC_ENV__ENV === "prod" ? URL : "/api"

type ResultType = | { results: Partial<VolumeDataType>[] } | { results: Partial<ChapterDataType>[] } | { results: Partial<PageDataType>[] }

export const filterApi = createApi({
    reducerPath: "filterApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${baseURL}/v1/filter`,
        credentials: "include",
    }),
    endpoints: (builder) => ({
        getFilterResults: builder.query<{ data: ResultType }, string>({
            query: (queryString) => ({
                url: `/query${queryString}`,
                method: "GET"
            })
        }),
        getVolumeChapters: builder.query<{ data: ChapterDataType[] }, number>({
            query: (volume) => ({
                url: `/volume/${volume}/chapters`,
                method: "GET"
            })
        })
    })
});


export const {
    useGetFilterResultsQuery,
    useLazyGetFilterResultsQuery,
    useLazyGetVolumeChaptersQuery
} = filterApi