import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { VolumeResponse, CoverResponse } from "#root/pages/@edition/types";
import type { ComparisonResponse } from "#root/pages/@edition/chapter/@chapter/types";
import type { ChapterResponse } from "#root/pages/@edition/types";

type VolumeParams = {
    bunkoban?: boolean;
}

type ChapterParams = VolumeParams & {
    chap_num: number;
}

const URL = import.meta.env.PUBLIC_ENV__BACKEND_URL
const baseURL = import.meta.env.PUBLIC_ENV__ENV === "prod" ? URL : "/api"

export const mangaApi = createApi({
    reducerPath: "mangaApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${baseURL}/v1/manga`,
        credentials: "include",
    }),
    endpoints: (builder) => ({
        getVolumes: builder.query<VolumeResponse, VolumeParams>({
            query: ({ bunkoban }) => ({
                url: `/volumes?bunkoban=${bunkoban}`,
                method: "GET"
            })
        }),
        getVolumeCovers: builder.query<CoverResponse, VolumeParams>({
            query: ({ bunkoban }) => ({
                url: `/volumes/covers?bunkoban=${bunkoban}`,
                method: "GET"
            })
        }),
        getChapter: builder.query<ChapterResponse, VolumeParams & ChapterParams>({
            query: ({ bunkoban, chap_num }) => ({
                url: `/chapter/${chap_num}/pages?bunkoban=${bunkoban}`,
                method: "GET"
            })
        }),
        getComparePages: builder.query<ComparisonResponse, ChapterParams>({
            query: ({ bunkoban, chap_num}) => ({
                url: `/chapter/${chap_num}/compare?bunkoban=${bunkoban}`,
                method: "GET"
            })
        })
    })
});


export const { 
    useLazyGetVolumesQuery,
    useGetVolumeCoversQuery,
    useGetChapterQuery,
    useLazyGetComparePagesQuery
 } = mangaApi